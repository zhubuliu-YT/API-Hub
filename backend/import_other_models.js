const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'database.sqlite'));

const files = [
  { name: 'unorouter_image.html', type: 'image' },
  { name: 'unorouter_audio.html', type: 'audio' },
  { name: 'unorouter_video.html', type: 'video' }
];

async function parseAndInsert() {
  for (const fileObj of files) {
    const filePath = path.join(__dirname, '..', fileObj.name);
    if (!fs.existsSync(filePath)) {
      console.log(`File not found: ${filePath}`);
      continue;
    }
    const html = fs.readFileSync(filePath, 'utf8');
    const match = html.match(/<script id="__NEXT_DATA__" type="application\/json">(.*?)<\/script>/s);
    
    if (match && match[1]) {
      try {
        const data = JSON.parse(match[1]);
        const models = data.props?.pageProps?.models || [];
        console.log(`Found ${models.length} models in ${fileObj.name}, targeting type: ${fileObj.type}`);
        
        let inserted = 0;
        for (const m of models) {
          const id = m.id || m.model;
          if (!id) continue;
          
          // Check if already exists
          const exists = await new Promise((resolve) => {
            db.get(`SELECT id FROM models WHERE id = ?`, [id], (err, row) => {
              resolve(!!row);
            });
          });
          
          if (exists) {
            // Update type if it already exists
            await new Promise((resolve) => {
              db.run(`UPDATE models SET type = ? WHERE id = ?`, [fileObj.type, id], () => resolve());
            });
            continue;
          }
          
          inserted++;
          const name = m.name || id;
          const provider = m.provider || 'Other';
          const is_free = id.includes('free') || m.pricing?.prompt === '0' || m.pricing?.prompt === 0 ? 1 : 0;
          let pricing_input = parseFloat(m.pricing?.prompt || m.pricing?.image || 0);
          let pricing_output = parseFloat(m.pricing?.completion || 0);
          
          // Original pricing
          let original_pricing_input = 0;
          let original_pricing_output = 0;
          
          if (m.original_pricing) {
            original_pricing_input = parseFloat(m.original_pricing.prompt || m.original_pricing.image || 0);
            original_pricing_output = parseFloat(m.original_pricing.completion || 0);
          }
          
          const context_length = parseInt(m.context_length || 128000);
          const type = fileObj.type;
          
          await new Promise((resolve) => {
            db.run(`
              INSERT INTO models (
                id, name, provider, context_length, pricing_input, pricing_output, is_free, type,
                original_pricing_input, original_pricing_output, created_at, updated_at
              ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
            `, [
              id, name, provider, context_length, pricing_input, pricing_output, is_free, type,
              original_pricing_input, original_pricing_output
            ], (err) => {
              if (err) console.error(err);
              resolve();
            });
          });
        }
        console.log(`Inserted ${inserted} new models from ${fileObj.name}`);
      } catch (err) {
        console.error("Error parsing JSON from", fileObj.name, err);
      }
    } else {
      console.log(`No __NEXT_DATA__ found in ${fileObj.name}`);
    }
  }
}

parseAndInsert();
