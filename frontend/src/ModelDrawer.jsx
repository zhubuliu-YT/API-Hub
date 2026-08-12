import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ExternalLink, MessageSquare, Bell, Copy, Check, Info, Settings2, ShieldCheck, Box, Flame, Cpu, Code } from 'lucide-react';
import CopyButton from './components/CopyButton';
import './ModelDrawer.css';

const ModelDrawer = ({ isOpen, onClose, model }) => {
  const [copied, setCopied] = React.useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!model && !isOpen) return null;

  const handleCopy = () => {
    if (model) {
      navigator.clipboard.writeText(model.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const [isFollowed, setIsFollowed] = React.useState(false);

  useEffect(() => {
    if (!model || !model.id) return;
    const checkFollowStatus = () => {
      try {
        const followed = JSON.parse(localStorage.getItem('followed_models') || '[]');
        setIsFollowed(followed.includes(model.id));
      } catch (e) {
        setIsFollowed(false);
      }
    };

    checkFollowStatus();

    const handleFollowChange = (e) => {
      if (e.detail && e.detail.followed) {
        setIsFollowed(e.detail.followed.includes(model.id));
      } else {
        checkFollowStatus();
      }
    };

    window.addEventListener('followed-models-changed', handleFollowChange);
    return () => {
      window.removeEventListener('followed-models-changed', handleFollowChange);
    };
  }, [model]);

  const handleToggleFollow = (e) => {
    if (e) e.stopPropagation();
    if (!model || !model.id) return;
    try {
      const followed = JSON.parse(localStorage.getItem('followed_models') || '[]');
      let updated;
      let nextStatus;
      if (followed.includes(model.id)) {
        updated = followed.filter(id => id !== model.id);
        nextStatus = false;
        window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: `已取消关注 ${model.id}` } }));
      } else {
        updated = [...followed, model.id];
        nextStatus = true;
        window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: `已关注 ${model.id}` } }));
      }
      localStorage.setItem('followed_models', JSON.stringify(updated));
      setIsFollowed(nextStatus);
      window.dispatchEvent(new CustomEvent('followed-models-changed', { detail: { modelId: model.id, isFollowed: nextStatus, followed: updated } }));
    } catch (err) {
      console.error('Failed to update follow status:', err);
    }
  };

  const handleDetailsClick = () => {
    onClose();
    navigate(`/models/${model.id}`);
  };

  const getProviderIcon = (provider) => {
    switch(provider) {
      case 'Anthropic': return <span style={{fontWeight:'bold', letterSpacing:'-1px', fontSize:'1.2rem'}}>A|</span>;
      case 'Google': return <span style={{fontWeight:'bold', fontSize:'1.2rem'}}>G</span>;
      case 'OpenAI': return <span style={{fontSize:'1.2rem'}}>✿</span>;
      default: return <Cpu size={24}/>;
    }
  };

  // Mock Uptime Data (Green bars)
  const renderUptimeBars = () => {
    const bars = [];
    for (let i = 0; i < 90; i++) {
      const height = Math.random() > 0.95 ? (Math.random() * 30 + 70) : 100;
      bars.push(<div key={i} className="uptime-bar" style={{height: `${height}%`, opacity: height < 100 ? 0.6 : 1}}></div>);
    }
    return bars;
  };

  return (
    <>
      <div className={`drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
      <div className={`drawer-panel ${isOpen ? 'open' : ''}`}>
        
        {model && (
          <>
            <div className="drawer-header">
              <div className="drawer-header-top">
                <div className="drawer-title-group">
                  <div style={{width:'36px', height:'36px', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--card-bg)', borderRadius:'8px', border:'1px solid var(--card-border)'}}>
                    {getProviderIcon(model.provider)}
                  </div>
                  <div>
                    <h2 className="drawer-title">
                      {model.id}
                      <CopyButton text={model.id} size={16} style={{ marginLeft: '8px' }} />
                      {model.is_free === 1 && <span className="free-badge" style={{ marginLeft: '8px' }}>免费</span>}
                      {model.is_free === 0 && <span className="pro-badge" style={{ marginLeft: '8px', backgroundColor: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 600, border: '1px solid rgba(168, 85, 247, 0.2)' }}>PRO</span>}
                    </h2>
                    <div className="drawer-subtitle">{model.provider}</div>
                  </div>
                </div>
                <button onClick={onClose} style={{background:'none', border:'none', color:'var(--text-secondary)', cursor:'pointer', padding:'4px'}}>
                  <X size={20} />
                </button>
              </div>

              <div className="drawer-actions">
                <button className="drawer-btn" onClick={handleDetailsClick}><ExternalLink size={16} /> 查看详情</button>
                <button className="drawer-btn primary" onClick={() => { onClose(); navigate(`/chat?model=${encodeURIComponent(model.id)}`); }}><MessageSquare size={16} /> 对话</button>
                <button 
                  className={`drawer-btn ${isFollowed ? 'followed' : ''}`} 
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

            <div className="drawer-content">
              
              {/* Uptime Section */}
              <div className="drawer-section">
                <div className="drawer-section-title">在线时长</div>
                <div className="drawer-stats-grid">
                  <div className="drawer-stat-card">
                    <div className="drawer-stat-label">在线时长</div>
                    <div className="drawer-stat-value green">{model.uptime_percentage ? model.uptime_percentage.toFixed(2) : '100.00'}%</div>
                    <div className="drawer-stat-desc">至少有一个提供商提供服务的时间占比</div>
                  </div>
                  <div className="drawer-stat-card">
                    <div className="drawer-stat-label">时间范围</div>
                    <div className="drawer-stat-value">24小时</div>
                    <div className="drawer-stat-desc">显示的时间范围</div>
                  </div>
                </div>
                <div className="uptime-container">
                  <div className="uptime-bars">{renderUptimeBars()}</div>
                  <div className="uptime-labels">
                    <span>昨天 16:00</span>
                    <span>今天 16:00</span>
                  </div>
                </div>
              </div>

              {/* Performance Section */}
              <div className="drawer-section">
                <div className="drawer-section-title">性能</div>
                <div className="drawer-stats-grid">
                  <div className="drawer-stat-card">
                    <div className="drawer-stat-label">TPS</div>
                    <div className="drawer-stat-value">{model.tps ? model.tps.toFixed(1) : '23.5'}</div>
                    <div className="drawer-stat-desc">每秒持续 token 数</div>
                  </div>
                  <div className="drawer-stat-card">
                    <div className="drawer-stat-label">平均延迟</div>
                    <div className="drawer-stat-value">{model.latency ? model.latency.toFixed(2) : '15.53'}s</div>
                    <div className="drawer-stat-desc">平均首字响应时间</div>
                  </div>
                  <div className="drawer-stat-card">
                    <div className="drawer-stat-label">成功率</div>
                    <div className="drawer-stat-value green">{model.success_rate ? model.success_rate.toFixed(2) : '100.00'}%</div>
                    <div className="drawer-stat-desc">无错误完成请求占比</div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="drawer-section">
                <div className="drawer-section-title">描述</div>
                <div style={{fontSize:'0.85rem', color:'var(--text-secondary)', lineHeight:'1.6'}}>
                  {model.description || `${model.id} is a leading model from ${model.provider}, optimized for advanced reasoning, coding, and long-context understanding tasks. Highly capable for enterprise and personal applications.`}
                </div>
                
                <div className="drawer-tags">
                  <div className="drawer-tag"><Info size={14}/> {model.context} 上下文</div>
                  {model.tools && <div className="drawer-tag"><Settings2 size={14}/> 工具</div>}
                  <div className="drawer-tag"><ShieldCheck size={14}/> 内容审核</div>
                  {model.type === 'image' && <div className="drawer-tag"><Box size={14}/> 视觉</div>}
                  {model.type === 'embed' && <div className="drawer-tag"><Code size={14}/> 向量化</div>}
                  {model.free && <div className="drawer-tag" style={{color:'var(--emerald)', borderColor:'var(--emerald)'}}><Flame size={14}/> 免费开放</div>}
                </div>
              </div>

              {/* Pricing */}
              <div className="drawer-section">
                <div className="drawer-section-title">价格</div>
                <div className="drawer-pricing-box">
                  <div className="drawer-price-item">
                    <div className="drawer-price-label">输入</div>
                    <div className="drawer-price-value">${model.inPrice !== '-' ? parseFloat(model.inPrice).toFixed(2) : '0.00'}</div>
                    <div className="drawer-price-unit">· 百万 Token</div>
                  </div>
                  <div className="drawer-price-item">
                    <div className="drawer-price-label">输出</div>
                    <div className="drawer-price-value">${model.outPrice !== '-' ? parseFloat(model.outPrice).toFixed(2) : '0.00'}</div>
                    <div className="drawer-price-unit">· 百万 Token</div>
                  </div>
                </div>
              </div>

              {/* Parameters */}
              <div className="drawer-section">
                <div className="drawer-section-title">支持的参数</div>
                <div style={{fontSize:'0.75rem', color:'var(--text-secondary)', marginBottom:'8px'}}>
                  所有提供方: 为该模型提供服务的每个上游都支持。
                </div>
                <table className="params-table">
                  <thead>
                    <tr>
                      <th>参数</th>
                      <th>提供方</th>
                      <th>默认值</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>frequency_penalty</td>
                      <td><span className="param-unsupported">○ 部分提供方</span></td>
                      <td>默认不发送</td>
                    </tr>
                    <tr>
                      <td>max_tokens</td>
                      <td><span className="param-supported"><Check size={14}/> 所有提供方</span></td>
                      <td>-</td>
                    </tr>
                    <tr>
                      <td>temperature</td>
                      <td><span className="param-unsupported">○ 部分提供方</span></td>
                      <td>默认不发送</td>
                    </tr>
                    {model.tools && (
                      <tr>
                        <td>tools</td>
                        <td><span className="param-supported"><Check size={14}/> 所有提供方</span></td>
                        <td>-</td>
                      </tr>
                    )}
                    <tr>
                      <td>top_p</td>
                      <td><span className="param-unsupported">○ 部分提供方</span></td>
                      <td>默认不发送</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* API Endpoints */}
              {model.api_endpoint && (
                <div className="drawer-section">
                  <div className="drawer-section-title">API 端点</div>
                  <div style={{border: '1px solid var(--card-border)', borderRadius: '4px', padding: '16px'}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px'}}>
                      <div style={{width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--emerald)'}}></div>
                      <span style={{fontWeight: '600', fontSize: '0.9rem'}}>{model.provider.toLowerCase()}</span>
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                      <code style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>
                        {model.api_endpoint}
                      </code>
                      <CopyButton text={model.api_endpoint} size={14} />
                    </div>
                  </div>
                </div>
              )}

            </div>
          </>
        )}
      </div>
    </>
  );
};

export default ModelDrawer;
