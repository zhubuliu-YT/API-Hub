require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key-for-dev';
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Middlewares
app.use(cors());
app.use(express.json());

// Health Check / Root Route
app.get('/', (req, res) => {
    res.send('<h1>一坨 Backend API is running!</h1><p>Send POST requests to <code>/v1/chat/completions</code></p>');
});

// --- Auth Routes ---

// Register with Email/Password
app.post('/api/auth/register', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    bcrypt.hash(password, 10, (err, hash) => {
        if (err) return res.status(500).json({ error: 'Server error during password hashing' });
        
        db.run(`INSERT INTO users (email, password_hash) VALUES (?, ?)`, [email, hash], function(err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint failed')) {
                    return res.status(400).json({ error: 'Email already exists' });
                }
                return res.status(500).json({ error: 'Database error' });
            }
            // Generate JWT
            const token = jwt.sign({ userId: this.lastID, email }, JWT_SECRET, { expiresIn: '7d' });
            res.json({ token, user: { id: this.lastID, email } });
        });
    });
});

// Login with Email/Password
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, user) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (!user || !user.password_hash) return res.status(400).json({ error: 'Invalid email or password' });

        bcrypt.compare(password, user.password_hash, (err, isMatch) => {
            if (err) return res.status(500).json({ error: 'Server error' });
            if (!isMatch) return res.status(400).json({ error: 'Invalid email or password' });

            const token = jwt.sign({ userId: user.id, email: user.email, role: user.role || 'user' }, JWT_SECRET, { expiresIn: '7d' });
            res.json({ token, user: { id: user.id, email: user.email, role: user.role || 'user' } });
        });
    });
});

// Login/Register with Google
app.post('/api/auth/google', async (req, res) => {
    const { credential } = req.body;
    if (!credential) return res.status(400).json({ error: 'Missing credential' });

    try {
        const ticket = await googleClient.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        const { sub: googleId, email } = payload;

        db.get(`SELECT * FROM users WHERE google_id = ? OR email = ?`, [googleId, email], (err, user) => {
            if (err) return res.status(500).json({ error: 'Database error' });
            
            if (user) {
                // Update google_id if missing but email matched
                if (!user.google_id) {
                    db.run(`UPDATE users SET google_id = ? WHERE id = ?`, [googleId, user.id]);
                }
                const token = jwt.sign({ userId: user.id, email: user.email, role: user.role || 'user' }, JWT_SECRET, { expiresIn: '7d' });
                return res.json({ token, user: { id: user.id, email: user.email, role: user.role || 'user' } });
            } else {
                // New user
                db.run(`INSERT INTO users (email, google_id, role) VALUES (?, ?, 'user')`, [email, googleId], function(err) {
                    if (err) return res.status(500).json({ error: 'Database error during registration' });
                    const token = jwt.sign({ userId: this.lastID, email, role: 'user' }, JWT_SECRET, { expiresIn: '7d' });
                    return res.json({ token, user: { id: this.lastID, email, role: 'user' } });
                });
            }
        });
    } catch (e) {
        console.error("Google Auth Error:", e);
        res.status(401).json({ error: 'Invalid Google credential' });
    }
});


// --- User & API Key Management ---
const verifyJwt = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' });
    const token = authHeader.split(' ')[1];
    
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ error: 'Invalid token' });
        req.user = decoded; // { userId, email, role }
        next();
    });
};

const requireAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Forbidden: Admin access required' });
    }
    next();
};

// Generate a new API Key for user
app.post('/api/keys/generate', verifyJwt, (req, res) => {
    const newKey = `sk-uno-${Math.random().toString(36).substring(2, 15)}-${Date.now()}`;
    db.run(`INSERT INTO api_keys (user_id, api_key) VALUES (?, ?)`, [req.user.userId, newKey], function(err) {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json({ key: newKey });
    });
});

// Get all API keys for the user
app.get('/api/keys', verifyJwt, (req, res) => {
    db.all('SELECT api_key, created_at FROM api_keys WHERE user_id = ?', [req.user.userId], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to fetch keys' });
        }
        res.json(rows);
    });
});


