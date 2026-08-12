import React, { useState, useEffect, useMemo } from 'react';
import { BarChart3, Trophy, MessageSquare } from 'lucide-react';
import './App.css';

const CHART_DATA = [
  { date: 'Jul 19', total: 11.2, segments: [{ color: '#d927c8', val: 3.5, label: 'gpt-5.6-sol' }, { color: '#09b8f5', val: 1.2, label: 'hy3:free' }, { color: '#f55731', val: 0.5, label: 'deepseek' }, { color: '#27d963', val: 0.8, label: 'gemini' }, { color: '#d9ab27', val: 1.5, label: 'claude' }, { color: '#f53148', val: 1.2, label: 'grok' }, { color: '#1ba5d6', val: 2.5, label: 'other' }] },
  { date: 'Jul 20', total: 10.5, segments: [{ color: '#d9ab27', val: 0.2, label: 'claude' }, { color: '#d927c8', val: 3.3, label: 'gpt-5.6-sol' }, { color: '#09b8f5', val: 2.2, label: 'hy3:free' }, { color: '#f55731', val: 0.6, label: 'deepseek' }, { color: '#27d963', val: 0.3, label: 'gemini' }, { color: '#f53148', val: 0.5, label: 'grok' }, { color: '#1ba5d6', val: 3.4, label: 'other' }] },
  { date: 'Jul 21', total: 12.0, segments: [{ color: '#d9ab27', val: 1.1, label: 'claude' }, { color: '#09b8f5', val: 2.1, label: 'hy3:free' }, { color: '#f55731', val: 0.5, label: 'deepseek' }, { color: '#d927c8', val: 4.2, label: 'gpt-5.6-sol' }, { color: '#f53148', val: 0.3, label: 'grok' }, { color: '#1ba5d6', val: 3.8, label: 'other' }] },
  { date: 'Jul 22', total: 8.5, segments: [{ color: '#d9ab27', val: 0.5, label: 'claude' }, { color: '#f53148', val: 1.4, label: 'grok' }, { color: '#09b8f5', val: 1.2, label: 'hy3:free' }, { color: '#d927c8', val: 1.1, label: 'gpt-5.6-sol' }, { color: '#27d963', val: 0.3, label: 'gemini' }, { color: '#f55731', val: 0.2, label: 'deepseek' }, { color: '#1ba5d6', val: 3.8, label: 'other' }] },
  { date: 'Jul 23', total: 10.8, segments: [{ color: '#d9ab27', val: 1.0, label: 'claude' }, { color: '#f53148', val: 1.2, label: 'grok' }, { color: '#27d963', val: 0.8, label: 'gemini' }, { color: '#09b8f5', val: 0.6, label: 'hy3:free' }, { color: '#f55731', val: 0.4, label: 'deepseek' }, { color: '#d9ab27', val: 0.7, label: 'claude2' }, { color: '#d927c8', val: 0.6, label: 'gpt-5.6-sol' }, { color: '#1ba5d6', val: 5.5, label: 'other' }] },
  { date: 'Jul 24', total: 9.5, segments: [{ color: '#d9ab27', val: 0.8, label: 'claude' }, { color: '#f53148', val: 0.9, label: 'grok' }, { color: '#27d963', val: 1.2, label: 'gemini' }, { color: '#09b8f5', val: 0.5, label: 'hy3:free' }, { color: '#f55731', val: 0.4, label: 'deepseek' }, { color: '#d9ab27', val: 0.8, label: 'claude2' }, { color: '#d927c8', val: 1.2, label: 'gpt-5.6-sol' }, { color: '#1ba5d6', val: 3.7, label: 'other' }] },
  { date: 'Jul 25', total: 12.5, segments: [{ color: '#d9ab27', val: 1.2, label: 'claude' }, { color: '#f53148', val: 0.5, label: 'grok' }, { color: '#27d963', val: 1.8, label: 'gemini' }, { color: '#09b8f5', val: 0.6, label: 'hy3:free' }, { color: '#d9ab27', val: 0.9, label: 'claude2' }, { color: '#f55731', val: 0.3, label: 'deepseek' }, { color: '#d927c8', val: 0.4, label: 'gpt-5.6-sol' }, { color: '#1ba5d6', val: 6.8, label: 'other' }] },
  { date: 'Jul 26', total: 2.8, segments: [{ color: '#f53148', val: 0.2, label: 'grok' }, { color: '#27d963', val: 0.8, label: 'gemini' }, { color: '#09b8f5', val: 0.4, label: 'hy3:free' }, { color: '#d9ab27', val: 0.3, label: 'claude' }, { color: '#1ba5d6', val: 1.1, label: 'other' }] },
];

