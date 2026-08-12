import React, { useState, useEffect } from 'react';
import { Tag, ChevronDown, Check, Zap, Cpu, Ghost, MessageSquare, Terminal, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './App.css';

const PricingPage = () => {
  const [payMethod, setPayMethod] = useState('credit');
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pricing-page-wrapper">
      
      {/* Top Header */}
      <div className="pricing-header-section">
        <div className="pricing-badge">
          <Zap size={14} /> 价格
        </div>
        <h1 className="pricing-title">价格</h1>
        <p className="pricing-subtitle">无论你是在发布应用，还是在进行长时间的角色聊天会话。一个套餐，所有模型。</p>
      </div>

      {/* Pay-as-you-go Section */}
      <div className="pricing-paygo-section">
        <div className="pricing-small-sup text-emerald">从这里开始</div>
        <h2>按量付费</h2>
        <p className="paygo-desc">充值额度，调用任意模型。</p>

        <div className="pricing-method-toggle">
          <span className="method-label">支付方式</span>
          <div className="method-switcher">
            <button className={`method-btn ${payMethod === 'credit' ? 'active' : ''}`} onClick={() => setPayMethod('credit')}>信用卡</button>
            <button className={`method-btn ${payMethod === 'crypto' ? 'active' : ''}`} onClick={() => setPayMethod('crypto')}>加密货币</button>
          </div>
        </div>

        <div className="pricing-preset-grid">
          <button className="preset-btn">$1</button>
          <button className="preset-btn">$5</button>
          <button className="preset-btn">$10</button>
          <button className="preset-btn">$20</button>
          <button className="preset-btn">$50</button>
          <button className="preset-btn">$100</button>
          <button className="preset-btn">$200</button>
          <button className="preset-btn">$500</button>
        </div>

        <div className="pricing-paygo-footer">
          <p className="no-expire">额度永不过期。</p>
          <a href="https://discord.com" target="_blank" rel="noreferrer" className="discord-link">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
              <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/>
            </svg>
            需要定制方案？在 Discord 上咨询
          </a>
        </div>
      </div>

      <div className="pricing-divider-line"></div>

      {/* Subscription Info */}
      <div className="pricing-subs-info">
        <h3>经常使用？订阅可每月获得更多额度。</h3>
        <p>想要灵活充值。用量稳定后订阅，在支付金额之外额外获得额度。</p>
        <ChevronDown size={20} className="text-emerald" style={{ marginTop: '16px' }} />
      </div>

      {/* Subs Cards Grid */}
      <div className="pricing-cards-container">
        
        {/* Card 1 */}
        <div className="pricing-card">
          <div className="pc-top">
            <h4 className="pc-tier-name">基础版</h4>
            <div className="pc-price-green">
              <h2>$20</h2>
              <span>/ 月</span>
            </div>
            <p className="pc-desc">支付 $20/月，获得基础模型调用权限。<br/>适用于轻度体验用户。</p>
          </div>
          <div className="pc-bottom">
            <ul className="pc-features">
              <li><Check size={14} className="text-emerald"/> 包含全部模型</li>
              <li><Check size={14} className="text-emerald"/> 自动容灾</li>
              <li><Check size={14} className="text-emerald"/> OpenAI 兼容端点</li>
              <li><Check size={14} className="text-emerald"/> 99.9% 可用率 SLA</li>
            </ul>
            <div className="pc-btn-wrap">
              <Link to="/dashboard?tab=billing" className="pc-btn outline" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>去控制台订阅</Link>
            </div>
          </div>
        </div>

        {/* Card 2 (Popular) */}
        <div className="pricing-card popular">
          <div className="pc-best-value text-emerald">最超值</div>
          <div className="pc-popular-badge">热门</div>
          <div className="pc-top">
            <h4 className="pc-tier-name" style={{ color: '#a855f7' }}>PRO 计划</h4>
            <div className="pc-price-green">
              <h2 style={{ color: '#a855f7' }}>$50</h2>
              <span>/ 月</span>
            </div>
            <p className="pc-desc">解锁绝大部分高端模型使用权限。<br/>(包含 GPT-4, Claude 3 等)</p>
          </div>
          <div className="pc-bottom">
            <ul className="pc-features">
              <li><Check size={14} className="text-emerald"/> 包含全部模型</li>
              <li><Check size={14} className="text-emerald"/> 自动容灾</li>
              <li><Check size={14} className="text-emerald"/> OpenAI 兼容端点</li>
              <li><Check size={14} className="text-emerald"/> 优先路由</li>
              <li><Check size={14} className="text-emerald"/> 99.9% 可用率 SLA</li>
            </ul>
            <div className="pc-btn-wrap">
              <Link to="/dashboard?tab=billing" className="pc-btn dark" style={{ display: 'block', textAlign: 'center', textDecoration: 'none', background: '#a855f7', border: 'none' }}><Zap size={14} style={{ marginRight: '6px' }}/> 去控制台订阅</Link>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="pricing-card">
          <div className="pc-top">
            <h4 className="pc-tier-name" style={{ color: '#f59e0b' }}>VIP 计划</h4>
            <div className="pc-price-green">
              <h2 style={{ color: '#f59e0b' }}>$100</h2>
              <span>/ 月</span>
            </div>
            <p className="pc-desc">尊享所有模型最高优先级访问。<br/>大额度及企业级专属支持通道。</p>
          </div>
          <div className="pc-bottom">
            <ul className="pc-features">
              <li><Check size={14} className="text-emerald"/> 包含全部模型</li>
              <li><Check size={14} className="text-emerald"/> 自动容灾</li>
              <li><Check size={14} className="text-emerald"/> OpenAI 兼容端点</li>
              <li><Check size={14} className="text-emerald"/> 优先路由</li>
              <li><Check size={14} className="text-emerald"/> 专属支持</li>
              <li><Check size={14} className="text-emerald"/> 99.9% 可用率 SLA</li>
            </ul>
            <div className="pc-btn-wrap">
              <Link to="/dashboard?tab=billing" className="pc-btn outline" style={{ display: 'block', textAlign: 'center', textDecoration: 'none', borderColor: '#f59e0b', color: '#f59e0b' }}>去控制台订阅</Link>
            </div>
          </div>
        </div>

      </div>

      <div className="pricing-divider-line large"></div>

      {/* Integrations Section (Reused) */}
      <section className="uno-integrations-section pricing-integrations">
        <div className="uno-integrations-inner">
          <div className="uno-integrations-header">
            <span className="uno-integrations-sup">热门路径</span>
            <h2>选择你真正使用的客户端。</h2>
            <p>UnoRouter 可作为自定义的 OpenAI 兼容 API，在编程智能体、角色聊天客户端、AI 聊天客户端和 CLI 工具之间通用。</p>
          </div>
          <div className="uno-integrations-grid">
            <a className="uno-integration-card card-border-emerald" href="/docs">
              <div className="uno-integration-card-top">
                <div className="uno-icon-wrapper text-emerald">
                  <div className="uno-icon-glow bg-emerald"></div>
                  <Cpu className="uno-icon relative" />
                </div>
                <h3 className="text-emerald">编程智能体</h3>
              </div>
              <p>OpenCode, Cline, Roo Code, Kilo Code, Zed 等。</p>
              <div className="uno-integration-card-bottom">
                <span>查看指南</span>
                <div className="uno-arrow-btn border-emerald text-emerald hover-bg-emerald"><ArrowRight size={14} /></div>
              </div>
            </a>
            
            <a className="uno-integration-card card-border-rose" href="/docs">
              <div className="uno-integration-card-top">
                <div className="uno-icon-wrapper text-rose">
                  <div className="uno-icon-glow bg-rose"></div>
                  <Ghost className="uno-icon relative" />
                </div>
                <h3 className="text-rose">角色与虚构客户端</h3>
              </div>
              <p>SillyTavern, Janitor.AI, Chub, 和 RisuAI。</p>
              <div className="uno-integration-card-bottom">
                <span>查看指南</span>
                <div className="uno-arrow-btn border-rose text-rose hover-bg-rose"><ArrowRight size={14} /></div>
              </div>
            </a>

            <a className="uno-integration-card card-border-blue" href="/docs">
              <div className="uno-integration-card-top">
                <div className="uno-icon-wrapper text-blue">
                  <div className="uno-icon-glow bg-blue"></div>
                  <MessageSquare className="uno-icon relative" />
                </div>
                <h3 className="text-blue">聊天客户端</h3>
              </div>
              <p>桌面应用、网页界面以及通用的 OpenAI 兼容客户端。</p>
              <div className="uno-integration-card-bottom">
                <span>查看指南</span>
                <div className="uno-arrow-btn border-blue text-blue hover-bg-blue"><ArrowRight size={14} /></div>
              </div>
            </a>

            <a className="uno-integration-card card-border-orange" href="/docs">
              <div className="uno-integration-card-top">
                <div className="uno-icon-wrapper text-orange">
                  <div className="uno-icon-glow bg-orange"></div>
                  <Terminal className="uno-icon relative" />
                </div>
                <h3 className="text-orange">CLI 工具</h3>
              </div>
              <p>Aider, Codex, Gemini CLI, OpenClaw 和终端代理。</p>
              <div className="uno-integration-card-bottom">
                <span>查看指南</span>
                <div className="uno-arrow-btn border-orange text-orange hover-bg-orange"><ArrowRight size={14} /></div>
              </div>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default PricingPage;