// --- Proxy Route (Verify API Key from DB) ---
const verifyApiKey = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        req.apiUser = { id: 0, subscription_tier: 'free', balance: 0 };
        return next();
    }
    const token = authHeader.split(' ')[1];
    
    // Check if it's demo or missing token
    if (!token || token === 'null' || token === 'undefined' || token === 'sk-unorouter-demo-key') {
        req.apiUser = { id: 0, subscription_tier: 'free', balance: 0 };
        return next();
    }

    // Check if it's a JWT (Playground UI bypass)
    if (token.startsWith('eyJ')) {
        jwt.verify(token, JWT_SECRET, (err, decoded) => {
            if (err) return res.status(401).json({ error: { message: 'Invalid JWT token' } });
            const targetUserId = decoded.userId || decoded.id;
            db.get(`SELECT * FROM users WHERE id = ?`, [targetUserId], (err, row) => {
                if (err || !row) {
                    // Fallback to default demo user if user record is missing in DB
                    req.apiUser = { id: targetUserId || 0, subscription_tier: 'free', balance: 0 };
                    return next();
                }
                req.apiUser = row; // Assign the actual user to apiUser
                next();
            });
        });
        return;
    }

    // Otherwise, treat as API Key
    db.get(`
        SELECT k.*, u.subscription_tier, u.balance, u.id as user_id
        FROM api_keys k 
        JOIN users u ON k.user_id = u.id 
        WHERE k.api_key = ?
    `, [token], (err, row) => {
        if (err || !row) return res.status(401).json({ error: { message: 'Invalid API key' } });
        req.apiUser = row; // Has subscription_tier, balance, and user_id
        next();
    });
};

