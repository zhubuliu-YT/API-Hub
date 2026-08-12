import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate, useLocation } from 'react-router-dom';
import CopyButton from './components/CopyButton';
import GlobalToast from './components/GlobalToast';
import PaymentModal from './components/PaymentModal';
import CardPaymentModal from './components/CardPaymentModal';
import CryptoPaymentModal from './components/CryptoPaymentModal';
import { Bot, Brain, Component, Cpu, CreditCard, Ghost, Hexagon, Key, LogOut, Mail, MessageSquare, Monitor, Moon, Plus, Send, Settings, Sparkles, Sun, Terminal, Trash2, Webhook, Zap, Code, MessageCircle, Users, Lock, Smile, MoreVertical, Check, ArrowRight, Copy, X, LayoutDashboard, FileText, Link2, Activity, TrendingDown, Hash, DollarSign, Package, Gauge, Calendar, RefreshCw, Code2, Search, Filter, ExternalLink, Fingerprint, ShieldCheck } from 'lucide-react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { DateRange } from 'react-date-range';
import { format, startOfDay, endOfDay, setHours, setMinutes } from 'date-fns';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import DocsPage from './DocsPage';
import ModelsPage from './ModelsPage';
import RankingsPage from './RankingsPage';
import ModelDetailsPage from './ModelDetailsPage';
import PricingPage from './PricingPage';
import ChatPage from './ChatPage';
import DetectorPage from './DetectorPage';
import './App.css';

// 替换为您的真实 Google Client ID
const GOOGLE_CLIENT_ID = '385310128552-9su8i8bft156hju59orb64hpbjsi444d.apps.googleusercontent.com';