// List is now fetched from backend

const getProviderIcon = (provider) => {
  switch(provider) {
    case 'Anthropic': return <span style={{fontWeight:'bold', letterSpacing:'-1px'}}>A|</span>;
    case 'Google': return <span style={{fontWeight:'bold', fontSize:'18px'}}>G</span>;
    case 'OpenAI': return <span style={{fontSize:'18px', transform:'rotate(45deg)', display:'inline-block'}}>✿</span>;
    case 'xAI': return <span style={{fontWeight:'bold', fontSize:'16px', letterSpacing:'-1px'}}>xl</span>;
    case 'Tencent': return <span style={{fontWeight:'bold', fontSize:'16px'}}>T</span>;
    case 'DeepSeek': return <span style={{fontWeight:'bold', fontSize:'16px'}}>D</span>;
    case 'Meta': return <span style={{fontWeight:'bold', fontSize:'16px'}}>∞</span>;
    default: return <div style={{width:'14px', height:'14px', borderRadius:'50%', border:'2px solid currentColor'}}/>;
  }
};

const formatValue = (num) => {
  return Number.isInteger(num) ? num : parseFloat(num).toFixed(2);
};

const RankingsPage = () => {
  const [activeTab, setActiveTab] = useState('本周');
  const [rankingsList, setRankingsList] = useState([]);
  
  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(`http://localhost:3001/api/rankings?t=${Date.now()}`)
      .then(res => res.json())
      .then(data => {
        const mapped = data.map((m, index) => ({
          id: index + 1,
          model: m.id,
          author: m.provider.toLowerCase(),
          provider: m.provider,
          tokens: m.tokens_served ? (m.tokens_served / 100000000).toFixed(2) + '亿' : '0.00亿',
          baseTokens: m.tokens_served ? (m.tokens_served / 100000000) : 0,
          trend: (m.trend_direction === 'positive' ? '+' : '') + m.trend_percentage + '%'
        }));
        setRankingsList(mapped);
      })
      .catch(err => console.error('Error fetching rankings:', err));
  }, []);

  // Memoized data scaling based on activeTab
  const currentData = useMemo(() => {
    let scale = 1;
    let totalText = "82.33";
    let dates = ['Jul 19', 'Jul 20', 'Jul 21', 'Jul 22', 'Jul 23', 'Jul 24', 'Jul 25', 'Jul 26'];
    
    if (activeTab === '今日') { 
      scale = 0.15; totalText = "12.45"; 
      dates = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00']; 
    } else if (activeTab === '本月') { 
      scale = 4.2; totalText = "345.8"; 
      dates = ['Jul 1', 'Jul 5', 'Jul 9', 'Jul 13', 'Jul 17', 'Jul 21', 'Jul 25', 'Jul 29']; 
    } else if (activeTab === '本年') { 
      scale = 45.3; totalText = "3729.5"; 
      dates = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']; 
    }

    const yAxisMax = 14 * scale;

    const chart = CHART_DATA.map((d, i) => ({
      ...d,
      date: dates[i],
      total: d.total * scale,
      segments: d.segments.map(s => ({ ...s, val: s.val * scale }))
    }));

    // Shuffle and scale rankings list for visual variation
    let list = [...rankingsList];
    if (activeTab !== '本周') {
      list = list.sort(() => Math.random() - 0.5).map((item, index) => {
        return {
          ...item,
          id: index + 1,
          tokens: formatValue(item.baseTokens * scale) + '亿'
        };
      });
    }

    return { chart, list, totalText, yAxisMax };
  }, [activeTab, rankingsList]);



  return (
    <div className="models-new-wrapper rankings-bg-override" style={{ padding: '0', background: 'var(--bg-color)', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: '1200px', padding: '40px 24px' }}>
        
        {/* Header */}
        <div className="rankings-uno-header">
          <div className="rankings-uno-suptitle">排行榜</div>
          <h1 className="rankings-uno-title">排行榜</h1>
          <p className="rankings-uno-subtitle">基于实时使用数据，发现平台上最受欢迎的模型与正在崛起的供应商。</p>
          <a href="#" className="rankings-uno-discord">
            <MessageSquare size={14} /> 在 Discord 上讨论模型表现
          </a>
        </div>

        {/* Time Tabs */}
        <div className="rankings-uno-tabs">
          {['今日', '本周', '本月', '本年'].map(tab => (
            <div 
              key={tab} 
              className={`rankings-uno-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </div>
          ))}
        </div>

        {/* Chart Section */}
        <div className="rankings-uno-chart-card">
          <div className="chart-header">
            <div className="chart-title-box">
              <h3><BarChart3 size={18} /> 热门模型</h3>
              <p>过去几周内各模型的周词元用量</p>
            </div>
            <div className="chart-total-box">
              <h2>{currentData.totalText}<span>亿</span></h2>
              <p>词元</p>
            </div>
          </div>

          <div className="chart-body">
            {/* Y-Axis labels and grid lines */}
            <div className="chart-grid">
              <div className="chart-grid-line"><span className="y-label">{formatValue(currentData.yAxisMax)}亿</span></div>
              <div className="chart-grid-line"><span className="y-label">{formatValue(currentData.yAxisMax * 0.75)}亿</span></div>
              <div className="chart-grid-line"><span className="y-label">{formatValue(currentData.yAxisMax * 0.5)}亿</span></div>
              <div className="chart-grid-line"><span className="y-label">{formatValue(currentData.yAxisMax * 0.25)}亿</span></div>
              <div className="chart-grid-line" style={{borderBottom:'none'}}><span className="y-label">0</span></div>
            </div>

            {/* Bars */}
            <div className="chart-bars-container">
              {currentData.chart.map((day, i) => {
                const heightPct = (day.total / currentData.yAxisMax) * 100;
                return (
                  <div key={i} className="chart-bar-group">
                    <div className="chart-bar-stack" style={{ height: `${heightPct}%` }}>
                      {day.segments.map((seg, j) => {
                        const segHeightPct = (seg.val / day.total) * 100;
                        return (
                          <div 
                            key={j} 
                            className="chart-bar-segment" 
                            style={{ height: `${segHeightPct}%`, backgroundColor: seg.color }}
                            title={`${seg.label}: ${formatValue(seg.val)}亿`}
                          />
                        );
                      })}
                    </div>
                    <div className="chart-x-label">{day.date}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* LLM Leaderboard List Section */}
        <div className="rankings-uno-list-section">
          <div className="list-header">
            <h3><Trophy size={18} className="text-yellow" /> LLM 排行榜</h3>
            <p>比较平台上最受欢迎的模型</p>
          </div>
          
          <div className="uno-list-grid">
            {/* Left Column 1-10 */}
            <div className="uno-list-col">
              {currentData.list.slice(0, 10).map((item) => (
                <div key={item.id} className="uno-list-item">
                  <div className="uli-left">
                    <span className="uli-rank">{item.id}.</span>
                    <div className="uli-icon">{getProviderIcon(item.provider)}</div>
                    <div className="uli-name-box">
                      <div className="uli-name">{item.model}</div>
                      <div className="uli-author">作者: {item.author}</div>
                    </div>
                  </div>
                  <div className="uli-right">
                    <div className="uli-tokens">{item.tokens} <span>词元</span></div>
                    <div className={`uli-trend ${item.trend.startsWith('+') ? 'positive' : 'negative'}`}>
                      {item.trend}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column 11-20 */}
            <div className="uno-list-col">
              {currentData.list.slice(10, 20).map((item) => (
                <div key={item.id} className="uno-list-item">
                  <div className="uli-left">
                    <span className="uli-rank">{item.id}.</span>
                    <div className="uli-icon">{getProviderIcon(item.provider)}</div>
                    <div className="uli-name-box">
                      <div className="uli-name">{item.model}</div>
                      <div className="uli-author">作者: {item.author}</div>
                    </div>
                  </div>
                  <div className="uli-right">
                    <div className="uli-tokens">{item.tokens} <span>词元</span></div>
                    <div className={`uli-trend ${item.trend.startsWith('+') ? 'positive' : 'negative'}`}>
                      {item.trend}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RankingsPage;