const verifyModelAccess = (req, res, next) => {
    const requestedModel = req.body?.model;
    
    if (!requestedModel || !req.apiUser) {
        return next();
    }

    db.get(`SELECT is_free FROM models WHERE id = ?`, [requestedModel], (err, row) => {
        if (err) return res.status(500).json({ error: { message: 'Database error while checking model access' } });
        if (!row) return next();
        
        const isAdmin = req.apiUser.role === 'admin';
        const isPaidTier = ['pro', 'vip'].includes(req.apiUser.subscription_tier);

        if (row.is_free === 0 && !isAdmin && !isPaidTier) {
            return res.status(403).json({ error: { message: 'This model requires a PRO or VIP subscription. Please upgrade your account.' } });
        }
        
        next();
    });
};
// --- Multi-Provider Token Billing Gateway ---
app.post('/v1/chat/completions', verifyApiKey, verifyModelAccess, async (req, res) => {
    const requestedModel = req.body?.model || 'gpt-4o';
    const userId = req.apiUser.user_id || req.apiUser.id;

    // Fetch model config from database to support per-model provider settings
    db.get(`SELECT * FROM models WHERE id = ?`, [requestedModel], async (err, modelConfig) => {
        let upstreamUrl = process.env.UPSTREAM_API_URL || 'https://api.openai.com';
        let upstreamKey = process.env.UPSTREAM_API_KEY;
        let realModelName = requestedModel;

        if (modelConfig) {
            if (modelConfig.api_endpoint && modelConfig.api_endpoint.trim()) {
                upstreamUrl = modelConfig.api_endpoint.trim();
            }
            if (modelConfig.upstream_key && modelConfig.upstream_key.trim()) {
                upstreamKey = modelConfig.upstream_key.trim();
            }
            if (modelConfig.real_model_name && modelConfig.real_model_name.trim()) {
                realModelName = modelConfig.real_model_name.trim();
            }
        }

        // Smart fallback mapping for display titles (e.g. "Gemini 3.6 Flash" -> "gemini-3.6-flash")
        if (!modelConfig || !modelConfig.real_model_name) {
            realModelName = requestedModel.toLowerCase().trim().replace(/\s+/g, '-');
        }

        // --- 1. Check if upstream key is configured, otherwise fallback to mock ---
        if (!upstreamKey) {
            const mockUsage = { prompt_tokens: 10, completion_tokens: 20, total_tokens: 30 };
            billAndLog(userId, req.apiUser, requestedModel, mockUsage, 'chat');
            return res.json({
                id: "chatcmpl-mock-" + Date.now(),
                object: "chat.completion",
                created: Math.floor(Date.now() / 1000),
                model: requestedModel,
                choices: [{
                    index: 0,
                    message: { 
                        role: "assistant", 
                        content: `[模拟响应] 当前模型 (${requestedModel}) 尚未在后端配置对应的运营商 API Key。请在 .env 中配置全局 UPSTREAM_API_KEY 或在后台为该模型设置专用的 upstream_key。` 
                    },
                    finish_reason: "stop"
                }],
                usage: mockUsage
            });
        }

        // Standardize upstream target URL
        let targetEndpoint = upstreamUrl.replace(/\/+$/, '');
        if (!targetEndpoint.endsWith('/chat/completions')) {
            if (targetEndpoint.endsWith('/v1') || targetEndpoint.endsWith('/openai')) {
                targetEndpoint += '/chat/completions';
            } else {
                targetEndpoint += '/v1/chat/completions';
            }
        }

        // Prepare request payload for upstream
        const upstreamBody = { ...req.body, model: realModelName };

        const fetchOptions = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${upstreamKey}`
            },
            body: JSON.stringify(upstreamBody)
        };

        const proxyUrl = process.env.HTTPS_PROXY || process.env.HTTP_PROXY || process.env.https_proxy || process.env.http_proxy;
        if (proxyUrl) {
            try {
                const { ProxyAgent } = require('undici');
                fetchOptions.dispatcher = new ProxyAgent(proxyUrl);
            } catch (e) {
                console.log('Proxy agent notice:', e.message);
            }
        }

        // --- 2. Forward request to target upstream ---
        try {
            const upstreamRes = await fetch(targetEndpoint, fetchOptions);

            const data = await upstreamRes.json();

            // --- 3. Extract usage and bill ---
            if (data && data.usage) {
                billAndLog(userId, req.apiUser, requestedModel, data.usage, 'chat');
            }

            // Return upstream response to user
            res.status(upstreamRes.status).json(data);

        } catch (err) {
            console.error(`Upstream request to ${targetEndpoint} failed:`, err.message);
            res.status(502).json({ error: { message: `Failed to reach upstream API (${targetEndpoint}): ` + err.message } });
        }
    });
});

// Proxy all other /v1/* routes (e.g. /v1/models, /v1/embeddings) as passthrough
app.use('/v1', verifyApiKey, (req, res, next) => {
    if (req.path === '/chat/completions') return next(); // Already handled above
    next();
}, createProxyMiddleware({
    target: process.env.UPSTREAM_API_URL || 'https://api.openai.com',
    changeOrigin: true,
    onProxyReq: (proxyReq, req, res) => {
        if (process.env.UPSTREAM_API_KEY) {
            proxyReq.setHeader('Authorization', `Bearer ${process.env.UPSTREAM_API_KEY}`);
        }
        if (req.body) {
            const bodyData = JSON.stringify(req.body);
            proxyReq.setHeader('Content-Type', 'application/json');
            proxyReq.setHeader('Content-Length', Buffer.byteLength(bodyData));
            proxyReq.write(bodyData);
        }
    }
}));

// --- Billing Helper Function ---
function billAndLog(userId, apiUser, modelId, usage, type) {
    const promptTokens = usage.prompt_tokens || 0;
    const completionTokens = usage.completion_tokens || 0;
    const totalTokens = usage.total_tokens || (promptTokens + completionTokens);

    // Look up model pricing
    db.get(`SELECT pricing_input, pricing_output, is_free FROM models WHERE id = ?`, [modelId], (err, model) => {
        let cost = 0;
        if (!err && model) {
            // pricing is per 1M tokens
            const inputCost = (promptTokens / 1000000) * (model.pricing_input || 0);
            const outputCost = (completionTokens / 1000000) * (model.pricing_output || 0);
            cost = inputCost + outputCost;
        }

        // Deduct from user balance (skip for free models or if cost is 0)
        if (cost > 0 && userId) {
            db.run(`UPDATE users SET balance = balance - ? WHERE id = ?`, [cost, userId], (err) => {
                if (err) console.error('Failed to deduct balance:', err);
            });
        }

        // Insert log record
        db.run(
            `INSERT INTO logs (user_id, type, model, channel, tokens, latency, cost) VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [userId, type, modelId, 'API', totalTokens, 0, cost],
            (err) => {
                if (err) console.error('Failed to insert log:', err);
            }
        );

        // Update model_stats
        db.run(
            `INSERT INTO model_stats (model_id, tokens_served, requests_served) VALUES (?, ?, 1)
             ON CONFLICT(model_id) DO UPDATE SET tokens_served = tokens_served + ?, requests_served = requests_served + 1`,
            [modelId, totalTokens, totalTokens],
            (err) => {
                if (err) console.error('Failed to update model_stats:', err);
            }
        );
    });
}