const Navbar = ({ isAuthenticated, logout, theme, setTheme, userRole, userTier }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  if (location.pathname.startsWith('/chat')) return null;

  const getThemeIcon = () => {
    if (theme === 'light') return <Sun size={18} />;
    if (theme === 'dark') return <Moon size={18} />;
    return <Monitor size={18} />;
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <Ghost className="text-gradient" size={28} />
        <span>-坨-API站</span>
      </Link>
      
      <div className="nav-links">
        <Link to="/models" className="nav-link">支持模型</Link>
        <Link to="/rankings" className="nav-link">排行榜</Link>
        <Link to="/pricing" className="nav-link">计费价格</Link>
        <Link to="/chat" className="nav-link">开始聊天</Link>
        <Link to="/detector" className="nav-link">检测器</Link>
        <Link to="/docs" className="nav-link">开发文档</Link>
      </div>
      <div className="nav-actions">
        
        {/* Theme Switcher */}
        <div style={{ position: 'relative' }}>
          <button 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="nav-link"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '8px', display: 'flex', alignItems: 'center' }}
            title="切换主题"
          >
            {getThemeIcon()}
          </button>
          
          {dropdownOpen && (
            <div style={{
              position: 'absolute', top: '100%', right: 0, marginTop: '8px',
              background: 'var(--card-bg)', border: '1px solid var(--card-border)',
              borderRadius: '8px', padding: '4px', display: 'flex', flexDirection: 'column',
              minWidth: '120px', zIndex: 1000, backdropFilter: 'blur(12px)'
            }}>
              <button className="nav-link" style={{ textAlign: 'left', padding: '8px 12px', background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', gap: '8px', borderRadius: '4px', cursor: 'pointer' }} onClick={() => { setTheme('light'); setDropdownOpen(false); }}>
                <Sun size={16} /> 浅色
              </button>
              <button className="nav-link" style={{ textAlign: 'left', padding: '8px 12px', background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', gap: '8px', borderRadius: '4px', cursor: 'pointer' }} onClick={() => { setTheme('dark'); setDropdownOpen(false); }}>
                <Moon size={16} /> 深色
              </button>
              <button className="nav-link" style={{ textAlign: 'left', padding: '8px 12px', background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', gap: '8px', borderRadius: '4px', cursor: 'pointer' }} onClick={() => { setTheme('system'); setDropdownOpen(false); }}>
                <Monitor size={16} /> 随系统
              </button>
            </div>
          )}
        </div>

        {isAuthenticated ? (
          <>
            {userTier === 'pro' && (
              <span style={{ fontSize: '0.75rem', background: 'rgba(168, 85, 247, 0.15)', color: '#a855f7', border: '1px solid rgba(168, 85, 247, 0.3)', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Sparkles size={12}/> PRO
              </span>
            )}
            {userTier === 'vip' && (
              <span style={{ fontSize: '0.75rem', background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Sparkles size={12}/> VIP
              </span>
            )}
            {userRole === 'admin' && (
              <Link to="/admin" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem', color: 'var(--accent-color)', borderColor: 'var(--accent-color)' }}>超管后台</Link>
            )}
            <Link to="/dashboard" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>控制台</Link>
            <button onClick={logout} className="nav-link" style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}><LogOut size={16}/> 退出</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">登录</Link>
            <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>注册使用</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const LandingPage = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    tokensServed: 0,
    requests: 0,
    tokensPerMin: 0,
    models: 0,
    providers: 0,
    free: 0,
    paid: 0
  });

  const titles = ['聊天.', '故事.', 'API.', '角色.', '智能.', '代码.'];
  const [titleIndex, setTitleIndex] = useState(0);
  const [tps, setTps] = useState("0.0");

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchStats = () => {
      fetch('http://localhost:3001/api/stats')
        .then(res => res.json())
        .then(data => {
          setStats(data);
          setTps((Math.random() * 500 + 2000).toFixed(1)); // Keep visual tps random for now
        })
        .catch(err => console.error('Error fetching stats:', err));
    };

    fetchStats();
    
    // Poll stats every 5 seconds instead of fast mock interval
    const interval = setInterval(fetchStats, 5000);

    const titleInterval = setInterval(() => {
      setTitleIndex(prev => (prev + 1) % titles.length);
    }, 2500);

    return () => {
      clearInterval(interval);
      clearInterval(titleInterval);
    };
  }, []);

  const formatNumber = (num) => {
    return num.toLocaleString('en-US');
  };

  return (
    <div className="main-content unorouter-landing-page">
      <div className="unorouter-bg-effect">
        <div className="bg-line bg-line-1"></div>
        <div className="bg-line bg-line-2"></div>
        <div className="bg-line bg-line-3"></div>
        <div className="bg-line bg-line-4"></div>
        <div className="bg-line bg-line-5"></div>
        <div className="bg-line bg-line-6"></div>
        <div className="bg-line bg-line-7"></div>
        <div className="bg-line bg-line-8"></div>
        <div className="bg-line bg-line-9"></div>
        <div className="bg-line bg-line-10"></div>
        <div className="bg-line bg-line-11"></div>
        <div className="bg-line bg-line-12"></div>
        <div className="bg-line bg-line-13"></div>
        <div className="bg-line bg-line-14"></div>
        <div className="bg-line bg-line-15"></div>
        <div className="bg-line bg-line-16"></div>
        <div className="bg-line bg-line-17"></div>
        <div className="bg-line bg-line-18"></div>
        <div className="bg-line bg-line-19"></div>
        <div className="bg-line bg-line-20"></div>
        <div className="bg-line bg-line-21"></div>
        <div className="bg-line bg-line-22"></div>
        <div className="bg-line bg-line-23"></div>
        <div className="bg-line bg-line-24"></div>
        <div className="bg-line bg-line-25"></div>
        <div className="bg-line bg-line-26"></div>
        <div className="bg-line bg-line-27"></div>
        <div className="bg-line bg-line-28"></div>
        <div className="bg-line bg-line-29"></div>
        <div className="bg-line bg-line-30"></div>
        <div className="bg-line bg-line-31"></div>
        <div className="bg-line bg-line-32"></div>
        <div className="bg-line bg-line-33"></div>
        <div className="bg-line bg-line-34"></div>
        <div className="bg-line bg-line-35"></div>
      </div>
      <section className="unorouter-hero">
        <div className="unorouter-hero-inner">
          <div className="unorouter-hero-text">
            <div className="unorouter-hero-badge">
              <span className="unorouter-hero-pulse-ring">
                <span className="unorouter-hero-pulse-dot"></span>
              </span>
              <span className="unorouter-hero-badge-text">路由器在线</span>
            </div>
            <h1 className="unorouter-hero-title">
              统一 <br/>
              <span className="unorouter-hero-title-sub" style={{color: 'var(--text-primary)', display: 'inline-block', minWidth: '4em', transition: 'opacity 0.3s'}} key={titleIndex}>
                {titles[titleIndex]}
              </span>
            </h1>
            <p className="unorouter-hero-subtitle">
              UnoRouter 用一把密钥，把你连接到 {stats.models}+ 个 AI 模型。用它来构建应用、运行智能体，或者跳过设置，直接在本站与角色聊天。同一把密钥，同样的速度，同样的价格。
            </p>
            <div className="unorouter-hero-actions">
              <button className="uno-btn uno-btn-primary" onClick={() => navigate('/login')}>
                <Zap size={14} /> 立即开始
              </button>
              <button className="uno-btn uno-btn-outline group-hover-icon" onClick={() => navigate('/models')}>
                查看模型
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide-chevron-right icon-anim"><path d="m9 18 6-6-6-6"></path></svg>
              </button>
              <button className="uno-btn uno-btn-outline" onClick={() => navigate('/chat')}>
                <MessageSquare size={14} /> 打开聊天
              </button>
            </div>
            <div className="unorouter-hero-grid-4">
              <div className="uno-grid-box">
                <span className="uno-grid-label">模型</span>
                <span className="uno-grid-value">{stats.models}</span>
                <div className="uno-grid-desc"><div className="uno-grid-dot"></div> 可路由</div>
              </div>
              <div className="uno-grid-box">
                <span className="uno-grid-label">提供方</span>
                <span className="uno-grid-value">{stats.providers}+</span>
                <div className="uno-grid-desc"><div className="uno-grid-dot"></div> 上游节点</div>
              </div>
              <div className="uno-grid-box">
                <span className="uno-grid-label">免费</span>
                <span className="uno-grid-value">{stats.free}</span>
                <div className="uno-grid-desc"><div className="uno-grid-dot"></div> 无需费用</div>
              </div>
              <div className="uno-grid-box">
                <span className="uno-grid-label">付费</span>
                <span className="uno-grid-value">{stats.paid}</span>
                <div className="uno-grid-desc"><div className="uno-grid-dot"></div> 按量计费</div>
              </div>
            </div>
          </div>

          <div className="unorouter-hero-stats">
            <div className="unorouter-stats-container">
              <div className="unorouter-stats-top-card">
                <div className="unorouter-stats-header">
                  <span className="unorouter-stats-header-left">
                    <span className="unorouter-stats-pulse"></span>已处理 TOKEN
                  </span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide-activity"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"></path></svg>
                </div>
                <div className="unorouter-stats-big-value">{formatNumber(stats.tokensServed)}</div>
              </div>
              <div className="unorouter-stats-grid-2">
                <div className="unorouter-stats-bottom-card">
                  <span className="unorouter-stats-label">请求数</span>
                  <div className="unorouter-stats-medium-value">{formatNumber(stats.requests)}</div>
                </div>
                <div className="unorouter-stats-bottom-card">
                  <div className="unorouter-stats-flex">
                    <span className="unorouter-stats-label">TOKEN / 分钟</span>
                    <span className="unorouter-stats-live">实时</span>
                  </div>
                  <div className="unorouter-stats-medium-value">{formatNumber(stats.tokensPerMin)}</div>
                </div>
              </div>
            </div>

            {/* Floating Background Icons */}
            <div className="uno-floating-icons">
              <div className="float-icon fi-1"><Brain size={16} /></div>
              <div className="float-icon fi-2"><Bot size={16} /></div>
              <div className="float-icon fi-3"><Ghost size={16} /></div>
              <div className="float-icon fi-4"><Sparkles size={16} /></div>
              <div className="float-icon fi-5"><Terminal size={16} /></div>
              <div className="float-icon fi-6"><Cpu size={16} /></div>
              <div className="float-icon fi-7"><Code size={16} /></div>
              <div className="float-icon fi-8"><Zap size={16} /></div>
              <div className="float-icon fi-9"><MessageSquare size={16} /></div>
              <div className="float-icon fi-10"><Hexagon size={16} /></div>
              <div className="float-icon fi-11"><Component size={16} /></div>
              <div className="float-icon fi-12"><Webhook size={16} /></div>
              
              {/* Extra icons for the empty space above */}
              <div className="float-icon fi-13"><Monitor size={16} /></div>
              <div className="float-icon fi-14"><Key size={16} /></div>
              <div className="float-icon fi-15"><Mail size={16} /></div>
              <div className="float-icon fi-16"><Send size={16} /></div>
              <div className="float-icon fi-17"><Settings size={16} /></div>
              <div className="float-icon fi-18"><Cpu size={16} /></div>
              <div className="float-icon fi-19"><Code size={16} /></div>
              <div className="float-icon fi-20"><Brain size={16} /></div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="uno-integrations-section">
        <div className="uno-integrations-inner">
          <div className="uno-integrations-header">
            <span className="uno-integrations-sup">热门路径</span>
            <h2>选择您正在使用的客户端。</h2>
            <p>-坨-API站可作为自定义的 OpenAI 兼容 API，在编程智能体、角色扮演聊天端、AI 聊天客户端以及各种命令行工具中完美运行。</p>
          </div>
          <div className="uno-integrations-grid">
            <a className="uno-integration-card card-border-emerald" href="/docs">
              <div className="uno-integration-card-top">
                <div className="uno-icon-wrapper text-emerald">
                  <div className="uno-icon-glow bg-emerald"></div>
                  <Cpu className="uno-icon relative" />
                </div>
                <h3 className="text-emerald">编程助手</h3>
              </div>
              <p>OpenCode, Cline, Roo Code, Kilo Code, Zed 及更多编程插件。</p>
              <div className="uno-integration-card-bottom">
                <span>查看指南</span>
                <div className="uno-arrow-btn border-emerald text-emerald hover-bg-emerald"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></div>
              </div>
            </a>
            
            <a className="uno-integration-card card-border-rose" href="/docs">
              <div className="uno-integration-card-top">
                <div className="uno-icon-wrapper text-rose">
                  <div className="uno-icon-glow bg-rose"></div>
                  <Ghost className="uno-icon relative" />
                </div>
                <h3 className="text-rose">角色扮演客户端</h3>
              </div>
              <p>SillyTavern, Janitor.AI, Chub, 以及 RisuAI 等。</p>
              <div className="uno-integration-card-bottom">
                <span>查看指南</span>
                <div className="uno-arrow-btn border-rose text-rose hover-bg-rose"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></div>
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
              <p>各类桌面应用、网页 UI 以及通用的 OpenAI 兼容客户端。</p>
              <div className="uno-integration-card-bottom">
                <span>查看指南</span>
                <div className="uno-arrow-btn border-blue text-blue hover-bg-blue"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></div>
              </div>
            </a>

            <a className="uno-integration-card card-border-orange" href="/docs">
              <div className="uno-integration-card-top">
                <div className="uno-icon-wrapper text-orange">
                  <div className="uno-icon-glow bg-orange"></div>
                  <Terminal className="uno-icon relative" />
                </div>
                <h3 className="text-orange">命令行工具</h3>
              </div>
              <p>Aider, Codex, Gemini CLI, OpenClaw，以及各种终端智能体。</p>
              <div className="uno-integration-card-bottom">
                <span>查看指南</span>
                <div className="uno-arrow-btn border-orange text-orange hover-bg-orange"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Realtime Inference Ticker */}
      <div className="uno-ticker-section">
        <div className="uno-ticker-inner">
          <div className="uno-ticker-badge">
            <div className="uno-grid-dot"></div>
            <span>实时推理</span>
          </div>
          <div className="uno-ticker-marquee">
            <div className="uno-ticker-track">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="uno-ticker-items">
                  <div className="uno-ticker-item"><Cpu size={14}/> ABSOLUTEREALITY:FREE</div>
                  <div className="uno-ticker-item"><Zap size={14}/> AION-1.0-MINI:FREE</div>
                  <div className="uno-ticker-item"><Brain size={14}/> ALBEDOBASE-XL-31:FREE</div>
                  <div className="uno-ticker-item"><Code size={14}/> ALBEDOBASE-XL-SDXL:FREE</div>
                  <div className="uno-ticker-item"><Hexagon size={14}/> ALLAM-2-7B:FREE</div>
                  <div className="uno-ticker-item"><Monitor size={14}/> AMPONYXL:FREE</div>
                  <div className="uno-ticker-item"><Cpu size={14}/> ANYTHING-V5:FREE</div>
                  <div className="uno-ticker-item"><Zap size={14}/> BGE-BASE-EN-V1.5:FREE</div>
                  <div className="uno-ticker-item"><Brain size={14}/> BGE-LARGE-EN-V1.5:FREE</div>
                </div>
              ))}
            </div>
          </div>
          <div className="uno-ticker-tps">
            TPS: {tps}
          </div>
        </div>
      </div>
      
      {/* Steps Section */}
      <section className="uno-steps-section">
        <div className="uno-steps-inner">
          <div className="uno-steps-header">
            <div className="uno-steps-badge">
              <Zap size={12} className="text-purple" />
              <span className="text-purple">开始使用</span>
            </div>
            <h2>简单三步。 <span className="text-muted-foreground">从零到第一个请求。</span></h2>
          </div>
          <div className="uno-steps-grid">
            <div className="uno-step-card card-border-purple">
              <div className="uno-step-card-header">
                <span className="uno-step-number">1</span>
                <Zap size={16} className="text-muted-foreground" />
              </div>
              <div className="uno-step-card-body">
                <h3>注册账号</h3>
                <p>不到一分钟即可创建账号。开始使用无需绑定信用卡。</p>
              </div>
              <div className="uno-step-card-footer">
                <div className="uno-step-fake-btn">使用 Google 登录</div>
                <div className="uno-step-fake-btn">使用邮箱登录</div>
              </div>
            </div>
            <div className="uno-step-card card-border-purple">
              <div className="uno-step-card-header">
                <span className="uno-step-number">2</span>
                <CreditCard size={16} className="text-muted-foreground" />
              </div>
              <div className="uno-step-card-body">
                <h3>充值余额</h3>
                <p>只有在使用付费模型时才需要充值。152 款免费模型无需任何费用。</p>
              </div>
              <div className="uno-step-card-footer">
                <div className="uno-step-fake-input">¥ 50.00</div>
                <div className="uno-step-fake-btn bg-white text-black">使用微信支付</div>
              </div>
            </div>
            <div className="uno-step-card card-border-purple">
              <div className="uno-step-card-header">
                <span className="uno-step-number">3</span>
                <Terminal size={16} className="text-muted-foreground" />
              </div>
              <div className="uno-step-card-body">
                <h3>调用 API</h3>
                <p>使用方式与 OpenAI 官方 API 相同。只需更改 Base URL，一切就绪。</p>
              </div>
              <div className="uno-step-card-footer code-footer">
                <code>https://api.yituo.dev/v1</code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chat Feature Section */}
      <section className="uno-chat-feature-section">
        <div className="uno-chat-feature-inner">
          <div className="uno-mockup-container">
            <div className="uno-mockup-window">
              <div className="uno-mockup-sidebar">
                <div className="uno-mockup-logo">
                  <div className="uno-logo-icon"></div> UNOROUTER
                </div>
                <div className="uno-mockup-newchat"><Plus size={14}/> 新建聊天</div>
                <div className="uno-mockup-history active">
                  <MessageSquare size={14}/> 埃拉拉·沃斯舰长
                </div>
                <div className="uno-mockup-history">
                  <MessageSquare size={14}/> 炼金术士莉拉
                </div>
                <div className="uno-mockup-history">
                  <MessageSquare size={14}/> 咖啡馆的麻糬
                </div>
              </div>
              <div className="uno-mockup-main">
                <div className="uno-mockup-header">
                  <div className="uno-mockup-model">
                    <Bot size={14}/> agnos-2.0-flash:free <span className="mockup-tag">免费</span>
                  </div>
                  <MoreVertical size={14} className="text-muted" />
                </div>
                <div className="uno-mockup-chat-area">
                  <div className="mockup-msg user">
                    报到，新兵。收好装备，十秒后跃迁。
                  </div>
                  <div className="mockup-msg bot">
                    埃拉拉·沃斯舰长，在深空闯荡了十五年。紧跟着我，你就能平安回家。
                  </div>
                </div>
                <div className="uno-mockup-input">
                  输入消息...
                  <Send size={14} className="text-cyan" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="uno-chat-info-container">
            <div className="uno-chat-badge">
              <MessageCircle size={14} /> 内置聊天
            </div>
            <h2 className="uno-chat-title">
              不只是一个 API。<br/>
              <span className="text-cyan">也是一个聊天客户端。</span>
            </h2>
            <p className="uno-chat-desc">
              打开就能聊。免费模型已经接好，无需注册、无需钥匙、无需设置。挑一个角色或导入你自己的，聊天记录留在你的浏览器里。
            </p>
            
            <div className="uno-chat-features-grid">
              <div className="uno-chat-feature-card">
                <div className="uno-cf-icon bg-cyan-light text-cyan"><Zap size={16}/></div>
                <h4>免设置</h4>
                <p>免费模型在后端接好。打开就聊，无需账户。</p>
              </div>
              <div className="uno-chat-feature-card">
                <div className="uno-cf-icon bg-emerald-light text-emerald"><Users size={16}/></div>
                <h4>角色</h4>
                <p>内置人设、预设、提示词模版和 SillyTavern 卡片导入。</p>
              </div>
              <div className="uno-chat-feature-card">
                <div className="uno-cf-icon bg-blue-light text-blue"><Lock size={16}/></div>
                <h4>私密与 BYOK</h4>
                <p>对话存在你的浏览器里，绝不在我们的服务器上。也可接入你自己的 OpenAI 兼容端点和密钥，直接从浏览器发起。</p>
              </div>
              <div className="uno-chat-feature-card">
                <div className="uno-cf-icon bg-rose-light text-rose"><Smile size={16}/></div>
                <h4>角色聊天</h4>
                <p>世界书、群聊、滑动重生成，还有一个真正的角色聊天引擎，而不是玩具盒。</p>
              </div>
            </div>

            <div className="uno-chat-actions">
              <Link to="/chat" className="btn btn-cyan">
                <MessageCircle size={16} /> 打开聊天
              </Link>
              <Link to="/docs" className="btn btn-outline">
                接入你的客户端
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* API Feature Section */}
      <section className="uno-api-feature-section">
        <div className="uno-api-feature-inner">
          <div className="uno-api-info-container">
            <h2 className="uno-api-title">
              秒级接入。<br/>
              <span className="text-muted-foreground">无限扩展。</span>
            </h2>
            <p className="uno-api-desc">
              完全兼容 OpenAI 的端点。从任何提供方切换都无需改动代码。一个 API 密钥，所有模型。
            </p>
            <div className="uno-api-checklist">
              <div className="uno-api-checkitem">
                <div className="uno-api-checkbox"><Check size={12}/></div> 兼容 OPENAI 的端点
              </div>
              <div className="uno-api-checkitem">
                <div className="uno-api-checkbox"><Check size={12}/></div> 自动提供方容灾
              </div>
              <div className="uno-api-checkitem">
                <div className="uno-api-checkbox"><Check size={12}/></div> 多协议支持
              </div>
              <div className="uno-api-checkitem">
                <div className="uno-api-checkbox"><Check size={12}/></div> 无需代码，在站内聊天
              </div>
            </div>
            <div className="uno-api-actions">
              <Link to="/docs" className="uno-link-underline">
                阅读完整 API 文档 <ArrowRight size={14} />
              </Link>
              <Link to="/chat" className="uno-link-cyan">
                <MessageCircle size={14} /> 打开聊天
              </Link>
            </div>
          </div>
          
          <div className="uno-api-code-container">
            <div className="uno-code-window">
              <div className="uno-code-header">
                <div className="uno-code-dots">
                  <span></span><span></span><span></span>
                </div>
                <div className="uno-code-lang">BASH</div>
              </div>
              <div className="uno-code-body">
                <div className="uno-code-copy"><CopyButton text={`curl -X POST https://api.yituo.dev/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
  "model": "claude-opus-4.6:free",
  "messages": [
    {"role": "user", "content": "Hello!"}
  ],
  "stream": true
}'`} size={14}/></div>
                <pre><code>
<span className="token-cmd">curl</span> -X POST https://api.yituo.dev/v1/chat/completions \<br/>
  -H <span className="token-str">"Content-Type: application/json"</span> \<br/>
  -H <span className="token-str">"Authorization: Bearer YOUR_API_KEY"</span> \<br/>
  -d <span className="token-punc">{"'{'"}</span><br/>
  <span className="token-key">"model"</span>: <span className="token-str">"claude-opus-4.6:free"</span>,<br/>
  <span className="token-key">"messages"</span>: [<br/>
    <span className="token-punc">{"{`{\"`"}</span><span className="token-key">role</span><span className="token-punc">{"`\": \""}</span><span className="token-str">user</span><span className="token-punc">{"`\", \""}</span><span className="token-key">content</span><span className="token-punc">{"`\": \""}</span><span className="token-str">Hello!</span><span className="token-punc">{"`\"}`"}</span><br/>
  ],<br/>
  <span className="token-key">"stream"</span>: <span className="token-bool">true</span><br/>
<span className="token-punc">{"'}'"}</span>
                </code></pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="uno-cta-section">
        <h2 className="uno-cta-title">
          准备好<span className="text-purple">连接</span>？
        </h2>
        <p className="uno-cta-desc">
          每一个 AI 模型，一把密钥。构建、聊天、编程或讲故事，由你决定。
        </p>
        <div className="uno-cta-actions">
          <Link to="/register" className="btn btn-primary cta-btn">
            开始使用
          </Link>
          <Link to="/chat" className="btn btn-outline cta-btn">
            <MessageCircle size={14} /> 打开聊天
          </Link>
          <Link to="/integrations" className="btn btn-outline cta-btn">
            查看集成 <ArrowRight size={14} />
          </Link>
          <a href="https://discord.com" target="_blank" rel="noreferrer" className="btn btn-outline cta-btn">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/>
            </svg>
            DISCORD
          </a>
        </div>
      </section>
    </div>
  );
};

const Dashboard = () => {
  const [keys, setKeys] = useState([]);
  const [profile, setProfile] = useState({ email: '', balance: 0, created_at: '' });
  const [generating, setGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('tab') || 'overview';
  }); // 'overview', 'keys', 'logs', 'billing', 'affiliate', 'settings'

  // Logs state
  const [logs, setLogs] = useState([]);
  const [logType, setLogType] = useState('general'); // 'all', 'general', 'image', 'task'
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateRange, setDateRange] = useState([
    {
      startDate: startOfDay(new Date()),
      endDate: endOfDay(new Date()),
      key: 'selection'
    }
  ]);

  // Playground state
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loadingMsg, setLoadingMsg] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchKeys();
    fetchProfile();
  }, []);

  useEffect(() => {
    if (activeTab === 'logs') {
      fetchLogs();
    }
  }, [activeTab, logType]);

  const fetchLogs = async () => {
    try {
      const start = dateRange[0].startDate.toISOString();
      const end = dateRange[0].endDate.toISOString();
      const res = await fetch(`http://localhost:3001/api/logs?startDate=${start}&endDate=${end}&type=${logType}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) {
        const data = await res.json();
        setLogs(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchKeys = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/keys', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) {
        const data = await res.json();
        setKeys(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchProfile = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/user/profile', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) {
        const data = await res.json();
        setProfile(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const togglePro = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/user/toggle-pro', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) {
        const data = await res.json();
        setProfile(prev => ({ ...prev, subscription_tier: data.tier }));
        window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: `已切换为 ${data.tier.toUpperCase()} 订阅` } }));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentTier, setPaymentTier] = useState('');
  const [paymentAmount, setPaymentAmount] = useState(0);

  const handleOpenPayment = (tier) => {
    setPaymentTier(tier);
    setPaymentAmount(tier === 'vip' ? 100 : 50);
    setIsPaymentModalOpen(true);
  };

  // Top-up Section States
  const [topupMethod, setTopupMethod] = useState('card'); // 'card', 'qr', 'crypto'
  const [selectedTopupAmount, setSelectedTopupAmount] = useState(50);
  const [customTopupAmount, setCustomTopupAmount] = useState('');
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [isCryptoModalOpen, setIsCryptoModalOpen] = useState(false);

  const getEffectiveTopupAmount = () => {
    if (customTopupAmount && !isNaN(parseFloat(customTopupAmount)) && parseFloat(customTopupAmount) > 0) {
      return parseFloat(customTopupAmount);
    }
    return selectedTopupAmount;
  };

  const handleExecuteTopup = () => {
    const finalAmount = getEffectiveTopupAmount();
    if (finalAmount <= 0) {
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: '请输入有效的充值金额' } }));
      return;
    }

    if (topupMethod === 'card') {
      setIsCardModalOpen(true);
    } else if (topupMethod === 'crypto') {
      setIsCryptoModalOpen(true);
    } else {
      setPaymentTier('topup');
      setPaymentAmount(finalAmount);
      setIsPaymentModalOpen(true);
    }
  };

  const handleTopupCompleted = (addedAmount) => {
    fetchProfile();
    window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: `充值成功！账户增加 $${typeof addedAmount === 'number' ? addedAmount.toFixed(2) : addedAmount}` } }));
  };

  const handlePaymentSuccess = (newTier) => {
    if (newTier === 'topup') {
      handleTopupCompleted(paymentAmount);
    } else {
      setProfile(prev => ({ ...prev, subscription_tier: newTier }));
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: `已成功升级为 ${newTier.toUpperCase()}` } }));
    }
  };

  const generateKey = async () => {
    setGenerating(true);
    try {
      const res = await fetch('http://localhost:3001/api/keys/generate', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) {
        fetchKeys();
      }
    } catch (e) {
      console.error(e);
    }
    setGenerating(false);
  };

  const deleteKey = async (key) => {
    if (!window.confirm("确定要删除这个密钥吗？删除后将立即失效，不可恢复。")) return;
    try {
      const res = await fetch(`http://localhost:3001/api/keys/${key}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) {
        fetchKeys();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleTopup = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/user/topup', {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ amount: 10.00 })
      });
      if (res.ok) {
        fetchProfile();
        alert("模拟充值成功！余额已增加 $10.00");
      }
    } catch (e) {
      console.error(e);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || keys.length === 0) {
      if (keys.length === 0) alert("请先在'API 密钥'中生成一个 Key");
      return;
    }
    
    const userMsg = { role: 'user', content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoadingMsg(true);

    try {
      const res = await fetch('http://localhost:3001/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${keys[0].api_key}` // Use the first key for playground
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: newMessages
        })
      });
      const data = await res.json();
      if (res.ok) {
        setMessages([...newMessages, data.choices[0].message]);
      } else {
        setMessages([...newMessages, { role: 'assistant', content: `Error: ${data.error || 'Request failed'}` }]);
      }
    } catch (err) {
      setMessages([...newMessages, { role: 'assistant', content: 'Network error communicating with API.' }]);
    }
    setLoadingMsg(false);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  const formatDate = () => {
    const d = new Date();
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  };
  const currentDateStr = formatDate();

  return (
    <div className="dashboard-layout" style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-color)' }}>
      {/* Sidebar matching the screenshot */}
      <div className="unorouter-sidebar" style={{ width: '240px', borderRight: '1px solid var(--card-border)', padding: '24px 0', display: 'flex', flexDirection: 'column' }}>
        
        <div style={{ padding: '0 24px', marginBottom: '8px', fontSize: '11px', fontWeight: 'bold', color: 'var(--text-secondary)', letterSpacing: '1px' }}>菜单</div>
        <button className={`unorouter-sidebar-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
          <LayoutDashboard size={18} strokeWidth={2.5}/> 控制台
        </button>
        <button className={`unorouter-sidebar-item ${activeTab === 'keys' ? 'active' : ''}`} onClick={() => setActiveTab('keys')}>
          <Key size={18} strokeWidth={2.5}/> API 密钥
        </button>
        <button className={`unorouter-sidebar-item ${activeTab === 'logs' ? 'active' : ''}`} onClick={() => setActiveTab('logs')}>
          <FileText size={18} strokeWidth={2.5}/> 使用日志
        </button>
        <button className={`unorouter-sidebar-item ${activeTab === 'billing' ? 'active' : ''}`} onClick={() => setActiveTab('billing')}>
          <CreditCard size={18} strokeWidth={2.5}/> 账单
        </button>
        <button className={`unorouter-sidebar-item ${activeTab === 'affiliate' ? 'active' : ''}`} onClick={() => setActiveTab('affiliate')}>
          <Link2 size={18} strokeWidth={2.5}/> 推广联盟
        </button>
        <button className={`unorouter-sidebar-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
          <Settings size={18} strokeWidth={2.5}/> 设置
        </button>
        
        <div style={{ padding: '0 24px', marginTop: '24px', marginBottom: '8px', fontSize: '11px', fontWeight: 'bold', color: 'var(--text-secondary)', letterSpacing: '1px' }}>导航</div>
        <Link to="/models" className="unorouter-sidebar-item"><Cpu size={18} strokeWidth={2.5}/> 模型</Link>
        <Link to="/rankings" className="unorouter-sidebar-item"><Activity size={18} strokeWidth={2.5}/> 排行榜</Link>
        <Link to="/detector" className="unorouter-sidebar-item"><Hexagon size={18} strokeWidth={2.5}/> 检测器</Link>
        <Link to="/pricing" className="unorouter-sidebar-item"><DollarSign size={18} strokeWidth={2.5}/> 价格</Link>
        <Link to="/chat" className="unorouter-sidebar-item"><MessageCircle size={18} strokeWidth={2.5}/> 对话</Link>
        <Link to="/docs" className="unorouter-sidebar-item"><FileText size={18} strokeWidth={2.5}/> 文档</Link>
      </div>

      <div className="dashboard-main" style={{ flex: 1, padding: '32px 48px', overflowY: 'auto' }}>
        {activeTab === 'overview' && (
          <div className="overview-container">
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }}></div>
                  控制台
                </div>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-color)', margin: 0 }}>
                  下午好, {profile.email ? profile.email.split('@')[0] : '用户'}
                </h1>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <Activity size={14}/> {currentDateStr}
              </div>
            </div>

            {/* Top 4 Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
              
              {/* Account Data */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>账户数据</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--card-border)', paddingBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ background: 'rgba(34,197,94,0.1)', padding: '8px', borderRadius: '8px', color: '#22c55e' }}><CreditCard size={18}/></div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>当前余额</div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>${(profile.balance && Math.abs(profile.balance) >= 0.001) ? profile.balance.toFixed(2) : '0.00'}</div>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ background: 'rgba(139,92,246,0.1)', padding: '8px', borderRadius: '8px', color: '#8b5cf6' }}><TrendingDown size={18}/></div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>消耗</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>${(profile.total_spent && Math.abs(profile.total_spent) >= 0.001) ? profile.total_spent.toFixed(2) : '0.00'}</div>
                  </div>
                </div>
              </div>

              {/* Usage Stats */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>使用统计</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--card-border)', paddingBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ background: 'rgba(59,130,246,0.1)', padding: '8px', borderRadius: '8px', color: '#3b82f6' }}><Send size={18}/></div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>请求数量</div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>0</div>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ background: 'rgba(245,158,11,0.1)', padding: '8px', borderRadius: '8px', color: '#f59e0b' }}><Hash size={18}/></div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>统计次数</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>0</div>
                  </div>
                </div>
              </div>

              {/* Resource Consumption */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>资源消耗</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--card-border)', paddingBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ color: '#ef4444', padding: '8px', borderRadius: '8px' }}><DollarSign size={18}/></div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>预计额度</div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>$0.00</div>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ color: '#3b82f6', padding: '8px', borderRadius: '8px' }}><Package size={18}/></div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>预计 TOKEN</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>0</div>
                  </div>
                </div>
              </div>

              {/* Performance Metrics */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>性能指标</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--card-border)', paddingBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ color: '#22c55e', padding: '8px', borderRadius: '8px' }}><Gauge size={18}/></div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>平均 RPM</div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>0.0</div>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ color: '#f59e0b', padding: '8px', borderRadius: '8px' }}><Activity size={18}/></div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>平均 TPM</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>0.0</div>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom 2 Cards Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
              
              {/* Left Chart Card */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px', minHeight: '350px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', fontSize: '0.9rem' }}>
                    <Activity size={16}/> 模型数据分析
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)', border: '1px solid var(--card-border)', padding: '6px 12px', borderRadius: '8px' }}>
                      <Calendar size={14}/> <span>{currentDateStr} - {currentDateStr}</span>
                    </div>
                    <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                      <RefreshCw size={16}/>
                    </button>
                  </div>
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: 'var(--text-secondary)' }}>
                  <div style={{ marginBottom: '16px', opacity: 0.3 }}><Activity size={48} strokeWidth={1} /></div>
                  <div style={{ fontSize: '0.85rem' }}>暂无数据</div>
                </div>
              </div>

              {/* Right API Info Card */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px', minHeight: '350px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '24px' }}>
                  <Code2 size={16}/> API 信息
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: 'var(--text-secondary)' }}>
                  <div style={{ marginBottom: '16px', opacity: 0.3 }}><Code2 size={48} strokeWidth={1} /></div>
                  <div style={{ fontSize: '0.85rem' }}>暂无 API 信息</div>
                </div>
              </div>

            </div>
          </div>
        )}

        {activeTab === 'keys' && (
          <div className="overview-container">
            {/* Header */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }}></div>
                API 密钥
              </div>
              <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-color)', margin: '0 0 8px 0' }}>
                API 密钥
              </h1>
              <p style={{ color: 'var(--text-secondary)', margin: 0 }}>创建和管理用于访问 AI 模型的 API 密钥。</p>
            </div>

            {/* Card 1: Endpoints */}
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', overflow: 'hidden', marginBottom: '24px' }}>
              <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--card-border)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <Link2 size={14}/> API 端点
              </div>
              <div style={{ padding: '24px' }}>
                <div style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', padding: '12px 16px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'monospace', marginBottom: '12px' }}>
                  <span>https://api.unorouter.com/v1/chat/completions</span>
                  <CopyButton text="https://api.unorouter.com/v1/chat/completions" size={16} style={{ color: 'var(--text-secondary)' }} />
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0 0 24px 0' }}>兼容 OpenAI 的端点。配置 API 客户端时请将此 URL 作为基础地址。</p>

                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>快速开始 (cURL)</div>
                <div style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', padding: '16px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.85rem', color: '#e879f9', whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>
{`curl https://api.unorouter.com/v1/chat/completions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "claude-fable-5",
    "messages": [{"role": "user", "content": "Hello!"}],
    "stream": true
  }'`}
                </div>
              </div>
            </div>

            {/* Card 2: Keys Table */}
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', overflow: 'hidden' }}>
              <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--card-border)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Search size={16} color="var(--text-secondary)"/>
                <input type="text" placeholder="搜索密钥..." style={{ border: 'none', background: 'transparent', outline: 'none', color: 'var(--text-color)', width: '100%', fontSize: '0.9rem' }} />
              </div>
              
              {/* Table header */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 2fr 1fr 1.5fr 1.5fr', padding: '12px 24px', borderBottom: '1px solid var(--card-border)', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
                <div>名称</div>
                <div>状态</div>
                <div>额度</div>
                <div>分组</div>
                <div>密钥</div>
                <div>模型</div>
                <div>创建时间</div>
                <div>过期时间</div>
              </div>

              {keys.length === 0 ? (
                <div style={{ padding: '60px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                  <Key size={32} style={{ marginBottom: '16px', opacity: 0.5 }} strokeWidth={1.5} />
                  <div style={{ fontSize: '0.9rem', marginBottom: '16px' }}>还没有 API 密钥。创建一个即可开始。</div>
                  <button className="btn btn-primary" onClick={generateKey} disabled={generating} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: '#111827', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '6px' }}>
                    <Plus size={16} /> 创建密钥
                  </button>
                </div>
              ) : (
                <div>
                  {keys.map((k, i) => (
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 2fr 1fr 1.5fr 1.5fr', padding: '16px 24px', borderBottom: '1px solid var(--card-border)', fontSize: '0.85rem', alignItems: 'center' }}>
                      <div style={{ fontWeight: '500' }}>default</div>
                      <div style={{ color: '#22c55e', fontSize: '0.8rem' }}>活跃</div>
                      <div>不限</div>
                      <div>默认</div>
                      <div style={{ fontFamily: 'monospace', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {k.api_key.substring(0, 8)}...{k.api_key.substring(k.api_key.length - 4)}
                        <CopyButton text={k.api_key} size={12} />
                      </div>
                      <div>所有</div>
                      <div style={{ color: 'var(--text-secondary)' }}>{new Date(k.created_at).toLocaleDateString()}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>永不过期</span>
                        <button onClick={() => deleteKey(k.api_key)} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px' }} title="删除密钥">
                          <Trash2 size={14}/>
                        </button>
                      </div>
                    </div>
                  ))}
                  <div style={{ padding: '16px 24px' }}>
                    <button className="btn btn-primary" onClick={generateKey} disabled={generating} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: '#111827', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '6px' }}>
                      <Plus size={16} /> 创建密钥
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="overview-container">
            {/* Header */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }}></div>
                账单
              </div>
              <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-color)', margin: '0 0 8px 0' }}>
                账单
              </h1>
            </div>

            {/* Account Stats */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              <Activity size={14}/> 账户统计
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', marginBottom: '32px' }}>
              <div style={{ padding: '24px', display: 'flex', alignItems: 'flex-start', gap: '16px', borderRight: '1px solid var(--card-border)' }}>
                <div style={{ color: '#22c55e' }}><CreditCard size={24}/></div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>当前余额</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>${(profile.balance && Math.abs(profile.balance) >= 0.001) ? profile.balance.toFixed(2) : '0.00'}</div>
                </div>
              </div>
              <div style={{ padding: '24px', display: 'flex', alignItems: 'flex-start', gap: '16px', borderRight: '1px solid var(--card-border)' }}>
                <div style={{ color: '#8b5cf6' }}><TrendingDown size={24}/></div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>消耗</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>${(profile.total_spent && Math.abs(profile.total_spent) >= 0.001) ? profile.total_spent.toFixed(2) : '0.00'}</div>
                </div>
              </div>
              <div style={{ padding: '24px', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ color: '#3b82f6' }}><Send size={24}/></div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>请求数</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>0</div>
                </div>
              </div>
            </div>

            {/* My Subscriptions */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <h3 style={{ margin: 0, fontSize: '1.25rem' }}>我的订阅</h3>
                <span style={{ background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>暂无</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <select style={{ border: '1px solid var(--card-border)', padding: '8px 12px', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--text-color)', background: 'transparent', outline: 'none' }}>
                  <option>优先订阅</option>
                </select>
                <button style={{ display: 'flex', alignItems: 'center', gap: '6px', border: '1px solid var(--card-border)', padding: '8px 16px', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--text-color)', background: 'transparent', cursor: 'pointer' }}>
                  <ExternalLink size={14}/> 管理账单
                </button>
                <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                  <RefreshCw size={16}/>
                </button>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
              {/* Subs Card 1 */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', padding: '24px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{ fontWeight: 'bold' }}>20$ <span style={{ color: 'var(--text-secondary)', fontWeight: 'normal', fontSize: '0.85rem' }}>1 Month</span></div>
                  <span style={{ background: 'var(--bg-color)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Zap size={10}/> 推荐
                  </span>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '24px', display: 'flex', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginTop: '6px' }}>$</span>20
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-secondary)' }}></div>有效期: 1个月</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-secondary)' }}></div>额度重置: 每周</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-secondary)' }}></div>总额度: $10.00 / 周</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-secondary)' }}></div>预计总额度: ~$40.00</div>
                </div>
                <button style={{ background: 'var(--text-color)', color: 'var(--bg-color)', border: 'none', padding: '12px', fontWeight: 'bold', cursor: 'pointer', width: '100%', transition: 'opacity 0.2s', borderRadius: '4px' }}>
                  立即订阅
                </button>
              </div>

              {/* Subs Card 2 - PRO */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', padding: '24px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{ fontWeight: 'bold' }}>PRO 计划 <span style={{ color: 'var(--text-secondary)', fontWeight: 'normal', fontSize: '0.85rem' }}>1 Month</span></div>
                  <span style={{ background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' }}>推荐</span>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '24px', display: 'flex', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginTop: '6px' }}>$</span>50
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-secondary)' }}></div>有效期: 1个月</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-secondary)' }}></div>额度重置: 每周</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-secondary)' }}></div>总额度: $25.00 / 周</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-secondary)' }}></div>预计总额度: ~$100.00</div>
                </div>
                <button onClick={() => handleOpenPayment('pro')} style={{ background: 'transparent', color: 'var(--text-color)', border: '1px solid var(--card-border)', padding: '12px', fontWeight: 'bold', cursor: 'pointer', width: '100%', transition: 'background 0.2s', borderRadius: '4px' }}>
                  立即订阅
                </button>
              </div>

              {/* Subs Card 3 - VIP */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid #f59e0b', padding: '24px', display: 'flex', flexDirection: 'column', boxShadow: '0 0 10px rgba(245, 158, 11, 0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{ fontWeight: 'bold', color: '#f59e0b' }}>VIP 计划 <span style={{ color: 'var(--text-secondary)', fontWeight: 'normal', fontSize: '0.85rem' }}>1 Month</span></div>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '24px', display: 'flex', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginTop: '6px' }}>$</span>100
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-secondary)' }}></div>有效期: 1个月</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-secondary)' }}></div>额度重置: 每周</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-secondary)' }}></div>总额度: $50.00 / 周</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-secondary)' }}></div>预计总额度: ~$200.00</div>
                </div>
                <button onClick={() => handleOpenPayment('vip')} style={{ background: '#f59e0b', color: 'white', border: 'none', padding: '12px', fontWeight: 'bold', cursor: 'pointer', width: '100%', transition: 'opacity 0.2s', borderRadius: '4px' }}>
                  立即订阅
                </button>
              </div>
            </div>

            {/* Top-up */}
            <div style={{ border: '1px solid var(--card-border)', borderRadius: '16px', padding: '28px', background: 'var(--card-bg)', marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CreditCard size={20} className="text-purple" /> 额度充值
                  </h3>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>选择充值面额及支付方式，充值金额将即时计入账户余额</div>
                </div>
              </div>

              {/* Payment Methods Tabs */}
              <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: '10px' }}>选择支付方式</div>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
                <div 
                  onClick={() => setTopupMethod('card')} 
                  style={{ 
                    padding: '10px 18px', 
                    border: topupMethod === 'card' ? '2px solid #a855f7' : '1px solid var(--card-border)', 
                    borderRadius: '8px', 
                    background: topupMethod === 'card' ? 'rgba(168,85,247,0.12)' : 'var(--bg-color)', 
                    fontSize: '0.9rem', 
                    cursor: 'pointer', 
                    color: topupMethod === 'card' ? '#a855f7' : 'var(--text-color)',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <CreditCard size={16}/> 信用卡 / 借记卡 (Visa/Mastercard)
                </div>
                <div 
                  onClick={() => setTopupMethod('qr')} 
                  style={{ 
                    padding: '10px 18px', 
                    border: topupMethod === 'qr' ? '2px solid #1677ff' : '1px solid var(--card-border)', 
                    borderRadius: '8px', 
                    background: topupMethod === 'qr' ? 'rgba(22,119,255,0.12)' : 'var(--bg-color)', 
                    fontSize: '0.9rem', 
                    cursor: 'pointer', 
                    color: topupMethod === 'qr' ? '#1677ff' : 'var(--text-color)',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <span>📱</span> 微信 / 支付宝 扫码
                </div>
                <div 
                  onClick={() => setTopupMethod('crypto')} 
                  style={{ 
                    padding: '10px 18px', 
                    border: topupMethod === 'crypto' ? '2px solid #f59e0b' : '1px solid var(--card-border)', 
                    borderRadius: '8px', 
                    background: topupMethod === 'crypto' ? 'rgba(245,158,11,0.12)' : 'var(--bg-color)', 
                    fontSize: '0.9rem', 
                    cursor: 'pointer', 
                    color: topupMethod === 'crypto' ? '#f59e0b' : 'var(--text-color)',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <span>🪙</span> 加密货币 USDT (Web3)
                </div>
              </div>

              {/* Amount Selection Grid */}
              <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: '10px' }}>选择充值面额</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '20px' }}>
                {[
                  { amount: 5, bonus: null },
                  { amount: 10, bonus: null },
                  { amount: 20, bonus: null },
                  { amount: 50, bonus: '赠 5%' },
                  { amount: 100, bonus: '赠 10%' },
                  { amount: 200, bonus: '赠 15%' },
                  { amount: 500, bonus: '赠 20%' }
                ].map(item => {
                  const isSelected = selectedTopupAmount === item.amount && !customTopupAmount;
                  return (
                    <div 
                      key={item.amount} 
                      onClick={() => { setSelectedTopupAmount(item.amount); setCustomTopupAmount(''); }} 
                      style={{ 
                        border: isSelected ? '2px solid #a855f7' : '1px solid var(--card-border)', 
                        padding: '20px', 
                        borderRadius: '10px',
                        textAlign: 'center', 
                        cursor: 'pointer', 
                        background: isSelected ? 'rgba(168,85,247,0.1)' : 'var(--bg-color)', 
                        transition: 'all 0.2s',
                        position: 'relative'
                      }}
                    >
                      {item.bonus && (
                        <span style={{ position: 'absolute', top: '-10px', right: '10px', background: '#a855f7', color: 'white', fontSize: '0.7rem', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>
                          {item.bonus}
                        </span>
                      )}
                      <div style={{ fontSize: '1.6rem', fontWeight: 'bold', marginBottom: '4px', color: isSelected ? '#a855f7' : 'var(--text-color)' }}>${item.amount}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>实付金额 ${item.amount}.00</div>
                    </div>
                  );
                })}

                {/* Custom Amount Box */}
                <div style={{ border: customTopupAmount ? '2px solid #a855f7' : '1px solid var(--card-border)', padding: '16px', borderRadius: '10px', background: 'var(--bg-color)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>自定义金额 ($)</div>
                  <input 
                    type="number" 
                    placeholder="输入金额..." 
                    value={customTopupAmount} 
                    onChange={(e) => setCustomTopupAmount(e.target.value)}
                    style={{
                      width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid var(--card-border)',
                      background: 'var(--card-bg)', color: 'var(--text-color)', fontSize: '0.9rem', outline: 'none'
                    }}
                  />
                </div>
              </div>

              {/* Submit Topup Button */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-color)', padding: '16px 20px', borderRadius: '10px', border: '1px solid var(--card-border)' }}>
                <div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>应付总额: </span>
                  <span style={{ fontSize: '1.4rem', fontWeight: '900', color: '#a855f7' }}>${getEffectiveTopupAmount()}.00 USD</span>
                </div>
                <button 
                  onClick={handleExecuteTopup} 
                  style={{
                    background: 'linear-gradient(135deg, #a855f7, #6366f1)',
                    color: 'white',
                    border: 'none',
                    padding: '12px 28px',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(168,85,247,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Zap size={16}/> 确认充值
                </button>
              </div>
            </div>

            {/* Card & Crypto Payment Modals */}
            <CardPaymentModal 
              isOpen={isCardModalOpen} 
              onClose={() => setIsCardModalOpen(false)} 
              amount={getEffectiveTopupAmount()} 
              onSuccess={handleTopupCompleted} 
            />
            <CryptoPaymentModal 
              isOpen={isCryptoModalOpen} 
              onClose={() => setIsCryptoModalOpen(false)} 
              amount={getEffectiveTopupAmount()} 
              onSuccess={handleTopupCompleted} 
            />

            {/* Footer */}
            <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '24px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <Mail size={14}/> 需要帮助吗？
              </div>
              对账单或账户有疑问？请发送邮件至 support@unorouter.com，我们将在一个工作日内回复您。
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="overview-container">
            {/* Header */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }}></div>
                设置
              </div>
              <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-color)', margin: '0 0 8px 0' }}>
                设置
              </h1>
            </div>

            {/* Account Info */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              <Settings size={14}/> 账户信息
            </div>
            <div style={{ border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', background: 'var(--card-bg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '64px', height: '64px', background: '#00cba9', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold' }}>
                  {profile.email ? profile.email[0].toUpperCase() : 'Z'}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{profile.email ? profile.email.split('@')[0] : 'zhubuliu'}</div>
                    <div style={{ fontSize: '0.75rem', background: 'var(--bg-color)', border: '1px solid var(--card-border)', padding: '2px 6px', borderRadius: '4px' }}>用户</div>
                    {profile.subscription_tier === 'pro' && (
                      <div style={{ fontSize: '0.75rem', background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', border: '1px solid rgba(168, 85, 247, 0.2)', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>PRO</div>
                    )}
                    {profile.subscription_tier === 'vip' && (
                      <div style={{ fontSize: '0.75rem', background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', border: '1px solid rgba(245, 158, 11, 0.2)', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>VIP</div>
                    )}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>用户 ID: {profile.id || '9113'}</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>${(profile.balance && Math.abs(profile.balance) >= 0.001) ? profile.balance.toFixed(2) : '0.00'}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '32px', textAlign: 'center', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>订阅状态</div>
                  <div style={{ fontWeight: 'bold', color: profile.subscription_tier === 'vip' ? '#f59e0b' : profile.subscription_tier === 'pro' ? '#10b981' : 'var(--text-color)' }}>
                    {profile.subscription_tier === 'vip' ? 'VIP (已激活)' : profile.subscription_tier === 'pro' ? 'PRO (已激活)' : '免费版'}
                  </div>
                </div>
                <div>
                  <button onClick={togglePro} style={{ background: profile.subscription_tier === 'pro' ? 'transparent' : 'var(--text-color)', color: profile.subscription_tier === 'pro' ? 'var(--text-color)' : 'var(--bg-color)', border: '1px solid var(--card-border)', padding: '8px 16px', fontWeight: 'bold', cursor: 'pointer', borderRadius: '6px' }}>
                    {profile.subscription_tier === 'pro' ? '取消 PRO 测试' : '一键升级 PRO (测试)'}
                  </button>
                </div>
              </div>
            </div>

            {/* Account Management */}
            <div style={{ border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px', marginBottom: '32px', background: 'var(--card-bg)' }}>
              <h3 style={{ margin: '0 0 24px 0', fontSize: '1.1rem' }}>账户管理</h3>
              
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '16px' }}>
                  <Mail size={16}/> 邮箱绑定
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>未绑定</div>
                  <button style={{ border: '1px solid var(--card-border)', background: 'transparent', color: 'var(--text-color)', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}>绑定邮箱</button>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '24px' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '16px' }}>OAuth 绑定</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ border: '1px solid var(--card-border)', padding: '16px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                      <div>
                        <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>GitHub</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>40931340 <CopyButton text="40931340" size={10} /></div>
                      </div>
                    </div>
                    <button style={{ border: '1px solid var(--card-border)', background: 'transparent', color: 'var(--text-color)', padding: '4px 12px', borderRadius: '4px', fontSize: '0.85rem', cursor: 'pointer' }}>解绑</button>
                  </div>
                  <div style={{ border: '1px solid var(--card-border)', padding: '16px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <svg width="20" height="20" viewBox="0 0 127.14 96.36"><path fill="currentColor" d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.31,60,73.31,53s5-12.74,11.43-12.74S96.2,46,96.12,53,91.08,65.69,84.69,65.69Z"/></svg>
                      <div>
                        <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Discord</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>未绑定</div>
                      </div>
                    </div>
                    <button style={{ border: '1px solid var(--card-border)', background: 'transparent', color: 'var(--text-color)', padding: '4px 12px', borderRadius: '4px', fontSize: '0.85rem', cursor: 'pointer' }}>绑定</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Settings */}
            <div style={{ border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px', marginBottom: '32px', background: 'var(--card-bg)' }}>
              <h3 style={{ margin: '0 0 24px 0', fontSize: '1.1rem' }}>安全设置</h3>

              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>
                  <Key size={16}/> 系统访问令牌
                </div>
                <p style={{ margin: '0 0 16px 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>使用此令牌来验证访问 API。</p>
                <button style={{ border: '1px solid var(--card-border)', background: 'transparent', color: 'var(--text-color)', padding: '8px 16px', borderRadius: '6px', fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Key size={14}/> 生成令牌
                </button>
              </div>

              <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '24px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>
                  <Link2 size={16}/> API 基础 URL
                </div>
                <p style={{ margin: '0 0 16px 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>请将您的 API 客户端指向此 URL，而不是控制台域名。控制台运行在独立的域名上。</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                  <div style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', padding: '12px 16px', borderRadius: '6px', flex: 1, fontFamily: 'monospace', fontSize: '0.9rem' }}>
                    https://api.unorouter.com
                  </div>
                  <div style={{ border: '1px solid var(--card-border)', background: 'transparent', color: 'var(--text-color)', padding: '12px 16px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CopyButton text="https://api.unorouter.com" size={16}/> 复制
                  </div>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                  <ExternalLink size={14}/> 查看 API 参考文档
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 'bold' }}>
                  <Lock size={16}/> 密码
                </div>
                <button style={{ border: '1px solid var(--card-border)', background: 'transparent', color: 'var(--text-color)', padding: '6px 12px', borderRadius: '4px', fontSize: '0.85rem', cursor: 'pointer' }}>设置密码</button>
              </div>

              <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>
                    <Fingerprint size={16}/> 通行密钥登录 <span style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'normal', color: 'var(--text-secondary)' }}>未注册</span>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>使用生物识别或安全密钥进行免密码登录。</div>
                </div>
                <button style={{ border: '1px solid var(--card-border)', background: 'transparent', color: 'var(--text-color)', padding: '6px 12px', borderRadius: '4px', fontSize: '0.85rem', cursor: 'pointer' }}>注册通行密钥</button>
              </div>

              <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>
                    <ShieldCheck size={16}/> 双因素认证 <span style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'normal', color: 'var(--text-secondary)' }}>未启用</span>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>通过 TOTP 身份验证器应用增加一重额外的安全防护。</div>
                </div>
                <button style={{ border: '1px solid var(--card-border)', background: 'transparent', color: 'var(--text-color)', padding: '6px 12px', borderRadius: '4px', fontSize: '0.85rem', cursor: 'pointer' }}>启用双因素认证</button>
              </div>

              <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px', color: '#ef4444' }}>
                    <Trash2 size={16}/> 删除账户
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>永久删除您的账户及所有相关数据。此操作无法撤销。</div>
                </div>
                <button style={{ border: 'none', background: 'rgba(239,68,68,0.1)', color: '#ef4444', padding: '6px 12px', borderRadius: '4px', fontSize: '0.85rem', cursor: 'pointer' }}>删除账户</button>
              </div>
            </div>

            {/* Notification Settings */}
            <div style={{ border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px', background: 'var(--card-bg)' }}>
              <h3 style={{ margin: '0 0 24px 0', fontSize: '1.1rem' }}>通知设置</h3>
              
              <div style={{ marginBottom: '24px' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>通知方式</div>
                <select style={{ border: '1px solid var(--card-border)', padding: '10px 12px', borderRadius: '6px', fontSize: '0.9rem', color: 'var(--text-color)', background: 'transparent', outline: 'none', width: '200px' }}>
                  <option>邮箱</option>
                </select>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>额度告警阈值</div>
                <input type="text" value="$1" readOnly style={{ border: '1px solid var(--card-border)', padding: '10px 12px', borderRadius: '6px', fontSize: '0.9rem', color: 'var(--text-color)', background: 'var(--bg-color)', outline: 'none', width: '200px', marginBottom: '8px' }} />
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>当您的余额低于此金额时接收通知。</div>
              </div>

              <div style={{ marginBottom: '32px' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>通知邮箱</div>
                <input type="text" placeholder="请输入通知邮箱" style={{ border: '1px solid var(--card-border)', padding: '10px 12px', borderRadius: '6px', fontSize: '0.9rem', color: 'var(--text-color)', background: 'transparent', outline: 'none', width: '300px', maxWidth: '100%' }} />
              </div>

              <button style={{ background: 'var(--text-color)', color: 'var(--bg-color)', border: 'none', padding: '10px 24px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
                保存设置
              </button>
            </div>

          </div>
        )}
        
        {activeTab === 'logs' && (
          <div className="overview-container">
            {/* Header */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }}></div>
                使用日志
              </div>
              <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-color)', margin: '0 0 8px 0' }}>
                使用日志
              </h1>
              <p style={{ color: 'var(--text-secondary)', margin: 0 }}>查看您的 API 请求历史、Token 使用情况和消费详情。</p>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '24px', borderBottom: '1px solid var(--card-border)', marginBottom: '24px' }}>
              <div onClick={() => setLogType('general')} style={{ paddingBottom: '12px', fontWeight: logType === 'general' ? 'bold' : 'normal', color: logType === 'general' ? 'var(--text-color)' : 'var(--text-secondary)', borderBottom: logType === 'general' ? '2px solid var(--text-color)' : 'none', cursor: 'pointer' }}>通用日志</div>
              <div onClick={() => setLogType('image')} style={{ paddingBottom: '12px', fontWeight: logType === 'image' ? 'bold' : 'normal', color: logType === 'image' ? 'var(--text-color)' : 'var(--text-secondary)', borderBottom: logType === 'image' ? '2px solid var(--text-color)' : 'none', cursor: 'pointer' }}>绘画日志</div>
              <div onClick={() => setLogType('task')} style={{ paddingBottom: '12px', fontWeight: logType === 'task' ? 'bold' : 'normal', color: logType === 'task' ? 'var(--text-color)' : 'var(--text-secondary)', borderBottom: logType === 'task' ? '2px solid var(--text-color)' : 'none', cursor: 'pointer' }}>任务日志</div>
            </div>

            {/* Badges */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              <div style={{ background: 'rgba(59,130,246,0.1)', color: '#3b82f6', padding: '4px 12px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold' }}>已用额度: ${logs.reduce((sum, log) => sum + (log.cost || 0), 0).toFixed(4)}</div>
              <div style={{ background: 'rgba(236,72,153,0.1)', color: '#ec4899', padding: '4px 12px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold' }}>RPM: {logs.length}</div>
              <div style={{ background: 'rgba(168,85,247,0.1)', color: '#a855f7', padding: '4px 12px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold' }}>TPM: {logs.reduce((sum, log) => sum + (log.tokens || 0), 0)}</div>
            </div>

            {/* Filters */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              <div style={{ position: 'relative' }}>
                <div 
                  onClick={() => setShowDatePicker(!showDatePicker)}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid var(--card-border)', padding: '8px 12px', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer', background: 'var(--card-bg)' }}
                >
                  <Calendar size={14}/> {format(dateRange[0].startDate, 'MMM d, yyyy HH:mm')} - {format(dateRange[0].endDate, 'MMM d, yyyy HH:mm')}
                </div>
                {showDatePicker && (
                  <div style={{ position: 'absolute', top: '100%', left: 0, marginTop: '8px', background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 10, padding: '16px' }}>
                    <DateRange
                      editableDateInputs={true}
                      onChange={item => setDateRange([item.selection])}
                      moveRangeOnFirstSelection={false}
                      ranges={dateRange}
                      months={2}
                      direction="horizontal"
                      className="custom-date-range"
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', borderTop: '1px solid var(--card-border)', paddingTop: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
                        从 <input type="time" value={format(dateRange[0].startDate, 'HH:mm')} onChange={(e) => {
                          const [h, m] = e.target.value.split(':');
                          if (h && m) {
                            const newStart = setMinutes(setHours(dateRange[0].startDate, h), m);
                            setDateRange([{ ...dateRange[0], startDate: newStart }]);
                          }
                        }} style={{ border: '1px solid var(--card-border)', borderRadius: '4px', padding: '4px 8px', background: 'var(--bg-color)', color: 'var(--text-color)' }} /> 
                        至 <input type="time" value={format(dateRange[0].endDate, 'HH:mm')} onChange={(e) => {
                          const [h, m] = e.target.value.split(':');
                          if (h && m) {
                            const newEnd = setMinutes(setHours(dateRange[0].endDate, h), m);
                            setDateRange([{ ...dateRange[0], endDate: newEnd }]);
                          }
                        }} style={{ border: '1px solid var(--card-border)', borderRadius: '4px', padding: '4px 8px', background: 'var(--bg-color)', color: 'var(--text-color)' }} />
                      </div>
                      <button onClick={() => { setShowDatePicker(false); fetchLogs(); }} style={{ background: 'var(--text-color)', color: 'var(--bg-color)', border: 'none', padding: '6px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>应用</button>
                    </div>
                  </div>
                )}
              </div>
              <select value={logType} onChange={(e) => setLogType(e.target.value)} style={{ border: '1px solid var(--card-border)', padding: '8px 12px', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--text-color)', background: 'transparent', outline: 'none' }}>
                <option value="all">全部类型</option>
                <option value="general">通用</option>
                <option value="image">绘画</option>
                <option value="task">任务</option>
              </select>
              <button onClick={() => {
                setDateRange([{ startDate: startOfDay(new Date()), endDate: endOfDay(new Date()), key: 'selection' }]);
                setLogType('general');
              }} style={{ border: '1px solid var(--card-border)', padding: '8px 16px', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--text-color)', background: 'transparent', cursor: 'pointer' }}>
                重置
              </button>
              <button onClick={() => fetchLogs()} style={{ border: '1px solid var(--card-border)', padding: '8px 16px', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--text-color)', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Filter size={14}/> 筛选
              </button>
            </div>

            {/* Table */}
            <div style={{ border: '1px solid var(--card-border)', borderRadius: '8px', overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1.5fr 1.5fr 1fr 1fr 1fr', padding: '12px 24px', borderBottom: '1px solid var(--card-border)', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
                <div>时间</div>
                <div>渠道</div>
                <div>用户</div>
                <div>令牌</div>
                <div>模型</div>
                <div>耗时</div>
                <div>词元数</div>
                <div>费用</div>
              </div>
              
              {logs.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {logs.map((log) => (
                    <div key={log.id} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1.5fr 1.5fr 1fr 1fr 1fr', padding: '16px 24px', borderBottom: '1px solid var(--card-border)', fontSize: '0.85rem', color: 'var(--text-color)', alignItems: 'center' }}>
                      <div style={{ color: 'var(--text-secondary)' }}>{format(new Date(log.created_at), 'MM-dd HH:mm:ss')}</div>
                      <div>{log.channel}</div>
                      <div>{profile.email ? profile.email.split('@')[0] : 'User'}</div>
                      <div style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>sk-uno-***</div>
                      <div>
                        <span style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem' }}>{log.model}</span>
                      </div>
                      <div>{log.latency}s</div>
                      <div>{log.tokens}</div>
                      <div>${(log.cost || 0).toFixed(4)}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ padding: '80px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                  <FileText size={32} style={{ marginBottom: '16px', opacity: 0.5 }} strokeWidth={1.5} />
                  <div style={{ fontSize: '0.9rem' }}>所选时段内没有日志。</div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'affiliate' && (
          <div className="overview-container">
            {/* Header */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }}></div>
                推广联盟
              </div>
              <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-color)', margin: '0 0 8px 0' }}>
                推广联盟
              </h1>
              <p style={{ color: 'var(--text-secondary)', margin: 0 }}>推荐新用户赚取佣金，分享您的邀请链接，按其充值金额的一定比例获得收益。</p>
            </div>

            {/* 5-column Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', border: '1px solid var(--card-border)', borderRadius: '12px', marginBottom: '32px', overflow: 'hidden', background: 'var(--card-bg)' }}>
              <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px', borderRight: '1px solid var(--card-border)' }}>
                <div style={{ color: '#f59e0b', fontSize: '1.5rem', fontWeight: 'bold' }}>%</div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>佣金比例</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>10%</div>
                </div>
              </div>
              <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px', borderRight: '1px solid var(--card-border)' }}>
                <div style={{ color: '#ef4444' }}><RefreshCw size={24}/></div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>最大奖励次数</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>无限</div>
                </div>
              </div>
              <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px', borderRight: '1px solid var(--card-border)' }}>
                <div style={{ color: '#22c55e' }}><CreditCard size={24}/></div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>待结算收益</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>$0.00</div>
                </div>
              </div>
              <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px', borderRight: '1px solid var(--card-border)' }}>
                <div style={{ color: '#8b5cf6', fontSize: '1.5rem', fontWeight: 'bold' }}>$</div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>累计收益</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>$0.00</div>
                </div>
              </div>
              <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ color: '#3b82f6' }}><Users size={24}/></div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>已邀用户</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>0</div>
                </div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
              {/* Left Column */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px' }}>
                  <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 0, marginBottom: '24px' }}>工作原理</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ color: '#3b82f6', fontWeight: 'bold' }}>01</div>
                      <div>
                        <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>分享您的链接</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>将您专属的邀请链接发送给朋友和同事。</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ color: '#22c55e', fontWeight: 'bold' }}>02</div>
                      <div>
                        <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>他们注册并充值</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>被邀请的用户注册并充值时，您即可获得佣金。</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ color: '#8b5cf6', fontWeight: 'bold' }}>03</div>
                      <div>
                        <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>获得佣金</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>随时将您的收益转入账户余额。</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px' }}>
                  <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 0, marginBottom: '16px' }}>邀请链接</h3>
                  <div style={{ display: 'flex', marginBottom: '16px' }}>
                    <input type="text" value="https://unorouter.com/register?aff=zW3N" readOnly style={{ flex: 1, padding: '12px 16px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', borderRight: 'none', borderRadius: '6px 0 0 6px', color: 'var(--text-color)', outline: 'none' }} />
                    <button style={{ padding: '0 16px', background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '0 6px 6px 0', color: 'var(--text-color)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                      <Copy size={16}/> 复制链接
                    </button>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    推荐码 <span style={{ background: 'var(--bg-color)', padding: '4px 8px', borderRadius: '4px', border: '1px solid var(--card-border)', color: 'var(--text-color)' }}>zW3N</span> <CopyButton text="zW3N" size={14} />
                  </div>
                </div>

                <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px' }}>
                  <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 0, marginBottom: '16px' }}>转入余额</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>将您待结算的推广收益转入账户余额以立即使用。</p>
                  <div style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px', color: 'var(--text-color)' }}>$0.00 <span style={{ fontSize: '0.85rem', fontWeight: 'normal', color: 'var(--text-secondary)' }}>可用</span></div>
                  <button style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-secondary)', padding: '8px 16px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'not-allowed' }}>
                    <RefreshCw size={14}/> 转入余额
                  </button>
                </div>
              </div>

              {/* Right Column */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px' }}>
                  <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 0, marginBottom: '8px' }}>徽章生成器</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0 0 24px 0' }}>创建嵌入徽章，在您的网站或博客上推广 UnoRouter。</p>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>类型</div>
                    <select style={{ border: '1px solid var(--card-border)', padding: '4px 8px', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--text-color)', background: 'transparent', outline: 'none' }}>
                      <option>推荐</option>
                    </select>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginLeft: '8px' }}>尺寸</div>
                    <div style={{ display: 'flex', gap: '4px', fontSize: '0.75rem' }}>
                      {['XS','SM','MD','LG','XL','OG'].map(s => <span key={s} style={{ cursor: 'pointer', padding: '2px 6px', background: s==='MD'?'var(--text-color)':'transparent', color: s==='MD'?'var(--bg-color)':'var(--text-secondary)', borderRadius: '4px' }}>{s}</span>)}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginLeft: '8px' }}>主题</div>
                    <div style={{ display: 'flex', gap: '4px', fontSize: '0.75rem' }}>
                      <span style={{ cursor: 'pointer', padding: '2px 6px', background: 'var(--text-color)', color: 'var(--bg-color)', borderRadius: '4px' }}>深色</span>
                      <span style={{ cursor: 'pointer', padding: '2px 6px', color: 'var(--text-secondary)', borderRadius: '4px' }}>浅色</span>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>语言</div>
                    <div style={{ display: 'flex', gap: '4px', fontSize: '0.75rem', flexWrap: 'wrap' }}>
                      {['EN','DE','FR','IT','ES','PT-BR','JA','KO','RU','TR','AR','HE','HI','ID','PL','VI','ZH-CN','ZH-TW'].map(l => <span key={l} style={{ cursor: 'pointer', padding: '2px 6px', background: l==='ZH-CN'?'var(--text-color)':'transparent', color: l==='ZH-CN'?'var(--bg-color)':'var(--text-secondary)', borderRadius: '4px' }}>{l}</span>)}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>格式</div>
                    <div style={{ display: 'flex', gap: '4px', fontSize: '0.75rem' }}>
                      <span style={{ cursor: 'pointer', padding: '2px 6px', background: 'var(--text-color)', color: 'var(--bg-color)', borderRadius: '4px' }}>SVG</span>
                      <span style={{ cursor: 'pointer', padding: '2px 6px', color: 'var(--text-secondary)', borderRadius: '4px' }}>PNG</span>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>预览</div>
                  <div style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', borderRadius: '8px', padding: '32px', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
                    <CopyButton text="https://yituo.dev/invite/zW3N" size={16} style={{ position: 'absolute', top: '16px', right: '16px' }} />
                    <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', width: '100%', maxWidth: '350px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#000', fontWeight: 'bold' }}>
                          <Hexagon size={20} fill="#ef4444" color="#ef4444"/> UNOROUTER.COM
                        </div>
                        <span style={{ background: '#7f1d1d', color: '#fff', fontSize: '0.65rem', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>REFERRAL</span>
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '16px' }}>Sign up and get started with AI for less</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f3f4f6', padding: '8px 12px', borderRadius: '8px' }}>
                        <span style={{ fontSize: '0.8rem', color: '#000', fontWeight: 'bold' }}>unorouter.com/?aff=zW3N</span>
                        <span style={{ background: '#7f1d1d', color: '#fff', fontSize: '0.7rem', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold' }}>GET STARTED</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '24px' }}>
                  <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 0, marginBottom: '16px' }}>嵌入代码</h3>
                  <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '12px', marginBottom: '16px' }}>
                    <div style={{ fontWeight: 'bold', color: 'var(--text-color)', cursor: 'pointer' }}>HTML</div>
                    <div style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}>Markdown</div>
                    <div style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}>BBCode</div>
                    <div style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}>URL</div>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <div style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', borderRadius: '8px', padding: '16px', fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--text-secondary)', overflowX: 'auto', whiteSpace: 'pre-wrap' }}>
{`<a href="https://unorouter.com/?aff=zW3N" target="_blank">
  <img src="https://unorouter.com/api/ops/badge/referral?locale=zh-CN&theme=dark&size=MD&ref=zW3N" alt="UnoRouter" />
</a>`}
                    </div>
                    <CopyButton text="[![Powered by UnoRouter](https://unorouter.com/badge.svg)](https://unorouter.com)" size={16} style={{ position: 'absolute', top: '16px', right: '16px' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Table Section */}
            <div style={{ paddingTop: '24px' }}>
              <div style={{ display: 'flex', gap: '24px', borderBottom: '1px solid var(--card-border)', paddingBottom: '12px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', color: 'var(--text-color)', borderBottom: '2px solid var(--text-color)', cursor: 'pointer', paddingBottom: '12px', marginBottom: '-14px' }}>
                  <Users size={16}/> 已邀用户
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', cursor: 'pointer', paddingBottom: '12px', marginBottom: '-14px' }}>
                  <DollarSign size={16}/> 佣金历史
                </div>
              </div>

              <div style={{ border: '1px solid var(--card-border)', borderRadius: '8px', overflow: 'hidden' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', padding: '12px 24px', borderBottom: '1px solid var(--card-border)', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
                  <div>用户</div>
                  <div>佣金</div>
                  <div>累计收益</div>
                  <div>状态</div>
                </div>
                <div style={{ padding: '80px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                  <Users size={32} style={{ marginBottom: '16px', opacity: 0.5 }} strokeWidth={1.5} />
                  <div style={{ fontSize: '0.9rem' }}>还没有邀请的用户。分享您的邀请链接开始拓展网络。</div>
                </div>
              </div>
            </div>
          </div>
        )}
        <PaymentModal 
          isOpen={isPaymentModalOpen} 
          onClose={() => setIsPaymentModalOpen(false)} 
          tier={paymentTier} 
          amount={paymentAmount} 
          onSuccess={handlePaymentSuccess} 
        />
      </div>
    </div>
  );
};

const LoginPage = ({ setAuth, setRole }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem('token', data.token);
        setAuth(true);
        setRole(data.user?.role || 'user');
        navigate('/dashboard');
      } else {
        setError(data.error || '登录失败');
      }
    } catch (e) {
      setError('网络连接错误');
    }
    setLoading(false);
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await fetch('http://localhost:3001/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential: credentialResponse.credential })
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem('token', data.token);
        setAuth(true);
        setRole(data.user?.role || 'user');
        navigate('/dashboard');
      } else {
        setError(data.error || 'Google 登录失败');
      }
    } catch (e) {
      setError('网络连接错误');
    }
  };

  return (
    <div className="dashboard-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Ghost className="text-gradient" size={48} style={{ margin: '0 auto 16px' }} />
          <h2 style={{ fontSize: '1.8rem' }}>欢迎回来</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>登录您的账户以管理 API 密钥</p>
        </div>
        
        {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>}

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError('Google 登录弹窗失败')}
            theme="filled_black"
            text="signin_with"
            shape="pill"
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--card-border)' }}></div>
          <span style={{ padding: '0 12px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>或使用邮箱登录</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--card-border)' }}></div>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>邮箱地址</label>
            <input 
              type="email" 
              className="chat-input" 
              style={{ width: '100%', padding: '12px', borderRadius: '8px' }}
              placeholder="hello@yituo.dev"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>密码</label>
            <input 
              type="password" 
              className="chat-input" 
              style={{ width: '100%', padding: '12px', borderRadius: '8px' }}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '16px', padding: '12px' }} disabled={loading}>
            {loading ? '登录中...' : '登 录'}
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          还没有账号？ <Link to="/register" style={{ color: 'var(--accent-color)' }}>立即注册</Link>
        </div>
      </div>
    </div>
  );
};

const RegisterPage = ({ setAuth, setRole }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3001/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem('token', data.token);
        setAuth(true);
        setRole('user'); // New registrations are always users
        navigate('/dashboard');
      } else {
        setError(data.error || '注册失败');
      }
    } catch (e) {
      setError('网络连接错误');
    }
    setLoading(false);
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await fetch('http://localhost:3001/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential: credentialResponse.credential })
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem('token', data.token);
        setAuth(true);
        navigate('/dashboard');
      } else {
        setError(data.error || 'Google 注册失败');
      }
    } catch (e) {
      setError('网络连接错误');
    }
  };

  return (
    <div className="dashboard-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Ghost className="text-gradient" size={48} style={{ margin: '0 auto 16px' }} />
          <h2 style={{ fontSize: '1.8rem' }}>创建账号</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>加入一坨，体验极致的 AI 聚合服务</p>
        </div>
        
        {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>}

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError('Google 登录弹窗失败')}
            theme="filled_black"
            text="signup_with"
            shape="pill"
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--card-border)' }}></div>
          <span style={{ padding: '0 12px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>或使用邮箱注册</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--card-border)' }}></div>
        </div>

        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>邮箱地址</label>
            <input 
              type="email" 
              className="chat-input" 
              style={{ width: '100%', padding: '12px', borderRadius: '8px' }}
              placeholder="hello@yituo.dev"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>设置密码</label>
            <input 
              type="password" 
              className="chat-input" 
              style={{ width: '100%', padding: '12px', borderRadius: '8px' }}
              placeholder="至少 6 位字符"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '16px', padding: '12px' }} disabled={loading}>
            {loading ? '注册中...' : '注 册'}
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          已有账号？ <Link to="/login" style={{ color: 'var(--accent-color)' }}>直接登录</Link>
        </div>
      </div>
    </div>
  );
};



