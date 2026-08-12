import React, { useState, useEffect } from 'react';
import { ShieldCheck, History, BarChart2, Shield, RefreshCw, ChevronDown, CheckCircle2 } from 'lucide-react';
import './App.css';

const DetectorPage = () => {
  const [activeTab, setActiveTab] = useState('detect'); // detect, history, leaderboard
  const [apiFormat, setApiFormat] = useState('anthropic'); // anthropic, openai, google
  const [isPublic, setIsPublic] = useState(true);
  
  // Accordion state
  const [openWorkings, setOpenWorkings] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleWorking = (index) => {
    setOpenWorkings(openWorkings === index ? null : index);
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="detector-page-wrapper">
      {/* Header */}
      <div className="detector-header">
        <div className="det-small-sup">先验证再信任</div>
        <h1 className="det-title">AI API 模型检测器</h1>
        <p className="det-subtitle">检查端点是否真正提供其声称的模型。在你的浏览器中运行，你的密钥不会发送到我们的服务器。</p>
      </div>

      {/* Tabs */}
      <div className="det-tabs-container">
        <div className="det-tabs">
          <div 
            className={`det-tab ${activeTab === 'detect' ? 'active' : ''}`}
            onClick={() => setActiveTab('detect')}
          >
            <ShieldCheck size={18} /> 检测
          </div>
          <div 
            className={`det-tab ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            <History size={18} /> 历史
          </div>
          <div 
            className={`det-tab ${activeTab === 'leaderboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('leaderboard')}
          >
            <BarChart2 size={18} /> 排行榜
          </div>
        </div>
      </div>

      {/* Main Config Card */}
      <div className="det-config-card">
        <div className="det-card-header">
          <Shield size={18} className="text-primary" style={{ marginTop: '2px' }} />
          <div>
            <h3>请求配置</h3>
            <p>配置端点和密钥，然后在浏览器中运行检测。</p>
          </div>
        </div>

        <div className="det-card-body">
          <div className="det-input-group">
            <label>API 格式</label>
            <div className="det-api-format-grid">
              <div 
                className={`det-format-btn ${apiFormat === 'anthropic' ? 'active' : ''}`}
                onClick={() => setApiFormat('anthropic')}
              >
                <div className="det-format-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.33 14.17l-1.42 1.42-3.83-3.83v-5.6h2v4.77l2.83 2.83z" />
                  </svg>
                </div>
                <div className="det-format-text">
                  <strong>Anthropic (Claude)</strong>
                  <span>/v1/messages</span>
                </div>
              </div>
              
              <div 
                className={`det-format-btn ${apiFormat === 'openai' ? 'active' : ''}`}
                onClick={() => setApiFormat('openai')}
              >
                <div className="det-format-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0462 6.0462 0 0 0 5.4113-3.202 5.985 5.985 0 0 0 3.9977-2.9001 6.0516 6.0516 0 0 0-.387-7.0768zM13.2599 22.3833a4.4172 4.4172 0 0 1-2.906-1.0827l.0332-.019 5.8672-3.3932a1.6443 1.6443 0 0 0 .8221-1.4308V8.6534l1.785 1.0334a.0975.0975 0 0 1 .0475.0854v7.199a4.464 4.464 0 0 1-5.649 4.4121zm-8.6253-3.0567a4.4267 4.4267 0 0 1-.9545-2.9465l.0285.0237 5.8672 3.3932a1.6586 1.6586 0 0 0 1.6538 0l6.762-3.913v2.062a.0975.0975 0 0 1-.0522.0854l-6.2415 3.6063a4.464 4.464 0 0 1-7.0633-2.3111zM2.8687 9.536a4.422 4.422 0 0 1 1.956-2.023l-.0047.0332v6.7865a1.6538 1.6538 0 0 0 .8316 1.4308l6.762 3.913-1.785 1.0334a.0975.0975 0 0 1-.1044 0l-6.2368-3.6015a4.464 4.464 0 0 1-1.4187-7.5724zm14.1554-1.2917l-6.762-3.913 1.785-1.0334a.0975.0975 0 0 1 .1044 0l6.2368 3.6015a4.4688 4.4688 0 0 1 2.3732 5.068 4.4362 4.4362 0 0 1-.9545 2.5036l-.0285-.0237-5.8672-3.3932a1.6586 1.6586 0 0 0-1.6538 0v-2.81zm-7.6166 4.3973a2.0305 2.0305 0 1 1 2.0305-2.0305 2.0305 2.0305 0 0 1-2.0305 2.0305zm-3.1493-2.906l.0047-.0332v-6.7865a1.6538 1.6538 0 0 0-.8316-1.4308l-5.8672-3.3932a4.464 4.464 0 0 1 5.649-4.4121 4.4172 4.4172 0 0 1 2.906 1.0827l-.0332.019-5.8672 3.3932a1.6443 1.6443 0 0 0-.8221 1.4308v7.8042a.0975.0975 0 0 1-.0475-.0854z" />
                  </svg>
                </div>
                <div className="det-format-text">
                  <strong>OpenAI (GPT)</strong>
                  <span>/v1/chat/completions</span>
                </div>
              </div>

              <div 
                className={`det-format-btn ${apiFormat === 'google' ? 'active' : ''}`}
                onClick={() => setApiFormat('google')}
              >
                <div className="det-format-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                  </svg>
                </div>
                <div className="det-format-text">
                  <strong>Google (Gemini)</strong>
                  <span>/v1beta/.../generateContent</span>
                </div>
              </div>
            </div>
          </div>

          <div className="det-input-row">
            <div className="det-input-group">
              <label>API 基础地址</label>
              <input type="text" placeholder="https://api.example.com" className="det-input" />
            </div>
            <div className="det-input-group">
              <label>API 密钥</label>
              <input type="password" placeholder="sk-..." className="det-input" />
            </div>
          </div>

          <div className="det-input-group">
            <label>模型</label>
            <input type="text" defaultValue="claude-opus-4-6" className="det-input" />
          </div>

          <div className="det-toggle-row">
            <div>
              <strong>发布到公开排行榜</strong>
              <p>仅分享主机、模型和分数。绝不分享你的密钥。</p>
            </div>
            <div className={`det-toggle ${isPublic ? 'active' : ''}`} onClick={() => setIsPublic(!isPublic)}>
              <div className="det-toggle-handle"></div>
            </div>
          </div>

          <button className="det-submit-btn">
            <RefreshCw size={16} /> 开始检测
          </button>
        </div>
      </div>

      {/* Feature Section */}
      <h2 className="det-section-title">这款检测器为何与众不同</h2>
      <div className="det-feature-grid">
        <div className="det-feature-card">
          <h4><ShieldCheck size={16} /> 确定性的，而非猜测</h4>
          <p>每项检查都匹配回复中的具体信号，因此我们不会像统计指纹那样把真实模型误标为伪造。请阅读确切的代码。</p>
        </div>
        <div className="det-feature-card">
          <h4><Shield size={16} /> 经服务器验证方可发布</h4>
          <p>结果只有在我们的服务器亲自重新运行整套测试之后才会登上公开榜单，因此排名无法伪造。</p>
        </div>
        <div className="det-feature-card">
          <h4><History size={16} /> 你能看见的证据</h4>
          <p>每条判定都会显示发送的提示、原始回复，以及触发它的匹配文本。没有任何东西被隐藏。</p>
        </div>
      </div>

      {/* How it Works Accordion */}
      <h2 className="det-section-title"><ShieldCheck size={18} style={{ display: 'inline', verticalAlign: 'text-bottom' }} /> 检测如何工作</h2>
      <div className="det-accordion">
        {[
          '编程工具外壳',
          '诈骗/盗取令牌页面',
          '意外的语言泄漏',
          '回复混淆（不安全的代理）',
          '外来厂商身份',
          '层级降级 (Claude)'
        ].map((title, i) => (
          <div key={i} className="det-accordion-item">
            <div className="det-accordion-header" onClick={() => toggleWorking(i)}>
              <span>{title}</span>
              <ChevronDown size={18} className={`det-chevron ${openWorkings === i ? 'open' : ''}`} />
            </div>
            {openWorkings === i && (
              <div className="det-accordion-content">
                <p>这里是关于 {title} 的详细说明内容，解释了具体的检测机制和原理。</p>
              </div>
            )}
          </div>
        ))}
        
        <div className="det-accordion-footer">
          <h4>什么不会被计为伪造</h4>
          <ul className="det-check-list">
            <li><CheckCircle2 size={16} className="text-emerald" /> <strong>版本含糊</strong> 真实模型会确认厂商和层级，但往往不确定自己的确切版本。仅此一点绝不算失败，只标记为提示性信息。</li>
            <li><CheckCircle2 size={16} className="text-emerald" /> <strong>临时错误</strong> 速率限制 (429)、5xx 和超时会把一次运行标记为未验证，绝不标记为可疑。真实端点偶尔状态不佳并不会被惩罚。</li>
            <li><CheckCircle2 size={16} className="text-emerald" /> <strong>云主机名称</strong> 把 AWS Bedrock、Google Vertex 或 Azure 说成主机是可接受的，因为这些都是转售真实模型的合法方式。</li>
            <li><CheckCircle2 size={16} className="text-emerald" /> <strong>协议重塑</strong> 在 chat-completions 与原生 messages 格式之间转换是正常的网关行为，只要模型本身是真实的，就不是欺诈信号。</li>
            <li><CheckCircle2 size={16} className="text-emerald" /> <strong>单个不稳定的探针</strong> 四个探针中通过三个就足以判定为真实，因此单个偏差回答不会让诚实的端点蒙冤。</li>
          </ul>
        </div>
      </div>
      
      <div className="det-footer-links">
        整个测试器都是开源的。准确了解运行了哪些探测以及原因：<a href="#">查看检测代码</a><br/>
        对更好的探测有想法吗？在这里提交：<a href="#">提交一个 GitHub issue</a> &nbsp; <a href="#">在 Discord 上报告</a>
      </div>

      {/* FAQ Accordion */}
      <h2 className="det-section-title"><div className="icon-circle">?</div> 常见问题</h2>
      <div className="det-accordion">
        {[
          '我的 API 密钥安全吗？',
          '为什么有时需要服务器代理？',
          '评分有多可靠？',
          '我如何报告误报？',
          '支持哪些 API 协议？',
          '它是开源的吗？'
        ].map((title, i) => (
          <div key={i} className="det-accordion-item">
            <div className="det-accordion-header" onClick={() => toggleFaq(i)}>
              <span>{title}</span>
              <ChevronDown size={18} className={`det-chevron ${openFaq === i ? 'open' : ''}`} />
            </div>
            {openFaq === i && (
              <div className="det-accordion-content">
                <p>这里是关于 "{title}" 的详细解答。所有的验证都在您的本地浏览器中进行，您的密钥不会被保存。</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="det-bottom-footer">
        <div className="dbf-left">
          <h4><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ marginRight: '8px' }}><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/></svg> 开源。欢迎验证与改进。</h4>
          <p>检测代码是开源的。你可以查看具体运行了哪些探测以及原因，建议新的检测，或在我们的 Discord 上讨论检测方法。</p>
          <div className="dbf-links">
            <a href="#">在 GitHub 上查看代码</a>
            <a href="#">在 Discord 上讨论检测</a>
          </div>
        </div>
      </div>

    </div>
  );
};

export default DetectorPage;
