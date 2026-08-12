import React, { useState, useEffect } from 'react';
import { 
  Book, Code, Terminal, AlertCircle, CreditCard, ChevronRight, Copy, CheckCircle2,
  LayoutGrid, Zap, DollarSign, Bell, Lock, AlertTriangle, Wallet, Gift,
  MessageSquare, PlayCircle, Users, UserCircle,
  Laptop, Code2, MonitorPlay, Hammer, Rocket, Cpu,
  Bot, Box, AppWindow, Smartphone, Layers, Server, Combine, Workflow, Zap as ZapIcon, Hash, Map
} from 'lucide-react';

const docsData = [
  {
    category: '平台指南',
    items: [
      { id: 'guide', icon: <LayoutGrid size={20} />, title: '平台指南', desc: '关于一坨中转站的一切：获取 API 密钥及更多。' },
      { id: 'quickstart', icon: <Zap size={20} />, title: '快速入门', desc: '从零到一个可用的 API 调用，大约只需五分钟。' },
      { id: 'pricing', icon: <DollarSign size={20} />, title: '模型与定价', desc: '后缀含义、用量如何计价，以及哪些模型免费。' },
      { id: 'notify', icon: <Bell size={20} />, title: '通知', desc: '当模型价格变动、提供方下线或恢复时，我们会通知您。' },
      { id: 'pinning', icon: <Lock size={20} />, title: '分组固定', desc: '将模型锁定到特定组及其费率的详情。' },
      { id: 'errors', icon: <AlertTriangle size={20} />, title: '错误与速率限制', desc: '每个状态码的含义以及应对方法。' },
      { id: 'billing', icon: <Wallet size={20} />, title: '账户与计费', desc: '你的钱花在哪里、免费额度从何而来。' },
      { id: 'rewards', icon: <Gift size={20} />, title: '专属福利', desc: '在社群服务器赚取免费余额的所有方法。' },
    ]
  },
  {
    category: '聊天',
    items: [
      { id: 'chat-guide', icon: <MessageSquare size={20} />, title: '聊天指南', desc: '内置角色扮演聊天能做的一切，从第一天开始。' },
      { id: 'chat-start', icon: <PlayCircle size={20} />, title: '入门', desc: '你的第一次聊天：套装、开场白、滑动等。' },
      { id: 'chat-roles', icon: <Users size={20} />, title: '角色', desc: '创建、导入与导出角色卡。' },
      { id: 'chat-persona', icon: <UserCircle size={20} />, title: '人设', desc: '你在每次聊天中扮演的身份。' },
    ]
  },
  {
    category: '编程智能体',
    items: [
      { id: 'agent-opencode', icon: <Code2 size={20} />, title: 'OpenCode 设置指南', desc: '将一坨中转站添加为 OpenCode 的自定义供应商。' },
      { id: 'agent-kilocode', icon: <Terminal size={20} />, title: 'Kilo Code 设置指南', desc: '无需离开编辑器，直接在 Kilo Code 接入模型。' },
      { id: 'agent-zed', icon: <Laptop size={20} />, title: 'Zed IDE 设置指南', desc: '将平台添加为 Zed 兼容 OpenAI 的端点。' },
      { id: 'agent-cline', icon: <Hammer size={20} />, title: 'Cline 设置指南', desc: '将一坨中转站添加为 Cline 的 OpenAI 代理。' },
      { id: 'agent-roo', icon: <MonitorPlay size={20} />, title: 'Roo Code 设置指南', desc: '通过兼容的 API 将其添加到 Roo 中。' },
      { id: 'agent-continue', icon: <Combine size={20} />, title: 'Continue.dev 设置指南', desc: '将其模型条目放入 Continue 配置文件。' },
    ]
  },
  {
    category: '角色与虚拟客户端',
    items: [
      { id: 'client-silly', icon: <Bot size={20} />, title: 'SillyTavern 集成指南', desc: '通过自定义 OpenAI 兼容端点将两者连接。' },
      { id: 'client-janitor', icon: <Box size={20} />, title: 'Janitor.AI 集成指南', desc: '以自定义代理方式将平台连接到 Janitor。' },
      { id: 'client-risu', icon: <Smartphone size={20} />, title: 'RisuAI 集成指南', desc: '通过高级设置中的自定义代理配置。' },
      { id: 'client-chub', icon: <Layers size={20} />, title: 'Chub / Venus 集成指南', desc: '通过 Secrets 面板的 Reverse proxy 选项连接。' },
    ]
  },
  {
    category: '聊天客户端',
    items: [
      { id: 'ui-librechat', icon: <AppWindow size={20} />, title: 'LibreChat 集成指南', desc: '通过兼容 OpenAI 的自定义端点连接。' },
      { id: 'ui-openwebui', icon: <Server size={20} />, title: 'Open WebUI 集成指南', desc: '将一坨中转站作为原生 OpenAI 连接源配置。' },
      { id: 'ui-lobechat', icon: <Workflow size={20} />, title: 'LobeChat 集成指南', desc: '通过自定义提供商或 Docker 环境变量接入。' },
      { id: 'ui-anythingllm', icon: <Combine size={20} />, title: 'AnythingLLM 集成指南', desc: '将其作为 Generic OpenAI 提供商添加。' },
      { id: 'ui-cherrystudio', icon: <Box size={20} />, title: 'Cherry Studio 集成指南', desc: '作为 OpenAI 提供商连接。' },
      { id: 'ui-typingmind', icon: <Laptop size={20} />, title: 'TypingMind 集成指南', desc: '通过兼容 OpenAI 的自定义模型集成。' },
      { id: 'ui-boltai', icon: <ZapIcon size={20} />, title: 'BoltAI 集成指南', desc: '通过兼容 OpenAI 的自定义提供商添加。' },
      { id: 'ui-pageassist', icon: <AppWindow size={20} />, title: 'Page Assist 集成指南', desc: '将其作为兼容 OpenAI 的提供商配置。' },
      { id: 'ui-chatbox', icon: <MessageSquare size={20} />, title: 'Chatbox 集成指南', desc: '使用 OpenAI API Compatible 模式将平台添加到 Chatbox。' },
      { id: 'ui-bigagi', icon: <Bot size={20} />, title: 'Big-AGI 集成指南', desc: '将其作为自定义 OpenAI 来源连接。' },
    ]
  },
  {
    category: '命令行工具',
    items: [
      { id: 'cli-aider', icon: <Terminal size={20} />, title: 'Aider 设置指南', desc: 'Aider 基于 LiteLLM，只需配置对应的环境变量。' },
      { id: 'cli-ccswitch', icon: <Hash size={20} />, title: 'CC Switch 集成指南', desc: '一体化 AI 命令行管理工具接入方法。' },
      { id: 'cli-claudecode', icon: <Code size={20} />, title: 'Claude Code 集成', desc: '在终端中通过兼容接口调用 Claude 引擎。' },
      { id: 'cli-openaicodex', icon: <Code2 size={20} />, title: 'OpenAI Codex CLI', desc: '分步指导您在 Windows、macOS 配置 CLI。' },
      { id: 'cli-geminicli', icon: <Terminal size={20} />, title: 'Gemini CLI 集成', desc: '在 Gemini CLI 及任意 Google GenAI 工具中使用。' },
      { id: 'cli-openclaw', icon: <Map size={20} />, title: 'OpenClaw 集成', desc: '将一坨中转站作为 OpenClaw 代理的底层支持。' },
      { id: 'cli-hermes', icon: <Rocket size={20} />, title: 'Hermes Agent 集成', desc: '用作 Hermes Agent 的后端大模型支持。' },
      { id: 'cli-mcp', icon: <Cpu size={20} />, title: 'MCP 服务器设置指南', desc: '让任意 MCP 客户端实时访问您的一坨账号资源。' },
    ]
  }
];