const Footer = () => {
  const location = useLocation();
  if (location.pathname.startsWith('/chat')) return null;
  return (
  <footer className="big-footer">
    <div className="footer-grid">
      <div className="footer-col" style={{ paddingRight: '40px' }}>
        <div className="logo" style={{ marginBottom: '16px' }}>
          <Ghost className="text-gradient" size={24} />
          <span>-坨-API站</span>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
          统一的 AI API 聚合平台，通过单一智能端点，为您提供无缝连接全球多家顶级大语言模型厂商的能力。
        </p>
      </div>
      <div className="footer-col">
        <h4>产品服务</h4>
        <ul>
          <li><Link to="/models">支持模型</Link></li>
          <li><Link to="/pricing">产品定价</Link></li>
          <li><Link to="/docs">开发文档</Link></li>
          <li><Link to="/blog">官方博客</Link></li>
          <li><a href="#">服务状态</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h4>法律条款</h4>
        <ul>
          <li><a href="#">服务条款 (Terms)</a></li>
          <li><a href="#">隐私政策 (Privacy)</a></li>
          <li><a href="#">合理使用政策 (AUP)</a></li>
          <li><a href="#">退款政策 (Refund)</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h4>联系我们</h4>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '8px' }}>有任何疑问或合作意向？</p>
        <a href="mailto:support@yituo.dev" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Mail size={16} /> support@yituo.dev
        </a>
      </div>
    </div>
    <div className="footer-bottom">
      <span>© 2026 -坨-API站. 保留所有权利。</span>
    </div>
  </footer>
  );
};

