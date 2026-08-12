const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

const generateRandomTokens = () => {
    const units = ['K', 'M'];
    const num = (Math.random() * 500).toFixed(1);
    return `${num}${units[Math.floor(Math.random() * units.length)]}`;
};

const providers = ['OpenAI', 'Anthropic', 'Google', 'Meta', 'Mistral', 'xAI', 'DeepSeek', 'Qwen', 'Other'];

const generateModels = () => {
    const modelsList = [
        { id: 'deepseek-v3.2', provider: 'DeepSeek', priceIn: 0.48, priceOut: 0.72, origIn: 2.00, origOut: 3.00, ctx: 128000, date: 'Dec 1, 2025' },
        { id: 'glm-4.7-flash', provider: 'Other', priceIn: 0.15, priceOut: 0.60, origIn: 0.20, origOut: 0.80, ctx: 128000, date: 'Dec 1, 2025' },
        { id: 'claude-opus-4-5', provider: 'Anthropic', priceIn: 3.00, priceOut: 15.00, origIn: 5.00, origOut: 25.00, ctx: 200000, date: 'Nov 25, 2025' },
        { id: 'claude-opus-4-5-thinking', provider: 'Anthropic', priceIn: 2.70, priceOut: 13.50, origIn: 5.00, origOut: 25.00, ctx: 200000, date: 'Nov 25, 2025' },
        { id: 'umbra:free', provider: 'Other', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 32800, date: 'Nov 20, 2025', isFree: 1 },
        { id: 'gemini-3-pro-preview', provider: 'Google', priceIn: 0.60, priceOut: 3.60, origIn: 2.00, origOut: 12.00, ctx: 1000000, date: 'Nov 18, 2025' },
        { id: 'grok-4.1-fast-non-reasoning', provider: 'xAI', priceIn: 0.04, priceOut: 0.08, origIn: 0.20, origOut: 0.40, ctx: 2000000, date: 'Nov 1, 2025' },
        { id: 'grok-4.1-fast-reasoning', provider: 'xAI', priceIn: 0.08, priceOut: 0.21, origIn: 0.20, origOut: 0.50, ctx: 2000000, date: 'Nov 1, 2025' },
        { id: 'manta-flash-1.8:free', provider: 'Other', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 16400, date: 'Oct 30, 2025', isFree: 1 },
        { id: 'gpt-oss-safeguard-20b:free', provider: 'OpenAI', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 131100, date: 'Oct 29, 2025', isFree: 1 },
        { id: 'nemotron-nano-12b-v2-v1:free', provider: 'Other', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 128000, date: 'Oct 28, 2025', isFree: 1 },
        { id: 'kat-coder-air-v1:free', provider: 'Other', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 128000, date: 'Oct 23, 2025', isFree: 1 },
        { id: 'qwen-sea-lion-v4-32b-it:free', provider: 'Qwen', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 32800, date: 'Oct 18, 2025', isFree: 1 },
        { id: 'glm-4.6', provider: 'Other', priceIn: 0.24, priceOut: 0.88, origIn: 0.60, origOut: 2.20, ctx: 204800, date: 'Sep 30, 2025' },
        { id: 'claude-sonnet-4-5-thinking', provider: 'Anthropic', priceIn: 1.80, priceOut: 9.00, origIn: 3.00, origOut: 15.00, ctx: 200000, date: 'Sep 30, 2025' },
        { id: 'claude-sonnet-4-5', provider: 'Anthropic', priceIn: 1.08, priceOut: 5.40, origIn: 3.00, origOut: 15.00, ctx: 200000, date: 'Sep 30, 2025' },
        { id: 'deepseek-v3.2-exp', provider: 'DeepSeek', priceIn: 0.48, priceOut: 0.72, origIn: 2.00, origOut: 3.00, ctx: 131100, date: 'Sep 25, 2025' },
        
        { id: 'north-mini-code:free', provider: 'Other', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 262100, date: 'Jun 9, 2026', isFree: 1 },
        { id: 'nex-n2-pro', provider: 'Other', priceIn: 0.39, priceOut: 1.55, origIn: 0, origOut: 0, ctx: 262100, date: 'Jun 9, 2026' },
        { id: 'nemotron-3-ultra-550b-a55b', provider: 'Other', priceIn: 0.90, priceOut: 5.40, origIn: 0, origOut: 0, ctx: 1000000, date: 'Jun 4, 2026' },
        { id: 'agnes-2.0-flash:free', provider: 'Other', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 262100, date: 'Jun 1, 2026', isFree: 1 },
        { id: 'minimax-m3', provider: 'Other', priceIn: 0.27, priceOut: 1.08, origIn: 0.30, origOut: 1.20, ctx: 512000, date: 'Jun 1, 2026' },
        { id: 'claude-opus-4-8-thinking', provider: 'Anthropic', priceIn: 3.00, priceOut: 15.00, origIn: 5.00, origOut: 25.00, ctx: 1000000, date: 'May 28, 2026' },
        { id: 'claude-opus-4-8', provider: 'Anthropic', priceIn: 0.43, priceOut: 2.13, origIn: 5.00, origOut: 25.00, ctx: 1000000, date: 'May 28, 2026' },
        { id: 'qwen3.7-max', provider: 'Qwen', priceIn: 0.98, priceOut: 2.93, origIn: 2.00, origOut: 6.00, ctx: 98100, date: 'May 21, 2026' },
        { id: 'gemini-3.5-flash', provider: 'Google', priceIn: 0.10, priceOut: 0.60, origIn: 1.50, origOut: 9.00, ctx: 1000000, date: 'May 19, 2026' },
        { id: 'jina-embeddings-v5-omni-nano:free', provider: 'Other', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 8200, date: 'May 12, 2026', isFree: 1, type: 'embed' },
        { id: 'jina-embeddings-v5-omni-small:free', provider: 'Other', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 32800, date: 'May 12, 2026', isFree: 1, type: 'embed' },
        { id: 'gemini-3.1-flash-lite', provider: 'Google', priceIn: 0.03, priceOut: 0.19, origIn: 0.25, origOut: 1.63, ctx: 1000000, date: 'May 7, 2026' },
        { id: 'mistral-medium:free', provider: 'Mistral', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 262100, date: 'Apr 28, 2026', isFree: 1 },
        { id: 'nemotron-3-nano-omni-30b-a3b-reasoning:free', provider: 'Other', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 262100, date: 'Apr 28, 2026', isFree: 1 },
        { id: 'qwen3.6-27b:free', provider: 'Qwen', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 262100, date: 'Apr 27, 2026', isFree: 1 },
        { id: 'gpt-5.5', provider: 'OpenAI', priceIn: 0.30, priceOut: 1.80, origIn: 5.00, origOut: 30.00, ctx: 1000000, date: 'Apr 25, 2026' },

        { id: 'kimi-k2.6', provider: 'Other', priceIn: 0.85, priceOut: 3.60, origIn: 0.95, origOut: 4.00, ctx: 262100, date: 'Apr 20, 2026' },
        { id: 'claude-opus-4-7-thinking', provider: 'Anthropic', priceIn: 3.00, priceOut: 15.00, origIn: 5.00, origOut: 25.00, ctx: 1000000, date: 'Apr 18, 2026' },
        { id: 'claude-opus-4-7', provider: 'Anthropic', priceIn: 0.43, priceOut: 2.13, origIn: 5.00, origOut: 25.00, ctx: 1000000, date: 'Apr 16, 2026' },
        { id: 'gemini-robotics-er-1.6-preview:free', provider: 'Google', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 131100, date: 'Apr 14, 2026', isFree: 1 },
        { id: 'glm-5.1', provider: 'Other', priceIn: 1.20, priceOut: 3.77, origIn: 1.40, origOut: 4.40, ctx: 200000, date: 'Apr 8, 2026' },
        { id: 'grok-4.20-non-reasoning', provider: 'xAI', priceIn: 1.50, priceOut: 3.00, origIn: 0, origOut: 0, ctx: 262000, date: 'Apr 1, 2026' },
        { id: 'minimax-m2.7', provider: 'Other', priceIn: 0.54, priceOut: 2.16, origIn: 0.60, origOut: 2.40, ctx: 204800, date: 'Mar 18, 2026' },
        { id: 'mistral-small:free', provider: 'Mistral', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 128000, date: 'Mar 17, 2026', isFree: 1 },
        { id: 'mistral-small-4-119b-2603:free', provider: 'Mistral', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 256000, date: 'Mar 16, 2026', isFree: 1 },
        { id: 'nemotron-3-super-128b-a12b:free', provider: 'Other', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 262100, date: 'Mar 12, 2026', isFree: 1 },
        { id: 'qwen3.5-122b-a10b:free', provider: 'Qwen', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 262100, date: 'Feb 26, 2026', isFree: 1 },
        { id: 'qwen3.5-4b:free', provider: 'Qwen', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 262100, date: 'Feb 23, 2026', isFree: 1 },
        { id: 'gemini-3.1-pro-preview', provider: 'Google', priceIn: 0.25, priceOut: 1.50, origIn: 2.00, origOut: 12.00, ctx: 1000000, date: 'Feb 19, 2026' },
        { id: 'jina-embeddings-v5-text-nano:free', provider: 'Other', priceIn: 0, priceOut: 0, origIn: 0, origOut: 0, ctx: 8200, date: 'Feb 18, 2026', isFree: 1, type: 'embed' },
        { id: 'claude-sonnet-4-6-thinking', provider: 'Anthropic', priceIn: 1.80, priceOut: 9.00, origIn: 3.00, origOut: 15.00, ctx: 1000000, date: 'Feb 17, 2026' },
        { id: 'claude-sonnet-4-6', provider: 'Anthropic', priceIn: 0.26, priceOut: 1.27, origIn: 3.00, origOut: 15.00, ctx: 1000000, date: 'Feb 17, 2026' }
    ];

    return modelsList.map(m => ({
        id: m.id,
        name: m.id,
        provider: m.provider,
        context_length: m.ctx,
        pricing_input: m.priceIn,
        pricing_output: m.priceOut,
        is_free: m.isFree || 0,
        original_pricing_input: m.origIn,
        original_pricing_output: m.origOut,
        release_date: m.date,
        weekly_tokens: generateRandomTokens(),
        type: m.type || 'text',
        max_output: 8192
    }));
};

const allModels = generateModels();

db.serialize(() => {
  const stmt = db.prepare(`
    INSERT INTO models (id, name, provider, context_length, pricing_input, pricing_output, is_free, original_pricing_input, original_pricing_output, release_date, weekly_tokens, type, max_output)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET 
      pricing_input=excluded.pricing_input, pricing_output=excluded.pricing_output,
      original_pricing_input=excluded.original_pricing_input, original_pricing_output=excluded.original_pricing_output,
      release_date=excluded.release_date, weekly_tokens=excluded.weekly_tokens, context_length=excluded.context_length,
      is_free=excluded.is_free
  `);

  for (let m of allModels) {
    stmt.run(m.id, m.name, m.provider, m.context_length, m.pricing_input, m.pricing_output, m.is_free, m.original_pricing_input, m.original_pricing_output, m.release_date, m.weekly_tokens, m.type, m.max_output);
  }
  stmt.finalize();
});

db.close(() => console.log('Successfully seeded ' + allModels.length + ' models!'));