const DocsPage = () => {
  const [activeItem, setActiveItem] = useState(null);
  const [copiedCode, setCopiedCode] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeItem]);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: '已复制' } }));
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const CodeBlock = ({ language, code, id }) => (
    <div className="docs-code-block">
      <div className="docs-code-header">
        <span className="docs-code-lang">{language}</span>
        <button 
          className="docs-code-copy" 
          onClick={() => copyToClipboard(code, id)}
        >
          {copiedCode === id ? <CheckCircle2 size={14} color="#10b981" /> : <Copy size={14} />}
          {copiedCode === id ? '已复制' : '复制'}
        </button>
      </div>
      <pre className="docs-code-content">
        <code>{code}</code>
      </pre>
    </div>
  );

  // 通用集成指南渲染函数
  const renderIntegrationGuide = (title) => (
    <div className="docs-section">
      <div className="docs-breadcrumb">
        <span onClick={() => setActiveItem(null)}>文档主页</span> <ChevronRight size={14} /> <span>{title}</span>
      </div>
      <h1 className="docs-title">{title}</h1>
      <p className="docs-lead">
        由于一坨中转站提供了完全兼容 <code>OpenAI</code> 标准的 API，您可以非常轻松地将其接入到任何支持自定义 OpenAI 代理的工具中。
      </p>
      
      <h3 className="docs-subtitle">通用配置参数</h3>
      <div className="docs-steps">
        <div className="docs-step">
          <div className="docs-step-number">1</div>
          <div className="docs-step-content">
            <h4>Base URL (API 端点)</h4>
            <p>在您的工具设置中找到 "Base URL", "API Endpoint", "Custom Proxy" 等类似选项，填入：</p>
            <div className="docs-callout">
              <code>https://api.yituo.dev/v1</code>
            </div>
            <p style={{fontSize: '0.85rem', color: '#888', marginTop: '8px'}}>*注意：部分工具可能不需要末尾的 <code>/v1</code>，如果报错请尝试去掉。</p>
          </div>
        </div>
        <div className="docs-step">
          <div className="docs-step-number">2</div>
          <div className="docs-step-content">
            <h4>API Key (密钥)</h4>
            <p>填入您在一坨中转站控制台生成的 API Key（以 <code>sk-</code> 开头）。</p>
          </div>
        </div>
        <div className="docs-step">
          <div className="docs-step-number">3</div>
          <div className="docs-step-content">
            <h4>模型名称 (Model Name)</h4>
            <p>你可以填入任何一坨中转站支持的模型名，比如 <code>claude-3-5-sonnet</code>, <code>gpt-4o</code> 或 <code>google/gemini-1.5-pro</code>。</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    if (!activeItem) return null;

    // 特定页面的内容
    if (activeItem.id === 'quickstart') {
      return (
        <div className="docs-section">
          <div className="docs-breadcrumb">
            <span onClick={() => setActiveItem(null)}>文档主页</span> <ChevronRight size={14} /> <span>{activeItem.title}</span>
          </div>
          <h1 className="docs-title">快速入门 (Quickstart)</h1>
          <p className="docs-lead">
            欢迎使用一坨中转站！我们为您提供了一个完全兼容 OpenAI 格式的单一接口，通过这个接口，您可以调用全球 200+ 顶级 AI 模型。
          </p>
          
          <h3 className="docs-subtitle">接入三步曲</h3>
          <div className="docs-steps">
            <div className="docs-step">
              <div className="docs-step-number">1</div>
              <div className="docs-step-content">
                <h4>注册账号并充值</h4>
                <p>前往 <a href="/register">控制台</a> 注册您的专属账号。首次注册成功后，您可以在“账单与充值”页面进行余额充值。</p>
              </div>
            </div>
            <div className="docs-step">
              <div className="docs-step-number">2</div>
              <div className="docs-step-content">
                <h4>生成 API Key</h4>
                <p>进入“API 密钥”管理面板，点击“生成新密钥”。该密钥将以 <code>sk-</code> 开头，请妥善保管。</p>
              </div>
            </div>
            <div className="docs-step">
              <div className="docs-step-number">3</div>
              <div className="docs-step-content">
                <h4>修改您的代码端点</h4>
                <p>将您代码中原本指向 <code>api.openai.com</code> 的 Base URL 替换为：</p>
                <div className="docs-callout">
                  <code>https://api.yituo.dev/v1</code>
                </div>
              </div>
            </div>
          </div>
          
          <h3 className="docs-subtitle" style={{marginTop:'40px'}}>cURL 快速测试</h3>
          <CodeBlock 
            id="curl1"
            language="bash" 
            code={`curl https://api.yituo.dev/v1/chat/completions \\
-H "Content-Type: application/json" \\
-H "Authorization: Bearer 您的_API_KEY" \\
-d '{
  "model": "gpt-3.5-turbo",
  "messages": [{"role": "user", "content": "一坨中转站是什么？"}],
  "stream": true
}'`} 
          />
        </div>
      );
    }
    
    if (activeItem.id === 'errors') {
      return (
        <div className="docs-section">
          <div className="docs-breadcrumb">
            <span onClick={() => setActiveItem(null)}>文档主页</span> <ChevronRight size={14} /> <span>{activeItem.title}</span>
          </div>
          <h1 className="docs-title">错误代码 (Error Codes)</h1>
          <p className="docs-lead">
            当您的请求失败时，一坨中转站会返回标准的 JSON 错误格式，并在 HTTP 状态码中反映错误类型。
          </p>

          <table className="docs-table">
            <thead>
              <tr>
                <th>状态码</th>
                <th>错误类型</th>
                <th>排查建议</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>401</code></td>
                <td>Invalid Authentication</td>
                <td>API Key 不存在、已被删除或未包含在请求头中。</td>
              </tr>
              <tr>
                <td><code>402</code></td>
                <td>Insufficient Balance</td>
                <td>您的账号余额不足。请前往控制台进行充值。</td>
              </tr>
              <tr>
                <td><code>404</code></td>
                <td>Model Not Found</td>
                <td>您请求的模型标识符不存在。</td>
              </tr>
              <tr>
                <td><code>429</code></td>
                <td>Rate Limit Reached</td>
                <td>并发请求过高，触发了限流熔断。</td>
              </tr>
            </tbody>
          </table>
        </div>
      );
    }

    if (activeItem.id === 'billing') {
      return (
        <div className="docs-section">
          <div className="docs-breadcrumb">
            <span onClick={() => setActiveItem(null)}>文档主页</span> <ChevronRight size={14} /> <span>{activeItem.title}</span>
          </div>
          <h1 className="docs-title">计费与限流</h1>
          <p className="docs-lead">
            我们采用完全透明的按量计费 (Pay-as-you-go) 模式。无月租，不使用不扣费。
          </p>

          <div className="docs-card-grid">
            <div className="docs-card">
              <h4>按 Token 计费</h4>
              <p>系统会自动帮您换算为美元 ($) 余额并在每次请求后实时扣款。</p>
            </div>
            <div className="docs-card">
              <h4>并发限制 (Rate Limits)</h4>
              <p>新注册用户默认并发上限为 5 请求/秒。充值满 $50 后自动解除限制。</p>
            </div>
          </div>
        </div>
      );
    }

    // 其他未专门编写内容的选项卡，显示万能集成模板
    return renderIntegrationGuide(activeItem.title);
  };

  return (
    <div className="docs-page-wrapper">
      {!activeItem ? (
        // 层级 1：大网格门户门户
        <div className="docs-portal-container">
          <div className="docs-portal-header">
            <h1>一坨中转站文档枢纽</h1>
            <p>从 API 基础配置到各大平台的一键接入，所有文档一网打尽。</p>
          </div>
          
          {docsData.map((section, sIdx) => (
            <div key={sIdx} className="docs-category-block">
              <h2 className="docs-category-title">{section.category}</h2>
              <div className="docs-portal-grid">
                {section.items.map((item, iIdx) => (
                  <div 
                    key={iIdx} 
                    className="docs-portal-card"
                    onClick={() => setActiveItem(item)}
                  >
                    <div className="docs-card-icon">{item.icon}</div>
                    <div className="docs-card-content">
                      <h3 className="docs-card-title">{item.title}</h3>
                      <p className="docs-card-desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        // 层级 2：内容阅读模式
        <div className="docs-container">
          <div className="docs-sidebar">
            <div className="docs-sidebar-header" onClick={() => setActiveItem(null)} style={{cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'}}>
               返回导航
            </div>
            
            <div className="docs-sidebar-scroll">
              {docsData.map((section, sIdx) => (
                <div key={sIdx} className="docs-sidebar-section">
                  <div className="docs-sidebar-subtitle">{section.category}</div>
                  <nav className="docs-nav">
                    {section.items.map((item, iIdx) => (
                      <button 
                        key={iIdx}
                        className={`docs-nav-item ${activeItem.id === item.id ? 'active' : ''}`}
                        onClick={() => setActiveItem(item)}
                        title={item.title}
                      >
                        <span className="docs-nav-icon">{item.icon}</span>
                        <span className="docs-nav-text">{item.title}</span>
                      </button>
                    ))}
                  </nav>
                </div>
              ))}
            </div>
          </div>
          
          <div className="docs-content">
            {renderContent()}
          </div>
        </div>
      )}
    </div>
  );
};

export default DocsPage;