// --- API Models & Rankings ---
app.get('/api/models', (req, res) => {
    db.all('SELECT * FROM models', (err, rows) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch models' });
        res.json(rows);
    });
});

app.get('/api/models/:id', (req, res) => {
    const { id } = req.params;
    db.get('SELECT * FROM models WHERE id = ?', [id], (err, row) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch model details' });
        if (!row) return res.status(404).json({ error: 'Model not found' });
        res.json(row);
    });
});

app.get('/api/rankings', (req, res) => {
    const query = `
        SELECT m.id, m.name, m.provider, m.context_length, m.pricing_input, m.pricing_output, m.is_free,
               s.tokens_served, s.requests_served, s.trend_percentage, s.trend_direction
        FROM models m
        LEFT JOIN model_stats s ON m.id = s.model_id
        ORDER BY s.tokens_served DESC
    `;
    db.all(query, [], (err, rows) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json(rows);
    });
});

// --- Dynamic Stats Logic (From DB) ---
app.get('/api/stats', (req, res) => {
    db.get('SELECT SUM(tokens_served) as total_tokens, SUM(requests_served) as total_requests, COUNT(*) as models_count FROM model_stats', [], (err, statsRow) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        
        db.get('SELECT COUNT(DISTINCT provider) as providers_count FROM models', [], (err, provRow) => {
            if (err) return res.status(500).json({ error: 'Database error' });

            db.get('SELECT COUNT(*) as free_count FROM models WHERE is_free = 1', [], (err, freeRow) => {
                const totalTokens = statsRow.total_tokens || 0;
                const totalReqs = statsRow.total_requests || 0;
                const totalModels = statsRow.models_count || 0;
                const totalProvs = provRow.providers_count || 0;
                const freeCount = freeRow ? freeRow.free_count : 0;
                
                // Estimate tokens per minute based on a mock calculation for now, 
                // in a real system this would use time-series data.
                const tokensPerMin = Math.floor(totalTokens / (30 * 24 * 60)); // Avg over 30 days

                res.json({
                    tokensServed: totalTokens,
                    requests: totalReqs,
                    tokensPerMin: tokensPerMin > 0 ? tokensPerMin : 136921, // Fallback if 0
                    models: totalModels,
                    providers: totalProvs,
                    free: freeCount,
                    paid: totalModels - freeCount
                });
            });
        });
    });
});

// --- User Profile & Billing Routes ---
app.get('/api/user/profile', verifyJwt, (req, res) => {
    const query = `
        SELECT u.id, u.email, u.balance, u.role, u.subscription_tier, u.created_at,
               COALESCE(SUM(l.cost), 0.0) as total_spent
        FROM users u
        LEFT JOIN logs l ON u.id = l.user_id
        WHERE u.id = ?
        GROUP BY u.id
    `;
    db.get(query, [req.user.userId], (err, row) => {
        if (err || !row) return res.status(404).json({ error: 'User not found' });
        res.json(row);
    });
});

app.post('/api/user/toggle-pro', verifyJwt, (req, res) => {
    db.get('SELECT subscription_tier FROM users WHERE id = ?', [req.user.userId], (err, row) => {
        if (err || !row) return res.status(404).json({ error: 'User not found' });
        const newTier = row.subscription_tier === 'pro' ? 'free' : 'pro';
        db.run('UPDATE users SET subscription_tier = ? WHERE id = ?', [newTier, req.user.userId], (err2) => {
            if (err2) return res.status(500).json({ error: 'Failed to update subscription' });
            res.json({ success: true, tier: newTier });
        });
    });
});