// Protected Route Component
const ProtectedRoute = ({ isAuthenticated, children }) => {
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

// --- Admin Dashboard Component ---
const AdminDashboard = () => {
  const [stats, setStats] = useState({ total_users: 0, total_balance: 0, total_keys: 0 });
  const [users, setUsers] = useState([]);
  const [models, setModels] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  // Form state for models
  const [modelForm, setModelForm] = useState({ id: '', name: '', provider: '', context_length: 128000, pricing_input: 0.0, pricing_output: 0.0, is_free: 0, description: '', full_description: '', type: 'text', supports_tools: 0, uptime_percentage: 100.0, tps: 0.0, latency: 0.0, success_rate: 100.0, api_endpoint: '', max_output: 0, release_date: '', knowledge_cutoff: '', compatible_endpoints: '', original_pricing_input: 0.0, original_pricing_output: 0.0, features_list: '', mode: 'chat', tokenizer: '', reasoning_level: '', weekly_tokens: '-' });
  const [editingModel, setEditingModel] = useState(false);
  const [isModelModalOpen, setIsModelModalOpen] = useState(false);

  useEffect(() => {
    fetchStats();
    if (activeTab === 'users') {
      fetchUsers();
    }
    if (activeTab === 'models') {
      fetchModels();
    }
  }, [activeTab]);

  const fetchStats = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/admin/stats', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) setStats(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/admin/users', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) setUsers(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const fetchModels = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/models');
      if (res.ok) setModels(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const handleModelSubmit = async (e) => {
    e.preventDefault();
    const url = editingModel ? `http://localhost:3001/api/admin/models/${modelForm.id}` : 'http://localhost:3001/api/admin/models';
    const method = editingModel ? 'PUT' : 'POST';
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(modelForm)
      });
      if (res.ok) {
        alert(editingModel ? "模型修改成功" : "模型添加成功");
        setModelForm({ id: '', name: '', provider: '', context_length: 128000, pricing_input: 0.0, pricing_output: 0.0, is_free: 0, description: '', full_description: '', type: 'text', supports_tools: 0, uptime_percentage: 100.0, tps: 0.0, latency: 0.0, success_rate: 100.0, api_endpoint: '', max_output: 0, release_date: '', knowledge_cutoff: '', compatible_endpoints: '', original_pricing_input: 0.0, original_pricing_output: 0.0, features_list: '', mode: 'chat', tokenizer: '', reasoning_level: '', weekly_tokens: '-' });
        setEditingModel(false);
        setIsModelModalOpen(false);
        fetchModels();
      } else {
        const data = await res.json();
        alert(data.error || "操作失败");
      }
    } catch (e) {
      console.error(e);
    }
  };

  const editModel = (m) => {
    setModelForm({ ...m });
    setEditingModel(true);
    setIsModelModalOpen(true);
  };

  const openAddModelModal = () => {
    setModelForm({ id: '', name: '', provider: '', context_length: 128000, pricing_input: 0.0, pricing_output: 0.0, is_free: 0, description: '', full_description: '', type: 'text', supports_tools: 0, uptime_percentage: 100.0, tps: 0.0, latency: 0.0, success_rate: 100.0, api_endpoint: '', max_output: 0, release_date: '', knowledge_cutoff: '', compatible_endpoints: '', original_pricing_input: 0.0, original_pricing_output: 0.0, features_list: '', mode: 'chat', tokenizer: '', reasoning_level: '', weekly_tokens: '-' });
    setEditingModel(false);
    setIsModelModalOpen(true);
  };

  const deleteModel = async (id) => {
    if (!window.confirm("确定要删除该模型吗？")) return;
    try {
      const res = await fetch(`http://localhost:3001/api/admin/models/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) {
        alert("模型已删除");
        fetchModels();
      } else {
        const data = await res.json();
        alert(data.error || "删除失败");
      }
    } catch (e) {
      console.error(e);
    }
  };

  const adjustBalance = async (userId) => {
    const amount = prompt("请输入要增加的金额 (可以输入负数扣款):");
    if (!amount || isNaN(parseFloat(amount))) return;
    try {
      const res = await fetch(`http://localhost:3001/api/admin/users/${userId}/balance`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: parseFloat(amount) })
      });
      if (res.ok) {
        alert("余额修改成功");
        fetchUsers();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm("危险操作：确定要彻底删除该用户及其所有 API Key 吗？")) return;
    try {
      const res = await fetch(`http://localhost:3001/api/admin/users/${userId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) {
        alert("用户已删除");
        fetchUsers();
      } else {
        const data = await res.json();
        alert(data.error || "删除失败");
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="dashboard-layout">
      <div className="dashboard-sidebar">
        <div style={{ padding: '0 16px 16px', borderBottom: '1px solid var(--card-border)', marginBottom: '16px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>后台管理模块</div>
          <div style={{ fontWeight: '600', color: 'var(--accent-color)' }}>SUPER ADMIN</div>
        </div>
        <button className={`sidebar-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
          <Monitor size={18} /> 大盘看板
        </button>
        <button className={`sidebar-item ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
          <Cpu size={18} /> 用户管理
        </button>
        <button className={`sidebar-item ${activeTab === 'models' ? 'active' : ''}`} onClick={() => setActiveTab('models')}>
          <Component size={18} /> 模型管理
        </button>
      </div>
      <div className="dashboard-main">
        {activeTab === 'overview' && (
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h2>全站大盘数据</h2>
              <p>实时监控平台核心运营数据</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              <div className="stat-card">
                <div className="stat-card-label">总注册用户</div>
                <div className="stat-card-value">{stats.total_users}</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-label">全站留存余额</div>
                <div className="stat-card-value">${stats.total_balance?.toFixed(2) || '0.00'}</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-label">已发放 API Keys</div>
                <div className="stat-card-value">{stats.total_keys}</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h2>用户管理</h2>
              <p>对所有注册用户进行查询、调额或封禁处理。</p>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>邮箱</th>
                    <th>角色</th>
                    <th>余额</th>
                    <th>Key数量</th>
                    <th>注册时间</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td>{u.id}</td>
                      <td>{u.email}</td>
                      <td>
                        <span style={{ padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem', background: u.role === 'admin' ? 'rgba(34,197,94,0.1)' : 'rgba(255,255,255,0.05)', color: u.role === 'admin' ? '#22c55e' : 'inherit' }}>
                          {u.role}
                        </span>
                      </td>
                      <td>${u.balance.toFixed(2)}</td>
                      <td>{u.key_count}</td>
                      <td>{new Date(u.created_at).toLocaleDateString()}</td>
                      <td>
                        <button className="btn btn-secondary" onClick={() => adjustBalance(u.id)} style={{ padding: '4px 8px', fontSize: '0.75rem', marginRight: '8px' }}>调额</button>
                        <button className="btn btn-secondary" onClick={() => deleteUser(u.id)} style={{ padding: '4px 8px', fontSize: '0.75rem', color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.2)' }}>删除</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'models' && (
          <div className="dashboard-card">
            <div className="dashboard-card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2>模型管理</h2>
                <p>在此添加、修改或删除系统中支持的 AI 模型信息，变更将实时反馈到前端。</p>
              </div>
              <button className="btn btn-primary" onClick={openAddModelModal} style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Plus size={16} /> 添加新模型
              </button>
            </div>
            {isModelModalOpen && (
              <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ background: 'var(--bg-color)', width: '90%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto', padding: '32px', borderRadius: '12px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)', border: '1px solid var(--card-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{editingModel ? '编辑模型' : '添加新模型'}</h3>
                    <button onClick={() => setIsModelModalOpen(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}><X size={24}/></button>
                  </div>
                  <form onSubmit={handleModelSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label className="input-label">模型 ID (如 gpt-4o)</label>
                      <input type="text" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.id} onChange={e => setModelForm({...modelForm, id: e.target.value})} disabled={editingModel} required />
                    </div>
                    <div>
                      <label className="input-label">展示名称</label>
                      <input type="text" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.name} onChange={e => setModelForm({...modelForm, name: e.target.value})} required />
                    </div>
                    <div>
                      <label className="input-label">厂商 (Provider)</label>
                      <input type="text" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.provider} onChange={e => setModelForm({...modelForm, provider: e.target.value})} required />
                    </div>
                    <div>
                      <label className="input-label">上下文长度 (Tokens)</label>
                      <input type="number" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.context_length} onChange={e => setModelForm({...modelForm, context_length: parseInt(e.target.value)})} required />
                    </div>
                    <div>
                      <label className="input-label">输入价格 ($ / 1M tokens)</label>
                      <input type="number" step="0.01" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.pricing_input} onChange={e => setModelForm({...modelForm, pricing_input: parseFloat(e.target.value)})} required />
                    </div>
                    <div>
                      <label className="input-label">输出价格 ($ / 1M tokens)</label>
                      <input type="number" step="0.01" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.pricing_output} onChange={e => setModelForm({...modelForm, pricing_output: parseFloat(e.target.value)})} required />
                    </div>
                    <div>
                      <label className="input-label">原价 (输入) - 留 0 则无划线价</label>
                      <input type="number" step="0.01" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.original_pricing_input} onChange={e => setModelForm({...modelForm, original_pricing_input: parseFloat(e.target.value)})} />
                    </div>
                    <div>
                      <label className="input-label">原价 (输出) - 留 0 则无划线价</label>
                      <input type="number" step="0.01" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.original_pricing_output} onChange={e => setModelForm({...modelForm, original_pricing_output: parseFloat(e.target.value)})} />
                    </div>
                    <div>
                      <label className="input-label">是否免费?</label>
                      <select className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.is_free} onChange={e => setModelForm({...modelForm, is_free: parseInt(e.target.value)})}>
                        <option value={0}>收费</option>
                        <option value={1}>免费</option>
                      </select>
                    </div>
                    <div>
                      <label className="input-label">模型分类 (Type)</label>
                      <select className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.type} onChange={e => setModelForm({...modelForm, type: e.target.value})}>
                        <option value="text">文本 (Text)</option>
                        <option value="image">图像 (Image)</option>
                        <option value="audio">音频 (Audio)</option>
                        <option value="video">视频 (Video)</option>
                        <option value="embed">嵌入 (Embed)</option>
                      </select>
                    </div>
                    <div>
                      <label className="input-label">支持函数调用?</label>
                      <select className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.supports_tools} onChange={e => setModelForm({...modelForm, supports_tools: parseInt(e.target.value)})}>
                        <option value={0}>不支持</option>
                        <option value={1}>支持</option>
                      </select>
                    </div>
                    <div>
                      <label className="input-label">一句话描述</label>
                      <input type="text" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.description} onChange={e => setModelForm({...modelForm, description: e.target.value})} />
                    </div>

                    <div style={{gridColumn: '1 / -1'}}>
                      <label className="input-label">详细介绍 (长文本 / Markdown)</label>
                      <textarea className="chat-input" style={{width:'100%', padding:'12px 16px', height:'120px', resize:'vertical', borderRadius: '12px'}} value={modelForm.full_description} onChange={e => setModelForm({...modelForm, full_description: e.target.value})} placeholder="支持长文本，用于模型详情页展示..."></textarea>
                    </div>
                    
                    
                    {/* Advanced Details Fields */}
                    <div style={{gridColumn: '1 / -1', marginTop: '16px', borderTop: '1px solid var(--card-border)', paddingTop: '16px'}}>
                      <h4 style={{marginBottom: '16px', color: '#8b5cf6'}}>详情页元数据 (头部 & 标签)</h4>
                      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px'}}>
                        <div>
                          <label className="input-label">最大输出 (Tokens)</label>
                          <input type="number" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.max_output} onChange={e => setModelForm({...modelForm, max_output: parseInt(e.target.value)})} />
                        </div>
                        <div>
                          <label className="input-label">发布日期 (如 Jul 24, 2026)</label>
                          <input type="text" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.release_date} onChange={e => setModelForm({...modelForm, release_date: e.target.value})} />
                        </div>
                        <div>
                          <label className="input-label">知识截止 (如 Nov 2025)</label>
                          <input type="text" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.knowledge_cutoff} onChange={e => setModelForm({...modelForm, knowledge_cutoff: e.target.value})} />
                        </div>
                        <div>
                          <label className="input-label">兼容端点 (逗号分隔)</label>
                          <input type="text" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.compatible_endpoints} onChange={e => setModelForm({...modelForm, compatible_endpoints: e.target.value})} />
                        </div>
                        <div style={{gridColumn: '1 / -1'}}>
                          <label className="input-label">特性标签 (逗号分隔，如：推理,视觉,文件,缓存)</label>
                          <input type="text" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.features_list} onChange={e => setModelForm({...modelForm, features_list: e.target.value})} />
                        </div>
                        <div>
                          <label className="input-label">模式 (如 chat)</label>
                          <input type="text" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.mode} onChange={e => setModelForm({...modelForm, mode: e.target.value})} />
                        </div>
                        <div>
                          <label className="input-label">分词器 (如 Claude)</label>
                          <input type="text" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.tokenizer} onChange={e => setModelForm({...modelForm, tokenizer: e.target.value})} />
                        </div>
                        <div>
                          <label className="input-label">推理级别 (如 max)</label>
                          <input type="text" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.reasoning_level} onChange={e => setModelForm({...modelForm, reasoning_level: e.target.value})} />
                        </div>
                        <div>
                          <label className="input-label">每周 Token (使用量，如 205K)</label>
                          <input type="text" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.weekly_tokens} onChange={e => setModelForm({...modelForm, weekly_tokens: e.target.value})} />
                        </div>
                      </div>
                    </div>

                    {/* Advanced Fields Section */}
                    <div style={{gridColumn: '1 / -1', marginTop: '16px', borderTop: '1px solid var(--card-border)', paddingTop: '16px'}}>
                      <h4 style={{marginBottom: '16px', color: '#7c3aed'}}>高级运维参数 (侧边抽屉展示)</h4>
                      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px'}}>
                        <div>
                          <label className="input-label">在线时长 (%)</label>
                          <input type="number" step="0.01" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.uptime_percentage} onChange={e => setModelForm({...modelForm, uptime_percentage: parseFloat(e.target.value)})} />
                        </div>
                        <div>
                          <label className="input-label">TPS (Token/s)</label>
                          <input type="number" step="0.1" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.tps} onChange={e => setModelForm({...modelForm, tps: parseFloat(e.target.value)})} />
                        </div>
                        <div>
                          <label className="input-label">平均延迟 (s)</label>
                          <input type="number" step="0.01" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.latency} onChange={e => setModelForm({...modelForm, latency: parseFloat(e.target.value)})} />
                        </div>
                        <div>
                          <label className="input-label">成功率 (%)</label>
                          <input type="number" step="0.01" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.success_rate} onChange={e => setModelForm({...modelForm, success_rate: parseFloat(e.target.value)})} />
                        </div>
                        <div style={{gridColumn: '1 / -1'}}>
                          <label className="input-label">API 端点 (Endpoint)</label>
                          <input type="text" className="chat-input" style={{width:'100%', padding:'10px'}} value={modelForm.api_endpoint} onChange={e => setModelForm({...modelForm, api_endpoint: e.target.value})} placeholder="例如: https://api.unorouter.com/v1/chat/completions" />
                        </div>
                      </div>
                    </div>

                    <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '12px', marginTop: '8px', borderTop: '1px solid var(--card-border)', paddingTop: '20px' }}>
                      <button type="submit" className="btn btn-primary" style={{ padding: '8px 24px', flex: 1 }}>
                        {editingModel ? '保存修改' : '确认添加'}
                      </button>
                      <button type="button" className="btn btn-secondary" onClick={() => setIsModelModalOpen(false)} style={{ padding: '8px 24px' }}>
                        取消
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>名称</th>
                    <th>厂商</th>
                    <th>输入/输出定价</th>
                    <th>类型</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {models.map(m => (
                    <tr key={m.id}>
                      <td style={{ fontWeight: 'bold' }}>{m.id}</td>
                      <td>{m.name} {m.is_free === 1 && <span style={{fontSize:'0.7rem', background:'var(--emerald)', color:'#000', padding:'2px 6px', borderRadius:'10px', marginLeft:'4px'}}>免费</span>}</td>
                      <td>{m.provider}</td>
                      <td>${m.pricing_input} / ${m.pricing_output}</td>
                      <td>
                        <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px' }}>
                          {m.type === 'image' ? '图像' : m.type === 'audio' ? '音频' : m.type === 'video' ? '视频' : m.type === 'embed' ? '嵌入' : '文本'}
                        </span>
                        {m.supports_tools === 1 && <span style={{fontSize:'0.7rem', color:'var(--accent-color)', marginLeft:'4px'}}>+工具</span>}
                      </td>
                      <td>
                        <button className="btn btn-secondary" onClick={() => editModel(m)} style={{ padding: '4px 8px', fontSize: '0.75rem', marginRight: '8px' }}>编辑</button>
                        <button className="btn btn-secondary" onClick={() => deleteModel(m.id)} style={{ padding: '4px 8px', fontSize: '0.75rem', color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.2)' }}>删除</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const App = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'system');
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));
  const [userRole, setUserRole] = useState(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        return decoded.role || 'user';
      } catch (e) {
        return 'user';
      }
    }
    return 'user';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    const root = document.documentElement;
    
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
    } else if (theme === 'dark') {
      root.removeAttribute('data-theme');
    } else {
      // System
      const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
      if (mediaQuery.matches) {
        root.setAttribute('data-theme', 'light');
      } else {
        root.removeAttribute('data-theme');
      }
      
      const listener = (e) => {
        if (e.matches) root.setAttribute('data-theme', 'light');
        else root.removeAttribute('data-theme');
      };
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, [theme]);

  const logout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUserRole('user');
  };

  const [userTier, setUserTier] = useState('free');

  useEffect(() => {
    if (isAuthenticated) {
      fetch('http://localhost:3001/api/user/profile', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      })
      .then(res => res.json())
      .then(data => {
        if (data.subscription_tier) setUserTier(data.subscription_tier);
      })
      .catch(console.error);
    }
  }, [isAuthenticated]);

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <Router>
        <div className="app-container">
          <Navbar isAuthenticated={isAuthenticated} logout={logout} theme={theme} setTheme={setTheme} userRole={userRole} userTier={userTier} />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage setAuth={setIsAuthenticated} setRole={setUserRole} />} />
            <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" /> : <RegisterPage setAuth={setIsAuthenticated} setRole={setUserRole} />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  {userRole === 'admin' ? <AdminDashboard /> : <Navigate to="/dashboard" />}
                </ProtectedRoute>
              } 
            />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/docs" element={<DocsPage />} />
            <Route path="/models" element={<ModelsPage />} />
            <Route path="/models/:id" element={<ModelDetailsPage />} />
            <Route path="/rankings" element={<RankingsPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/detector" element={<DetectorPage />} />
            <Route path="*" element={<div style={{padding:'100px', textAlign:'center'}}><h2>敬请期待</h2><p>此模块正在开发中...</p></div>} />
          </Routes>
          <GlobalToast />
          <Footer />
        </div>
      </Router>
    </GoogleOAuthProvider>
  );
};

export default App;
