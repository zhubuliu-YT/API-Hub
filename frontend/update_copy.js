const fs = require('fs');

let code = fs.readFileSync('src/App.jsx', 'utf8');

code = code.replace(
  "import { Bot",
  "import CopyButton from './components/CopyButton';\nimport { Bot"
);

// Line 586
code = code.replace(
  '<div className="uno-code-copy"><Copy size={14}/></div>',
  '<div className="uno-code-copy"><CopyButton text={`curl -X POST https://api.yituo.dev/v1/chat/completions \\\n  -H "Content-Type: application/json" \\\n  -H "Authorization: Bearer YOUR_API_KEY" \\\n  -d \'{\n  "model": "claude-opus-4.6:free",\n  "messages": [\n    {"role": "user", "content": "Hello!"}\n  ],\n  "stream": true\n}\'`} size={14}/></div>'
);

// Line 1015
code = code.replace(
  '<button style={{ background: \'transparent\', border: \'none\', cursor: \'pointer\', color: \'var(--text-secondary)\' }} onClick={() => navigator.clipboard.writeText("https://api.unorouter.com/v1/chat/completions")}><Copy size={16}/></button>',
  '<CopyButton text="https://api.unorouter.com/v1/chat/completions" size={16} style={{ color: \'var(--text-secondary)\' }} />'
);

// Line 1070
code = code.replace(
  '<Copy size={12} style={{ cursor: \'pointer\' }} onClick={() => navigator.clipboard.writeText(k.api_key)} />',
  '<CopyButton text={k.api_key} size={12} />'
);

// Line 1311
code = code.replace(
  '40931340 <Copy size={10}/></div>',
  '40931340 <CopyButton text="40931340" size={10} /></div>'
);

// Line 1354
code = code.replace(
  '<button style={{ border: \'1px solid var(--card-border)\', background: \'transparent\', color: \'var(--text-color)\', padding: \'12px 16px\', borderRadius: \'6px\', cursor: \'pointer\', display: \'flex\', alignItems: \'center\', gap: \'8px\' }}>\n                    <Copy size={16}/> 复制\n                  </button>',
  '<div style={{ border: \'1px solid var(--card-border)\', background: \'transparent\', color: \'var(--text-color)\', padding: \'12px 16px\', borderRadius: \'6px\', display: \'flex\', alignItems: \'center\', gap: \'8px\' }}>\n                    <CopyButton text="https://api.unorouter.com" size={16}/> 复制\n                  </div>'
);

// Line 1646
code = code.replace(
  '<button style={{ background: \'var(--text-color)\', color: \'var(--bg-color)\', border: \'none\', padding: \'12px 24px\', borderRadius: \'8px\', fontWeight: \'bold\', display: \'flex\', alignItems: \'center\', gap: \'8px\', cursor: \'pointer\' }}>\n                      <Copy size={16}/> 复制链接\n                    </button>',
  '<div style={{ background: \'var(--text-color)\', color: \'var(--bg-color)\', border: \'none\', padding: \'12px 24px\', borderRadius: \'8px\', fontWeight: \'bold\', display: \'flex\', alignItems: \'center\', gap: \'8px\' }}>\n                      <CopyButton text="https://yituo.dev/invite/zW3N" size={16}/> 复制链接\n                    </div>'
);

// Line 1650
code = code.replace(
  'zW3N</span> <Copy size={14} style={{ cursor: \'pointer\' }}/>',
  'zW3N</span> <CopyButton text="zW3N" size={14} />'
);

// Line 1703
code = code.replace(
  '<Copy size={16} style={{ position: \'absolute\', top: \'16px\', right: \'16px\', color: \'var(--text-secondary)\', cursor: \'pointer\' }}/>',
  '<CopyButton text="https://yituo.dev/invite/zW3N" size={16} style={{ position: \'absolute\', top: \'16px\', right: \'16px\' }} />'
);

// Line 1734
code = code.replace(
  '<Copy size={16} style={{ position: \'absolute\', top: \'16px\', right: \'16px\', color: \'var(--text-secondary)\', cursor: \'pointer\' }}/>',
  '<CopyButton text="[![Powered by UnoRouter](https://unorouter.com/badge.svg)](https://unorouter.com)" size={16} style={{ position: \'absolute\', top: \'16px\', right: \'16px\' }} />'
);

fs.writeFileSync('src/App.jsx', code);
console.log("App.jsx updated");