app.post('/api/user/subscribe-with-balance', verifyJwt, (req, res) => {
    const { tier } = req.body;
    const targetTier = ['pro', 'vip'].includes(tier) ? tier : 'pro';
    const cost = targetTier === 'vip' ? 100 : 50;

    db.get('SELECT balance, subscription_tier FROM users WHERE id = ?', [req.user.userId], (err, user) => {
        if (err || !user) return res.status(404).json({ error: 'User not found' });
        
        const roundedBalance = Math.round(((user.balance || 0) + 0.001) * 100) / 100;

        if (roundedBalance < cost) {
            return res.status(400).json({ error: `余额不足！订阅 ${targetTier.toUpperCase()} 需要 $${cost}，当前账户余额为 $${(user.balance || 0).toFixed(2)}。` });
        }

        const newBalance = Math.abs((user.balance || 0) - cost) < 0.001 ? 0 : (user.balance - cost);

        db.run('UPDATE users SET balance = ?, subscription_tier = ? WHERE id = ?', [newBalance, targetTier, req.user.userId], (err2) => {
            if (err2) return res.status(500).json({ error: 'Failed to update subscription' });
            
            // Insert log for subscription cost
            db.run(
                `INSERT INTO logs (user_id, type, model, channel, tokens, latency, cost) VALUES (?, 'subscription', ?, 'SYSTEM', 0, 0, ?)`,
                [req.user.userId, `${targetTier.toUpperCase()} 订阅套餐`, cost],
                (err3) => { if (err3) console.error('Failed to log subscription cost:', err3); }
            );

            res.json({ success: true, tier: targetTier, deducted: cost, newBalance });
        });
    });
});

