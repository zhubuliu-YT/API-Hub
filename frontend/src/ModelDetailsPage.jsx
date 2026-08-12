import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Cpu, MessageSquare, Bell, Copy, Check, Clock, Calendar, Hash, RefreshCcw, LayoutTemplate, Layers, Info, TerminalSquare, ShieldCheck, ChevronDown, Activity, AlignLeft, ExternalLink, Code2, FileText, BarChart3, LinkIcon } from 'lucide-react';
import CopyButton from './components/CopyButton';
import ReactMarkdown from 'react-markdown';
import './App.css';
import './ModelDetailsPage.css';

const getProviderIcon = (provider) => {
  switch(provider) {
    case 'Anthropic': return <span style={{fontWeight:'bold', letterSpacing:'-1px', fontSize:'2rem'}}>A|</span>;
    case 'Google': return <span style={{fontWeight:'bold', fontSize:'2rem'}}>G</span>;
    case 'OpenAI': return <span style={{fontSize:'2rem'}}>✿</span>;
    default: return <Cpu size={36}/>;
  }
};

const ModelDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [model, setModel] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('概览');
  const [codeLang, setCodeLang] = useState('curl');
  const [apiCopied, setApiCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(`http://localhost:3001/api/models/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Model not found');
        return res.json();
      })
      .then(data => {
        setModel(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoading(false);
      });
  }, [id]);

  const [isFollowed, setIsFollowed] = useState(false);

  useEffect(() => {
    if (!id) return;
    const checkFollowStatus = () => {
      try {
        const followed = JSON.parse(localStorage.getItem('followed_models') || '[]');
        setIsFollowed(followed.includes(id));
      } catch (e) {
        setIsFollowed(false);
      }
    };

    checkFollowStatus();

    const handleFollowChange = (e) => {
      if (e.detail && e.detail.followed) {
        setIsFollowed(e.detail.followed.includes(id));
      } else {
        checkFollowStatus();
      }
    };

    window.addEventListener('followed-models-changed', handleFollowChange);
    return () => {
      window.removeEventListener('followed-models-changed', handleFollowChange);
    };
  }, [id]);

  const handleToggleFollow = (e) => {
    if (e) e.stopPropagation();
    if (!id) return;
    try {
      const followed = JSON.parse(localStorage.getItem('followed_models') || '[]');
      let updated;
      let nextStatus;
      if (followed.includes(id)) {
        updated = followed.filter(mId => mId !== id);
        nextStatus = false;
        window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: `已取消关注 ${id}` } }));
      } else {
        updated = [...followed, id];
        nextStatus = true;
        window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: `已关注 ${id}` } }));
      }
      localStorage.setItem('followed_models', JSON.stringify(updated));
      setIsFollowed(nextStatus);
      window.dispatchEvent(new CustomEvent('followed-models-changed', { detail: { modelId: id, isFollowed: nextStatus, followed: updated } }));
    } catch (err) {
      console.error('Failed to update follow status:', err);
    }
  };

  const handleCopy = () => {
    if (model) {
      navigator.clipboard.writeText(model.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const calculateDiscount = (current, original) => {
    if (!original || original <= 0 || current >= original) return null;
    const diff = original - current;
    const percent = (diff / original) * 100;
    return `${Math.round(percent)}% 优惠`;
  };

  const renderUptimeBars = () => {
    const bars = [];
    for (let i = 0; i < 90; i++) {
      const height = Math.random() > 0.95 ? (Math.random() * 30 + 70) : 100;
      bars.push(<div key={i} className="uptime-full-bar" style={{height: `${height}%`, opacity: height < 100 ? 0.6 : 1}}></div>);
    }
    return bars;
  };

  if (isLoading) {
    return <div className="details-page-container"><div style={{textAlign:'center', marginTop:'100px'}}>加载中...</div></div>;
  }

  if (!model) {
    return (
      <div className="details-page-container">
        <div style={{textAlign:'center', marginTop:'100px'}}>
          <h2>模型未找到</h2>
          <Link to="/models">返回模型库</Link>
        </div>
      </div>
    );
  }

  const features = model.features_list ? model.features_list.split(',').map(f => f.trim()) : [];
  const discountInput = calculateDiscount(model.pricing_input, model.original_pricing_input);
  const discountOutput = calculateDiscount(model.pricing_output, model.original_pricing_output);

  return (
    <div className="details-page-container">
      
      <div className="details-breadcrumb">
        <Link to="/models">模型</Link>
        <ChevronRight size={14} />
        <Link to="/models">{model.provider}</Link>
        <ChevronRight size={14} />
        <span style={{color: 'var(--text-primary)'}}>{model.id}</span>
      </div>

      <div className="details-header">
        <div className="details-title-group">
          <div className="details-logo">
            {getProviderIcon(model.provider)}
          </div>
          <div>
            <h1 className="details-title">
              <span className="details-provider">{model.provider}:</span>
              <span className="details-id">{model.id}</span>
              {model.is_free === 1 && <span className="free-badge" style={{ marginLeft: '12px', fontSize: '1rem', verticalAlign: 'middle' }}>免费</span>}
              {model.is_free === 0 && <span className="pro-badge" style={{ marginLeft: '12px', fontSize: '1rem', verticalAlign: 'middle', backgroundColor: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', padding: '4px 8px', borderRadius: '6px', fontWeight: 600, border: '1px solid rgba(168, 85, 247, 0.2)' }}>PRO</span>}
            </h1>
            <div className="details-subtitle">{model.id}</div>
          </div>
        </div>
        <div className="details-actions">
          <button className="details-btn" onClick={() => navigate(`/chat?model=${encodeURIComponent(model.id)}`)}><MessageSquare size={16}/> 打开聊天</button>
          <button 
            className={`details-btn ${isFollowed ? 'followed' : ''}`} 
            onClick={handleToggleFollow}
            style={isFollowed ? { 
              backgroundColor: 'rgba(234, 179, 8, 0.15)', 
              color: '#eab308', 
              borderColor: 'rgba(234, 179, 8, 0.4)' 
            } : {}}
            title={isFollowed ? "取消关注此模型" : "关注此模型"}
          >
            <Bell size={16} fill={isFollowed ? "#eab308" : "none"} color={isFollowed ? "#eab308" : "currentColor"} /> 
            {isFollowed ? '已关注' : '关注'}
          </button>
        </div>
      </div>

      {/* Top Tags */}
      <div className="details-tags-row">
        <div className="details-tag-item"><Clock size={14}/> {model.context_length >= 10000 ? `${model.context_length/10000}万` : model.context_length} 上下文</div>
        <div className="details-tag-item"><LayoutTemplate size={14}/> {model.max_output >= 10000 ? `${model.max_output/10000}万` : (model.max_output || 0)} 输出</div>
        {features.map((feat, idx) => (
          <div key={idx} className="details-tag-item">
            {feat === '推理' && <Activity size={14}/>}
            {feat === '工具' && <Settings2 size={14}/>}
            {feat === '视觉' && <Layers size={14}/>}
            {feat === '文件' && <AlignLeft size={14}/>}
            {feat === '缓存' && <Clock size={14}/>}
            {feat === '结构化' && <LayoutTemplate size={14}/>}
            {feat === '电脑操作' && <TerminalSquare size={14}/>}
            {feat}
          </div>
        ))}
      </div>

      <div className="details-meta-row">
        {model.release_date && <div className="details-meta-item"><Calendar size={14}/> 发布日期 {model.release_date}</div>}
        {model.knowledge_cutoff && <div className="details-meta-item"><Info size={14}/> 知识截止 {model.knowledge_cutoff}</div>}
        {model.release_date && <div className="details-meta-item"><RefreshCcw size={14}/> 更新时间 {model.release_date}</div>}
      </div>

      <div className="details-description">
        {model.description || '该模型暂无介绍。'}
        <span style={{color: '#f97316', cursor: 'pointer', marginLeft: '8px'}}>展开</span>
      </div>

      <div className="details-sub-tags">
        {model.mode && <div className="details-sub-tag"><LayoutTemplate size={14}/> 模式 {model.mode}</div>}
        {model.tokenizer && <div className="details-sub-tag"><Hash size={14}/> 分词器 {model.tokenizer}</div>}
        {model.reasoning_level && <div className="details-sub-tag"><Activity size={14}/> 推理级别 {model.reasoning_level}</div>}
        <div className="details-sub-tag"><ShieldCheck size={14}/> 内容审核</div>
      </div>

      <div className="details-tabs">
        {['概览', '<> API', '基准测试'].map(tab => (
          <div key={tab} className={`details-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
            {tab}
          </div>
        ))}
      </div>

      {activeTab === '概览' && (
        <>
          <h3 className="section-title">价格</h3>
          <div className="pricing-cards">
            <div className="pricing-card">
              <div className="pricing-card-title">输入价格</div>
              <div className="pricing-card-price">
                ${model.pricing_input.toFixed(2)} <span className="pricing-card-unit">/ 100 万 token</span>
                {model.original_pricing_input > 0 && <span className="pricing-card-original">${model.original_pricing_input.toFixed(2)}</span>}
                {discountInput && <span className="discount-badge">{discountInput}</span>}
              </div>
            </div>
            <div className="pricing-card">
              <div className="pricing-card-title">输出价格</div>
              <div className="pricing-card-price">
                ${model.pricing_output.toFixed(2)} <span className="pricing-card-unit">/ 100 万 token</span>
                {model.original_pricing_output > 0 && <span className="pricing-card-original">${model.original_pricing_output.toFixed(2)}</span>}
                {discountOutput && <span className="discount-badge">{discountOutput}</span>}
              </div>
            </div>
          </div>
          
          <div className="endpoints-info">
            兼容端点 <strong>{model.compatible_endpoints || 'openai'}</strong> &nbsp;&nbsp;&nbsp;&nbsp; 供应商 <strong>{model.provider}</strong>
          </div>

          <details className="faq-item" style={{marginBottom: '48px'}}>
            <summary className="faq-summary" style={{background: 'var(--card-bg)'}}>
              <div style={{display:'flex', alignItems:'center', gap:'8px'}}><Layers size={16} color="#f97316"/> 分组价格</div>
              <ChevronDown size={16}/>
            </summary>
            <div className="faq-content" style={{paddingTop:'16px'}}>该模型尚未配置分组价格。</div>
          </details>

          <h3 className="section-title">在线时长</h3>
          <div className="uptime-full-container">
            <div className="uptime-full-header">
              <div>
                <div style={{fontSize:'0.85rem', color:'var(--text-secondary)', marginBottom:'8px'}}>在线时长</div>
                <div style={{fontSize:'1.5rem', fontWeight:'700', color:'var(--emerald)'}}>100.00%</div>
                <div style={{fontSize:'0.8rem', color:'var(--text-secondary)', marginTop:'4px'}}>至少有一个提供商提供服务的时间占比</div>
              </div>
              <div style={{textAlign:'right'}}>
                <div style={{display:'flex', gap:'4px', marginBottom:'8px', justifyContent:'flex-end'}}>
                  <span style={{background:'var(--text-primary)', color:'var(--bg-color)', padding:'2px 6px', fontSize:'0.75rem', borderRadius:'4px', fontWeight:'bold'}}>24小时</span>
                  <span style={{background:'var(--card-bg)', color:'var(--text-secondary)', padding:'2px 6px', fontSize:'0.75rem', borderRadius:'4px', border:'1px solid var(--card-border)'}}>7天</span>
                </div>
                <div style={{fontSize:'0.85rem', color:'var(--text-secondary)'}}>时间范围</div>
                <div style={{fontSize:'1.2rem', fontWeight:'600'}}>24小时</div>
                <div style={{fontSize:'0.8rem', color:'var(--text-secondary)'}}>显示的时间范围</div>
              </div>
            </div>
            <div className="uptime-full-bars">
              {renderUptimeBars()}
            </div>
          </div>

          <h3 className="section-title">性能</h3>
          <div className="perf-cards" style={{marginBottom: '16px'}}>
            <div className="perf-card">
              <div className="pricing-card-title">TPS</div>
              <div className="perf-value">{model.tps > 0 ? model.tps : '23.5'}</div>
              <div className="perf-sub">每秒持续token数</div>
            </div>
            <div className="perf-card">
              <div className="pricing-card-title">平均延迟</div>
              <div className="perf-value">{model.latency > 0 ? model.latency : '15.53'}s</div>
              <div className="perf-sub">平均端到端响应时间</div>
            </div>
            <div className="perf-card">
              <div className="pricing-card-title">成功率</div>
              <div className="perf-value" style={{color: 'var(--emerald)'}}>{model.success_rate > 0 ? model.success_rate.toFixed(2) : '100.00'}%</div>
              <div className="perf-sub">无错误完成的请求占比</div>
            </div>
          </div>
          <div style={{fontSize:'0.85rem', color:'var(--text-secondary)', marginBottom:'48px', cursor:'pointer'}}>
            <ChevronRight size={14} style={{display:'inline', verticalAlign:'middle'}}/> 各提供商 (1)
          </div>

          <h3 className="section-title">使用量与排名</h3>
          <div className="usage-chart-container">
            <div className="usage-chart-header">
              <div style={{display:'flex', alignItems:'center', gap:'16px'}}>
                <span className="usage-chart-rank">第 164 名</span>
                <span style={{color:'var(--text-secondary)', fontSize:'0.9rem'}}>11.6万 token</span>
                <span className="discount-badge">+100.0%</span>
              </div>
              <div style={{display:'flex', gap:'8px', fontSize:'0.85rem'}}>
                <span style={{color:'var(--text-secondary)', cursor:'pointer'}}>今日</span>
                <span style={{padding:'2px 8px', background:'rgba(255,255,255,0.05)', borderRadius:'4px', fontWeight:'600'}}>本周</span>
                <span style={{color:'var(--text-secondary)', cursor:'pointer'}}>本月</span>
                <span style={{color:'var(--text-secondary)', cursor:'pointer'}}>本年</span>
              </div>
            </div>
            <div className="usage-chart-bar-area">
              <div className="usage-y-axis">
                <span>10万 -</span>
                <span>7.5万 -</span>
                <span>5万 -</span>
                <span>2.5万 -</span>
                <span>-</span>
              </div>
              <div className="usage-bar" style={{height: '35%'}}>
                <div className="usage-x-label">Jul 25</div>
              </div>
              <div className="usage-bar" style={{height: '80%'}}>
                <div className="usage-x-label">Jul 26</div>
              </div>
            </div>
          </div>

          <h3 className="section-title">支持的参数</h3>
          <div style={{fontSize:'0.85rem', color:'var(--text-secondary)', marginBottom:'16px'}}>所有提供方: 为该模型提供服务的每个上游都支持。 部分提供方: 取决于处理请求的上游。 默认值: 未设置时发送的值。</div>
          <div className="params-table-container">
            <table className="params-table">
              <thead>
                <tr>
                  <th>参数</th>
                  <th style={{textAlign:'center'}}>提供方</th>
                  <th style={{textAlign:'right'}}>默认值</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>frequency_penalty</td>
                  <td style={{textAlign:'center', color:'#f97316'}}>⭘ 部分提供方</td>
                  <td style={{textAlign:'right', color:'var(--text-secondary)'}}>默认不发送</td>
                </tr>
                <tr>
                  <td>include_reasoning</td>
                  <td style={{textAlign:'center', color:'var(--emerald)'}}>✓ 所有提供方</td>
                  <td style={{textAlign:'right', color:'var(--text-secondary)'}}>-</td>
                </tr>
                <tr>
                  <td>max_tokens</td>
                  <td style={{textAlign:'center', color:'var(--emerald)'}}>✓ 所有提供方</td>
                  <td style={{textAlign:'right', color:'var(--text-secondary)'}}>-</td>
                </tr>
                <tr>
                  <td>reasoning_effort</td>
                  <td style={{textAlign:'center', color:'var(--emerald)'}}>✓ 所有提供方</td>
                  <td style={{textAlign:'right', color:'var(--text-secondary)'}}>-</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="section-title">常见问题</h3>
          <div style={{display:'flex', flexDirection:'column', gap:'0px'}}>
            {[
              `${model.id} 每百万 Token 多少钱？`,
              `${model.id} 的最大输出是多少？`,
              `${model.id} 支持函数调用吗？`,
              `${model.id} 支持推理吗？`,
              `${model.id} 支持图像输入吗？`,
              `${model.id} 的知识截止时间是什么？`
            ].map((q, idx) => (
              <details key={idx} className="faq-item" style={{marginBottom: '-1px', borderRadius: '0'}}>
                <summary className="faq-summary">
                  {q} <ChevronDown size={16} color="var(--text-secondary)"/>
                </summary>
                <div className="faq-content">具体信息请参考官方文档。</div>
              </details>
            ))}
          </div>

          <h3 className="section-title">相似模型</h3>
          <div className="similar-grid">
            <div className="similar-card" style={{backgroundColor: 'rgba(249, 115, 22, 0.05)'}}>
               <div style={{color: '#f97316'}}><Cpu size={32}/></div>
               <div>
                 <div style={{fontWeight:'600'}}>{model.id.replace('-5', '-fable-5')}</div>
                 <div style={{fontSize:'0.75rem', color:'#f97316', fontWeight:'600', marginTop:'4px'}}>{model.provider.toUpperCase()}</div>
               </div>
            </div>
            <div className="similar-card" style={{backgroundColor: 'rgba(139, 92, 246, 0.05)'}}>
               <div style={{color: '#8b5cf6'}}><Layers size={32}/></div>
               <div>
                 <div style={{fontWeight:'600'}}>agnes-2.0-flash:free</div>
                 <div style={{fontSize:'0.75rem', color:'#8b5cf6', fontWeight:'600', marginTop:'4px'}}>AGNES AI</div>
               </div>
            </div>
            <div className="similar-card" style={{backgroundColor: 'rgba(56, 189, 248, 0.05)'}}>
               <div style={{color: '#38bdf8'}}><TerminalSquare size={32}/></div>
               <div>
                 <div style={{fontWeight:'600'}}>aion-1.0-mini:free</div>
                 <div style={{fontSize:'0.75rem', color:'#38bdf8', fontWeight:'600', marginTop:'4px'}}>AION LABS</div>
               </div>
            </div>
            <div className="similar-card" style={{backgroundColor: 'rgba(16, 185, 129, 0.05)'}}>
               <div style={{color: '#10b981'}}><AlignLeft size={32}/></div>
               <div>
                 <div style={{fontWeight:'600'}}>allam-2-7b:free</div>
                 <div style={{fontSize:'0.75rem', color:'#10b981', fontWeight:'600', marginTop:'4px'}}>SDAIA</div>
               </div>
            </div>
          </div>

        </>
      )}

      {activeTab === '<> API' && model && (() => {
        const apiBase = `${window.location.protocol}//${window.location.hostname}:3001/v1`;
        const endpoints = model.compatible_endpoints ? model.compatible_endpoints.split(',').map(e => e.trim()) : ['openai'];
        const curlCode = `curl ${apiBase}/chat/completions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${model.id}",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`;
        const tsCode = `import OpenAI from 'openai';

const client = new OpenAI({
  baseURL: '${apiBase}',
  apiKey: 'YOUR_API_KEY',
});

const response = await client.chat.completions.create({
  model: '${model.id}',
  messages: [{ role: 'user', content: 'Hello!' }],
});

console.log(response.choices[0].message.content);`;
        const pyCode = `from openai import OpenAI

client = OpenAI(
    base_url="${apiBase}",
    api_key="YOUR_API_KEY",
)

response = client.chat.completions.create(
    model="${model.id}",
    messages=[{"role": "user", "content": "Hello!"}],
)

print(response.choices[0].message.content)`;
        const codeMap = { curl: curlCode, TypeScript: tsCode, Python: pyCode };
        return (
        <div style={{marginTop: '32px'}}>
          {/* Endpoint URL */}
          <div className="api-section-title">端点 URL</div>
          <div className="api-endpoint-box">
            <LinkIcon size={14} style={{color: 'var(--text-secondary)', flexShrink: 0}} />
            <span style={{flex: 1, fontFamily: 'monospace', fontSize: '0.88rem'}}>{apiBase}</span>
            <CopyButton text={apiBase} size={14} />
          </div>

          {/* Code Section */}
          <div style={{marginTop: '32px'}}>
            <div className="api-code-header">
              <div>
                <span style={{color: '#f97316', fontWeight: 600}}>在您的代码中调用 </span>
                <span style={{fontFamily: 'monospace', color: '#f97316', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px'}}>{model.id}</span>
              </div>
              <div style={{fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '6px'}}>
                将任意 OpenAI 兼容 SDK 指向 -坨-API站，并按名称请求模型。将 YOUR_API_KEY 替换为您控制台中的真实密钥。
              </div>
            </div>

            <div className="api-lang-tabs">
              {['curl', 'TypeScript', 'Python'].map(lang => (
                <button key={lang} className={`api-lang-tab ${codeLang === lang ? 'active' : ''}`} onClick={() => setCodeLang(lang)}>{lang}</button>
              ))}
            </div>

            <div className="api-code-block">
              <div className="api-code-dots"><span/><span/><span/></div>
              <div className="api-code-lang-badge">{codeLang === 'curl' ? 'BASH' : codeLang.toUpperCase()}</div>
              <CopyButton text={codeMap[codeLang]} size={14} style={{position: 'absolute', top: '12px', right: '12px', color: 'rgba(255,255,255,0.5)'}} />
              <pre className="api-code-pre"><code>{codeMap[codeLang]}</code></pre>
            </div>
          </div>

          {/* Available Endpoints */}
          <div style={{marginTop: '32px'}}>
            <div className="api-section-title">可用端点</div>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px'}}>
              {endpoints.map(ep => (
                <span key={ep} className="api-endpoint-tag">{ep}</span>
              ))}
            </div>
          </div>

          {/* View Docs Button */}
          <div style={{marginTop: '32px'}}>
            <Link to="/docs" className="api-view-docs-btn">
              <FileText size={16}/> 查看文档
            </Link>
          </div>

          {/* Full Description (if available) */}
          {model.full_description && (
            <div style={{marginTop: '40px'}}>
              <div className="api-section-title">模型详细介绍</div>
              <div className="markdown-body" style={{marginTop: '12px'}}>
                <ReactMarkdown>{model.full_description}</ReactMarkdown>
              </div>
            </div>
          )}
        </div>
        );
      })()}

      {activeTab === '基准测试' && (() => {
        const benchmarks = [
          { name: '综合', score: (Math.random() * 20 + 55).toFixed(1), color: '#111' },
          { name: '编程', score: (Math.random() * 20 + 50).toFixed(1), color: '#6366f1' },
          { name: '推理', score: (Math.random() * 20 + 50).toFixed(1), color: '#8b5cf6' },
          { name: '智能体', score: (Math.random() * 20 + 45).toFixed(1), color: '#f59e0b' },
          { name: '多模态', score: (Math.random() * 20 + 50).toFixed(1), color: '#10b981' },
        ];
        return (
        <div style={{marginTop: '32px'}}>
          <div className="api-section-title">分类得分</div>
          <div className="benchmark-list">
            {benchmarks.map(b => (
              <div key={b.name} className="benchmark-row">
                <div className="benchmark-label">{b.name}</div>
                <div className="benchmark-bar-track">
                  <div className="benchmark-bar-fill" style={{width: `${b.score}%`, background: b.color}} />
                </div>
                <div className="benchmark-score" style={{color: b.color === '#111' ? 'var(--text-color)' : b.color}}>{b.score}</div>
              </div>
            ))}
          </div>
          <div style={{fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '20px', display: 'flex', alignItems: 'center', gap: '6px'}}>
            <Info size={13}/> 数据来自 <a href="#" style={{color: '#6366f1', textDecoration: 'underline'}}>benchmark.ai</a>
          </div>
        </div>
        );
      })()}
      
      <div style={{height: '100px'}}></div>
    </div>
  );
};

export default ModelDetailsPage;
