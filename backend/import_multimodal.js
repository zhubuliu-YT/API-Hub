const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'database.sqlite'));
const filePath = path.join(__dirname, '..', 'unorouter_image.html');

async function importMultimodal() {
  const html = fs.readFileSync(filePath, 'utf8');
  const match = html.match(/<script id="__NEXT_DATA__" type="application\/json">(.*?)<\/script>/s);
  
  if (match && match[1]) {
    try {
      const data = JSON.parse(match[1]);
      const models = data.props?.pageProps?.models || [];
      console.log(`Total models found: ${models.length}`);
      
      let count = 0;
      for (const m of models) {
        const id = m.id || m.model;
        if (!id) continue;
        
        let type = 'text';
        if (m.type === 'image' || id.includes('image') || id.includes('flux') || id.includes('kling') || id.includes('wan') || id.includes('midjourney')) type = 'image';
        if (m.type === 'audio' || id.includes('audio') || id.includes('whisper')) type = 'audio';
        if (m.type === 'video' || id.includes('video') || id.includes('sora') || (id.includes('kling') && id.includes('video'))) type = 'video';
        
        // Actually UnoRouter models probably have a `.modality` or `.type` field
        const actualType = m.modality || m.type || type;
        
        if (actualType === 'text' && !['image', 'audio', 'video'].includes(type)) continue;
        
        count++;
        
        const name = m.name || id;
        const provider = m.provider || 'Other';
        const is_free = id.includes('free') || m.pricing?.prompt === '0' || m.pricing?.prompt === 0 ? 1 : 0;
        let pricing_input = parseFloat(m.pricing?.prompt || m.pricing?.image || 0);
        let pricing_output = parseFloat(m.pricing?.completion || 0);
        
        let original_pricing_input = 0;
        let original_pricing_output = 0;
        
        if (m.original_pricing) {
          original_pricing_input = parseFloat(m.original_pricing.prompt || m.original_pricing.image || 0);
          original_pricing_output = parseFloat(m.original_pricing.completion || 0);
        }
        
        const context_length = parseInt(m.context_length || 128000);
        
        // Check if exists
        const exists = await new Promise((resolve) => {
          db.get(`SELECT id FROM models WHERE id = ?`, [id], (err, row) => resolve(!!row));
        });
        
        if (exists) {
          await new Promise(resolve => {
            db.run(`UPDATE models SET type = ? WHERE id = ?`, [actualType], resolve);
          });
        } else {
          await new Promise(resolve => {
            db.run(`
              INSERT INTO models (
                id, name, provider, context_length, pricing_input, pricing_output, is_free, type,
                original_pricing_input, original_pricing_output, created_at, updated_at
              ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
            `, [
              id, name, provider, context_length, pricing_input, pricing_output, is_free, actualType,
              original_pricing_input, original_pricing_output
            ], resolve);
          });
        }
      }
      console.log(`Processed ${count} multimodal models.`);
    } catch(e) { console.error(e); }
  }
}

importMultimodal();
