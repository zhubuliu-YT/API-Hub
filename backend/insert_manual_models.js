const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'database.sqlite'));

const newModels = [
  // Image Models
  { id: 'gemini-3.1-flash-image', name: 'Gemini 3.1 Flash Image', provider: 'Google', type: 'image', in: 0, out: 0.11, org_in: 0, org_out: 0.15 },
  { id: 'gpt-image-2', name: 'GPT Image 2', provider: 'OpenAI', type: 'image', in: 0, out: 0.06, org_in: 0, org_out: 0.08 },
  { id: 'doubao-seedream-5', name: 'Doubao Seedream 5', provider: 'Other', type: 'image', in: 0, out: 0.11, org_in: 0, org_out: 0.22 },
  { id: 'gpt-image-1.5', name: 'GPT Image 1.5', provider: 'OpenAI', type: 'image', in: 0, out: 0.03, org_in: 0, org_out: 0.04 },
  { id: 'doubao-seedream-4.5', name: 'Doubao Seedream 4.5', provider: 'Other', type: 'image', in: 0, out: 0.13, org_in: 0, org_out: 0.26 },
  { id: 'flux.2-flex', name: 'Flux 2 Flex', provider: 'Other', type: 'image', in: 0, out: 0.75, org_in: 0, org_out: 1.00 },
  { id: 'doubao-seedream-4', name: 'Doubao Seedream 4', provider: 'Other', type: 'image', in: 0, out: 0.10, org_in: 0, org_out: 0.20 },
  { id: 'wan2.5-i2v', name: 'Wan 2.5 I2V', provider: 'Other', type: 'image', in: 0, out: 0.08, org_in: 0, org_out: 0.16 },
  { id: 'gpt-image-1-mini', name: 'GPT Image 1 Mini', provider: 'OpenAI', type: 'image', in: 1.50, out: 6.00, org_in: 2.00, org_out: 8.00 },
  { id: 'doubao-seedream-3', name: 'Doubao Seedream 3', provider: 'Other', type: 'image', in: 0, out: 0.05, org_in: 0, org_out: 0.10 },
  { id: 'gpt-4o-image', name: 'GPT-4o Image', provider: 'OpenAI', type: 'image', in: 22.50, out: 90.00, org_in: 75.00, org_out: 300.00 },
  { id: 'ntr-mix-i1-noob-xl:free', name: 'NTR Mix i1 Noob XL (Free)', provider: 'Other', type: 'image', in: 0, out: 0, is_free: 1 },
  { id: 'flux.1.1-pro-ultra', name: 'Flux 1.1 Pro Ultra', provider: 'Other', type: 'image', in: 0, out: 0.22, org_in: 0, org_out: 0.30 },
  { id: 'wai-nsfw-illustrious-sdxl:free', name: 'WAI NSFW Illustrious SDXL (Free)', provider: 'Other', type: 'image', in: 0, out: 0, is_free: 1 },
  { id: 'nova-furry-pony:free', name: 'Nova Furry Pony (Free)', provider: 'Other', type: 'image', in: 0, out: 0, is_free: 1 },

  // Audio Models
  { id: 'whisper-large-v3-turbo:free', name: 'Whisper Large v3 Turbo (Free)', provider: 'Other', type: 'audio', in: 0, out: 0, is_free: 1 },
  { id: 'whisper-large-v3:free', name: 'Whisper Large v3 (Free)', provider: 'Other', type: 'audio', in: 0, out: 0, is_free: 1 },

  // Video Models
  { id: 'wan2.7-i2v', name: 'Wan 2.7 I2V', provider: 'Other', type: 'video', in: 0, out: 0.12, org_in: 0, org_out: 0.60 },
  { id: 'wan2.6-i2v', name: 'Wan 2.6 I2V', provider: 'Other', type: 'video', in: 0, out: 1.50, org_in: 0, org_out: 3.00 },
  { id: 'doubao-seedance-1-5-pro-251215', name: 'Doubao Seedance 1.5 Pro', provider: 'Other', type: 'video', in: 0, out: 12.00, org_in: 0, org_out: 16.00 },
  { id: 'wan2.6-r2v-flash:free', name: 'Wan 2.6 R2V Flash (Free)', provider: 'Other', type: 'video', in: 0, out: 0, is_free: 1 },
  { id: 'wan2.6-r2v:free', name: 'Wan 2.6 R2V (Free)', provider: 'Other', type: 'video', in: 0, out: 0, is_free: 1 },
  { id: 'kling-motion-control', name: 'Kling Motion Control', provider: 'Other', type: 'video', in: 0, out: 0.71, org_in: 0, org_out: 2.04 },
  { id: 'minimax-hailuo-2.3', name: 'Minimax Hailuo 2.3', provider: 'Other', type: 'video', in: 0, out: 0.0031, org_in: 0, org_out: 0.02 },
  { id: 'wan2.5-i2v-preview', name: 'Wan 2.5 I2V Preview', provider: 'Other', type: 'video', in: 0, out: 0.75, org_in: 0, org_out: 1.50 },
  { id: 'kling-v2-5-turbo', name: 'Kling v2.5 Turbo', provider: 'Other', type: 'video', in: 0, out: 0.75, org_in: 0, org_out: 1.00 },
  { id: 'grok-imagine-video', name: 'Grok Imagine Video', provider: 'xAI', type: 'video', in: 0, out: 0.45, org_in: 0, org_out: 0.60 }
];

db.serialize(() => {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO models (
      id, name, provider, type, pricing_input, pricing_output, is_free, 
      original_pricing_input, original_pricing_output
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const m of newModels) {
    stmt.run([
      m.id, m.name, m.provider, m.type, m.in, m.out, m.is_free ? 1 : 0,
      m.org_in || 0, m.org_out || 0
    ]);
  }
  
  stmt.finalize(() => {
    console.log("Successfully inserted manual image, audio, and video models.");
  });
});
