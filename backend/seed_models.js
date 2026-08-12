const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

const models = [
  {
    id: 'claude-opus-5', name: 'Claude Opus 5', provider: 'Anthropic', context_length: 1000000, 
    pricing_input: 2.70, pricing_output: 13.50, is_free: 0,
    original_pricing_input: 5.00, original_pricing_output: 25.00,
    release_date: 'Jul 25, 2026', weekly_tokens: '205K', type: 'text', max_output: 128000
  },
  {
    id: 'laguna-s-2.1', name: 'Laguna S 2.1', provider: 'Other', context_length: 1000000, 
    pricing_input: 0.16, pricing_output: 0.31, is_free: 0,
    original_pricing_input: 0.0, original_pricing_output: 0.0,
    release_date: 'Jul 22, 2026', weekly_tokens: '18K', type: 'text'
  },
  {
    id: 'gemini-3.6-flash', name: 'Gemini 3.6 Flash', provider: 'Google', context_length: 1000000, 
    pricing_input: 0.45, pricing_output: 2.25, is_free: 0,
    original_pricing_input: 1.50, original_pricing_output: 7.50,
    release_date: 'Jul 21, 2026', weekly_tokens: '3.11M', type: 'text'
  },
  {
    id: 'gemini-3.5-flash-lite', name: 'Gemini 3.5 Flash Lite', provider: 'Google', context_length: 1000000, 
    pricing_input: 0.22, pricing_output: 1.87, is_free: 0,
    original_pricing_input: 0.30, original_pricing_output: 2.50,
    release_date: 'Jul 21, 2026', weekly_tokens: '79K', type: 'text'
  },
  {
    id: 'longcat-2.0', name: 'Longcat 2.0', provider: 'Other', context_length: 1000000, 
    pricing_input: 0.46, pricing_output: 1.86, is_free: 0,
    release_date: 'Jul 20, 2026', weekly_tokens: '9.32K', type: 'text'
  },
  {
    id: 'gpt-5.6-Luna', name: 'GPT 5.6 Luna', provider: 'OpenAI', context_length: 1100000, 
    pricing_input: 0.05, pricing_output: 0.30, is_free: 0,
    original_pricing_input: 1.00, original_pricing_output: 6.00,
    release_date: 'Jul 9, 2026', weekly_tokens: '382.8M', type: 'text'
  },
  {
    id: 'gpt-5.6-sol', name: 'GPT 5.6 Sol', provider: 'OpenAI', context_length: 1100000, 
    pricing_input: 0.25, pricing_output: 1.50, is_free: 0,
    original_pricing_input: 5.00, original_pricing_output: 30.00,
    release_date: 'Jul 8, 2026', weekly_tokens: '704.0M', type: 'text'
  },
  {
    id: 'gpt-5.6-terra', name: 'GPT 5.6 Terra', provider: 'OpenAI', context_length: 1100000, 
    pricing_input: 0.13, pricing_output: 0.75, is_free: 0,
    original_pricing_input: 2.50, original_pricing_output: 15.00,
    release_date: 'Jul 8, 2026', weekly_tokens: '340.6M', type: 'text'
  },
  {
    id: 'grok-4.5', name: 'Grok 4.5', provider: 'Other', context_length: 500000, 
    pricing_input: 0.05, pricing_output: 0.15, is_free: 0,
    original_pricing_input: 2.00, original_pricing_output: 6.00,
    release_date: 'Jul 8, 2026', weekly_tokens: '227.6M', type: 'text'
  },
  {
    id: 'laguna-xs-2.1:free', name: 'Laguna XS Free', provider: 'Other', context_length: 262100, 
    pricing_input: 0, pricing_output: 0, is_free: 1,
    release_date: 'Jul 2, 2026', weekly_tokens: '32.9M', type: 'text'
  },
  {
    id: 'claude-sonnet-5', name: 'Claude Sonnet 5', provider: 'Anthropic', context_length: 1000000, 
    pricing_input: 0.72, pricing_output: 3.60, is_free: 0,
    original_pricing_input: 2.00, original_pricing_output: 10.00,
    release_date: 'Jul 1, 2026', weekly_tokens: '12.9M', type: 'text'
  }
];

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

  for (let m of models) {
    stmt.run(m.id, m.name, m.provider, m.context_length, m.pricing_input, m.pricing_output, m.is_free, m.original_pricing_input || 0, m.original_pricing_output || 0, m.release_date || '', m.weekly_tokens || '-', m.type || 'text', m.max_output || 0);
  }
  stmt.finalize();
});

db.close(() => console.log('Data seeded successfully!'));