// --- Payment & Subscription Routes ---
app.post('/api/payment/create', verifyJwt, (req, res) => {
    const { tier, method, amount: customAmount } = req.body;
    if (!['pro', 'vip', 'topup'].includes(tier)) return res.status(400).json({ error: 'Invalid tier' });
    if (!['alipay', 'wechat'].includes(method)) return res.status(400).json({ error: 'Invalid payment method' });
    
    let amount = tier === 'vip' ? 100 : tier === 'pro' ? 50 : parseFloat(customAmount || 50);
    if (isNaN(amount) || amount <= 0) amount = 50;

    const orderId = `ORD-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    
    db.run(`INSERT INTO orders (id, user_id, tier, amount, payment_method, status) VALUES (?, ?, ?, ?, ?, 'pending')`, 
        [orderId, req.user.userId, tier, amount, method], (err) => {
        if (err) return res.status(500).json({ error: 'Failed to create order' });
        
        res.json({ 
            orderId, 
            amount,
            mockQrUrl: `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=mock-payment-${orderId}`,
            message: 'Order created successfully. Please scan to pay.'
        });
    });
});

app.get('/api/payment/status/:orderId', verifyJwt, (req, res) => {
    db.get('SELECT status, tier FROM orders WHERE id = ? AND user_id = ?', [req.params.orderId, req.user.userId], (err, row) => {
        if (err || !row) return res.status(404).json({ error: 'Order not found' });
        res.json({ status: row.status, tier: row.tier });
    });
});

app.post('/api/payment/mock-callback', verifyJwt, (req, res) => {
    const { orderId } = req.body;
    
    db.get('SELECT * FROM orders WHERE id = ? AND user_id = ?', [orderId, req.user.userId], (err, order) => {
        if (err || !order) return res.status(404).json({ error: 'Order not found' });
        if (order.status === 'paid') return res.json({ success: true, message: 'Already paid' });
        
        db.run('UPDATE orders SET status = "paid", paid_at = CURRENT_TIMESTAMP WHERE id = ?', [orderId], (err2) => {
            if (err2) return res.status(500).json({ error: 'Database error' });
            
            if (order.tier === 'topup') {
                let bonus = 0;
                if (order.amount >= 500) bonus = order.amount * 0.20;
                else if (order.amount >= 200) bonus = order.amount * 0.15;
                else if (order.amount >= 100) bonus = order.amount * 0.10;
                else if (order.amount >= 50) bonus = order.amount * 0.05;

                const totalAdded = order.amount + bonus;
                db.run('UPDATE users SET balance = balance + ? WHERE id = ?', [totalAdded, req.user.userId], (err3) => {
                    if (err3) return res.status(500).json({ error: 'Failed to update balance' });
                    res.json({ success: true, newTier: 'topup', amount: totalAdded });
                });
            } else {
                db.run('UPDATE users SET subscription_tier = ? WHERE id = ?', [order.tier, req.user.userId], (err3) => {
                    if (err3) return res.status(500).json({ error: 'Failed to upgrade user tier' });
                    
                    db.run(
                        `INSERT INTO logs (user_id, type, model, channel, tokens, latency, cost) VALUES (?, 'subscription', ?, 'SYSTEM', 0, 0, ?)`,
                        [req.user.userId, `${order.tier.toUpperCase()} 订阅套餐`, order.amount],
                        (err4) => { if (err4) console.error(err4); }
                    );

                    res.json({ success: true, newTier: order.tier });
                });
            }
        });
    });
});

app.post('/api/user/topup', verifyJwt, (req, res) => {
    const amount = parseFloat(req.body.amount);
    const method = req.body.method || 'credit_card';
    if (isNaN(amount) || amount <= 0) return res.status(400).json({ error: 'Invalid amount' });

    // Bonus reward logic for larger topup amounts
    let bonus = 0;
    if (amount >= 500) bonus = amount * 0.20;
    else if (amount >= 200) bonus = amount * 0.15;
    else if (amount >= 100) bonus = amount * 0.10;
    else if (amount >= 50) bonus = amount * 0.05;

    const totalAdded = amount + bonus;

    db.run('UPDATE users SET balance = balance + ? WHERE id = ?', [totalAdded, req.user.userId], function(err) {
        if (err) return res.status(500).json({ error: 'Topup failed' });

        db.get('SELECT balance FROM users WHERE id = ?', [req.user.userId], (err3, user) => {
            res.json({ success: true, amount, bonus, totalAdded, newBalance: user ? user.balance : 0 });
        });
    });
});

app.delete('/api/keys/:key', verifyJwt, (req, res) => {
    const keyToDelete = req.params.key;
    db.run('DELETE FROM api_keys WHERE user_id = ? AND api_key = ?', [req.user.userId, keyToDelete], function(err) {
        if (err) return res.status(500).json({ error: 'Failed to delete key' });
        if (this.changes === 0) return res.status(404).json({ error: 'Key not found' });
        res.json({ success: true });
    });
});

// --- Logs Routes ---
app.get('/api/logs', verifyJwt, (req, res) => {
    const { startDate, endDate, type } = req.query;
    let query = 'SELECT * FROM logs WHERE user_id = ?';
    const params = [req.user.userId];

    if (startDate) {
        query += ' AND created_at >= ?';
        params.push(startDate);
    }
    if (endDate) {
        query += ' AND created_at <= ?';
        params.push(endDate);
    }
    if (type && type !== 'all') {
        query += ' AND type = ?';
        params.push(type);
    }
    
    query += ' ORDER BY created_at DESC LIMIT 100';

    db.all(query, params, (err, rows) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json(rows);
    });
});

// --- Admin Routes ---
app.get('/api/admin/stats', verifyJwt, requireAdmin, (req, res) => {
    const stats = {};
    db.get('SELECT COUNT(*) as total_users, SUM(balance) as total_balance FROM users', [], (err, row) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        stats.total_users = row.total_users;
        stats.total_balance = row.total_balance || 0;
        
        db.get('SELECT COUNT(*) as total_keys FROM api_keys', [], (err, row2) => {
            if (err) return res.status(500).json({ error: 'Database error' });
            stats.total_keys = row2.total_keys;
            res.json(stats);
        });
    });
});

app.get('/api/admin/users', verifyJwt, requireAdmin, (req, res) => {
    db.all(`
        SELECT u.id, u.email, u.balance, u.role, u.created_at, COUNT(k.id) as key_count
        FROM users u
        LEFT JOIN api_keys k ON u.id = k.user_id
        GROUP BY u.id
        ORDER BY u.created_at DESC
    `, [], (err, rows) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json(rows);
    });
});

app.post('/api/admin/users/:id/balance', verifyJwt, requireAdmin, (req, res) => {
    const targetUserId = req.params.id;
    const amount = parseFloat(req.body.amount);
    if (isNaN(amount)) return res.status(400).json({ error: 'Invalid amount' });
    
    db.run('UPDATE users SET balance = balance + ? WHERE id = ?', [amount, targetUserId], function(err) {
        if (err) return res.status(500).json({ error: 'Update failed' });
        res.json({ success: true });
    });
});

app.delete('/api/admin/users/:id', verifyJwt, requireAdmin, (req, res) => {
    const targetUserId = req.params.id;
    if (parseInt(targetUserId) === req.user.userId) return res.status(400).json({ error: 'Cannot delete yourself' });
    
    db.run('DELETE FROM api_keys WHERE user_id = ?', [targetUserId], (err) => {
        if (err) return res.status(500).json({ error: 'Failed to delete user keys' });
        db.run('DELETE FROM users WHERE id = ?', [targetUserId], function(err) {
            if (err) return res.status(500).json({ error: 'Failed to delete user' });
            res.json({ success: true });
        });
    });
});

app.post('/api/admin/models', verifyJwt, requireAdmin, (req, res) => {
    const { id, name, provider, context_length, pricing_input, pricing_output, is_free, description, full_description, type, supports_tools, uptime_percentage, tps, latency, success_rate, api_endpoint, max_output, release_date, knowledge_cutoff, compatible_endpoints, original_pricing_input, original_pricing_output, features_list, mode, tokenizer, reasoning_level, weekly_tokens } = req.body;
    if (!id || !name || !provider) return res.status(400).json({ error: 'Missing required fields (id, name, provider)' });

    db.run(`
        INSERT INTO models (id, name, provider, context_length, pricing_input, pricing_output, is_free, description, full_description, type, supports_tools, uptime_percentage, tps, latency, success_rate, api_endpoint, max_output, release_date, knowledge_cutoff, compatible_endpoints, original_pricing_input, original_pricing_output, features_list, mode, tokenizer, reasoning_level, weekly_tokens)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [id, name, provider, context_length || 0, pricing_input || 0, pricing_output || 0, is_free || 0, description || '', full_description || '', type || 'text', supports_tools || 0, uptime_percentage || 100.0, tps || 0.0, latency || 0.0, success_rate || 100.0, api_endpoint || '', max_output || 0, release_date || '', knowledge_cutoff || '', compatible_endpoints || '', original_pricing_input || 0, original_pricing_output || 0, features_list || '', mode || 'chat', tokenizer || '', reasoning_level || '', weekly_tokens || '-'], function(err) {
        if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({ error: 'Model ID already exists' });
            }
            return res.status(500).json({ error: 'Database error while adding model' });
        }
        
        // Initialize model_stats for this new model
        db.run(`
            INSERT INTO model_stats (model_id, tokens_served, requests_served, trend_percentage, trend_direction)
            VALUES (?, 0, 0, 0.0, 'positive')
        `, [id], (err) => {
            if (err) console.error("Failed to initialize stats for new model:", id);
        });

        res.json({ success: true, id });
    });
});

