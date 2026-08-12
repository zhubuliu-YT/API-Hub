const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        
        // Create users table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE,
            password_hash TEXT,
            google_id TEXT UNIQUE,
            balance REAL DEFAULT 0,
            role TEXT DEFAULT 'user',
            subscription_tier TEXT DEFAULT 'free',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`, (err) => {
            if (err) {
                console.error('Error creating users table', err.message);
            } else {
                // Try to add column if table already existed without it
                db.run(`ALTER TABLE users ADD COLUMN balance REAL DEFAULT 0`, () => {});
                db.run(`ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'user'`, () => {});
                db.run(`ALTER TABLE users ADD COLUMN subscription_tier TEXT DEFAULT 'free'`, () => {});
            }
        });

        // Create api_keys table
        db.run(`CREATE TABLE IF NOT EXISTS api_keys (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            api_key TEXT UNIQUE,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
        )`, (err) => {
            if (err) {
                console.error('Error creating api_keys table', err.message);
            }
        });

        // Create models table
        db.run(`CREATE TABLE IF NOT EXISTS models (
            id TEXT PRIMARY KEY,
            name TEXT,
            provider TEXT,
            context_length INTEGER,
            pricing_input REAL,
            pricing_output REAL,
            is_free BOOLEAN DEFAULT 0,
            description TEXT,
            full_description TEXT,
            type TEXT DEFAULT 'text',
            supports_tools BOOLEAN DEFAULT 0,
            uptime_percentage REAL DEFAULT 100.0,
            tps REAL DEFAULT 0.0,
            latency REAL DEFAULT 0.0,
            success_rate REAL DEFAULT 100.0,
            api_endpoint TEXT DEFAULT '',
            max_output INTEGER DEFAULT 0,
            release_date TEXT DEFAULT '',
            knowledge_cutoff TEXT DEFAULT '',
            compatible_endpoints TEXT DEFAULT '',
            original_pricing_input REAL DEFAULT 0.0,
            original_pricing_output REAL DEFAULT 0.0,
            features_list TEXT DEFAULT '',
            mode TEXT DEFAULT 'chat',
            tokenizer TEXT DEFAULT '',
            reasoning_level TEXT DEFAULT '',
            weekly_tokens TEXT DEFAULT '-'
        )`, (err) => {
            if (err) {
                console.error('Error creating models table', err.message);
            } else {
                db.run(`ALTER TABLE models ADD COLUMN type TEXT DEFAULT 'text'`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN supports_tools BOOLEAN DEFAULT 0`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN uptime_percentage REAL DEFAULT 100.0`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN tps REAL DEFAULT 0.0`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN latency REAL DEFAULT 0.0`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN success_rate REAL DEFAULT 100.0`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN api_endpoint TEXT DEFAULT ''`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN full_description TEXT`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN max_output INTEGER DEFAULT 0`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN release_date TEXT DEFAULT ''`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN knowledge_cutoff TEXT DEFAULT ''`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN compatible_endpoints TEXT DEFAULT ''`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN original_pricing_input REAL DEFAULT 0.0`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN original_pricing_output REAL DEFAULT 0.0`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN features_list TEXT DEFAULT ''`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN mode TEXT DEFAULT 'chat'`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN tokenizer TEXT DEFAULT ''`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN reasoning_level TEXT DEFAULT ''`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN weekly_tokens TEXT DEFAULT '-'`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN upstream_key TEXT DEFAULT ''`, () => {});
                db.run(`ALTER TABLE models ADD COLUMN real_model_name TEXT DEFAULT ''`, () => {});
            }
        });

        // Create model_stats table
        db.run(`CREATE TABLE IF NOT EXISTS model_stats (
            model_id TEXT PRIMARY KEY,
            tokens_served INTEGER DEFAULT 0,
            requests_served INTEGER DEFAULT 0,
            trend_percentage REAL DEFAULT 0.0,
            trend_direction TEXT DEFAULT 'neutral',
            FOREIGN KEY (model_id) REFERENCES models(id)
        )`, (err) => {
            if (err) {
                console.error('Error creating model_stats table', err.message);
            }
        });

        // Create orders table
        db.run(`CREATE TABLE IF NOT EXISTS orders (
            id TEXT PRIMARY KEY,
            user_id INTEGER,
            tier TEXT,
            amount REAL,
            payment_method TEXT,
            status TEXT DEFAULT 'pending',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            paid_at DATETIME,
            FOREIGN KEY (user_id) REFERENCES users(id)
        )`, (err) => {
            if (err) {
                console.error('Error creating orders table', err.message);
            }
        });

        // Create logs table
        db.run(`CREATE TABLE IF NOT EXISTS logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            type TEXT DEFAULT 'general',
            model TEXT,
            channel TEXT DEFAULT 'API',
            tokens INTEGER DEFAULT 0,
            latency REAL DEFAULT 0.0,
            cost REAL DEFAULT 0.0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
        )`, (err) => {
            if (err) {
                console.error('Error creating logs table', err.message);
            }
        });
    }
});

module.exports = db;
