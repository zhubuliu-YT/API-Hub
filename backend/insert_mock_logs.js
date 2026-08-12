const db = require('./db');
const mockLogs = [
    { type: 'general', model: 'gpt-4o', channel: 'API', tokens: 1250, latency: 1.2, cost: 0.015 },
    { type: 'general', model: 'claude-3-opus', channel: 'Playground', tokens: 840, latency: 2.5, cost: 0.03 },
    { type: 'image', model: 'dall-e-3', channel: 'API', tokens: 0, latency: 4.1, cost: 0.04 },
    { type: 'task', model: 'whisper-1', channel: 'API', tokens: 0, latency: 0.8, cost: 0.006 },
    { type: 'general', model: 'gpt-3.5-turbo', channel: 'API', tokens: 450, latency: 0.5, cost: 0.001 }
];
db.serialize(() => {
    mockLogs.forEach(log => {
        db.run(`INSERT INTO logs (user_id, type, model, channel, tokens, latency, cost, created_at) VALUES (1, ?, ?, ?, ?, ?, ?, datetime('now', '-${Math.floor(Math.random() * 5)} days', '-${Math.floor(Math.random() * 24)} hours'))`, [log.type, log.model, log.channel, log.tokens, log.latency, log.cost]);
    });
    console.log("Mock logs inserted");
});