app.put('/api/admin/models/:id', verifyJwt, requireAdmin, (req, res) => {
    const targetId = req.params.id;
    const { name, provider, context_length, pricing_input, pricing_output, is_free, description, full_description, type, supports_tools, uptime_percentage, tps, latency, success_rate, api_endpoint, max_output, release_date, knowledge_cutoff, compatible_endpoints, original_pricing_input, original_pricing_output, features_list, mode, tokenizer, reasoning_level, weekly_tokens } = req.body;
    
    db.run(`
        UPDATE models 
        SET name = ?, provider = ?, context_length = ?, pricing_input = ?, pricing_output = ?, is_free = ?, description = ?, full_description = ?, type = ?, supports_tools = ?, uptime_percentage = ?, tps = ?, latency = ?, success_rate = ?, api_endpoint = ?, max_output = ?, release_date = ?, knowledge_cutoff = ?, compatible_endpoints = ?, original_pricing_input = ?, original_pricing_output = ?, features_list = ?, mode = ?, tokenizer = ?, reasoning_level = ?, weekly_tokens = ?
        WHERE id = ?
    `, [name, provider, context_length, pricing_input, pricing_output, is_free, description, full_description, type || 'text', supports_tools || 0, uptime_percentage, tps, latency, success_rate, api_endpoint, max_output, release_date, knowledge_cutoff, compatible_endpoints, original_pricing_input, original_pricing_output, features_list, mode, tokenizer, reasoning_level, weekly_tokens, targetId], function(err) {
        if (err) return res.status(500).json({ error: 'Failed to update model' });
        res.json({ success: true });
    });
});

app.delete('/api/admin/models/:id', verifyJwt, requireAdmin, (req, res) => {
    const targetId = req.params.id;
    
    db.run('DELETE FROM model_stats WHERE model_id = ?', [targetId], (err) => {
        if (err) return res.status(500).json({ error: 'Failed to delete model stats' });
        db.run('DELETE FROM models WHERE id = ?', [targetId], function(err) {
            if (err) return res.status(500).json({ error: 'Failed to delete model' });
            res.json({ success: true });
        });
    });
});

app.listen(PORT, () => {
    console.log(`Backend proxy server running on http://localhost:${PORT}`);
});
