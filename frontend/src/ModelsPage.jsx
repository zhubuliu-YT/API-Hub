import React, { useState, useEffect, useMemo } from 'react';
import { Search, SlidersHorizontal, ChevronDown, Check, LayoutGrid, List, X, Cpu, MoreHorizontal, ArrowUpDown } from 'lucide-react';
import ModelDrawer from './ModelDrawer';
import './ModelsPage.css';

const getProviderIcon = (provider) => {
  switch(provider) {
    case 'Anthropic': return <span style={{fontWeight:'900', letterSpacing:'-1px', fontSize:'1.2rem', fontFamily:'sans-serif'}}>A|</span>;
    case 'Google': return <span style={{fontWeight:'900', fontSize:'1.2rem', fontFamily:'sans-serif'}}>G</span>;
    case 'OpenAI': return <span style={{fontSize:'1.2rem'}}>✿</span>;
    default: return <Cpu size={20}/>;
  }
};

const formatContext = (num) => {
  if (!num) return '-';
  if (num >= 1000000) return (num / 1000000).toFixed(num % 1000000 === 0 ? 0 : 1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(num % 1000 === 0 ? 0 : 1) + 'K';
  return num;
};

const ModelsPage = () => {
  const [allModels, setAllModels] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedModel, setSelectedModel] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Filters State
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [sidebarTypes, setSidebarTypes] = useState({
    text: false,
    image: false,
    file: false,
    audio: false,
    video: false,
    embed: false
  });
  
  const [sidebarTools, setSidebarTools] = useState({
    function_calling: false
  });

  const [contextLength, setContextLength] = useState(0); // 0 means any
  const [promptPrice, setPromptPrice] = useState(50); // up to 50, 50 means any
  const [outputPrice, setOutputPrice] = useState(100); // up to 100, 100 means any
  
  const [selectedProviders, setSelectedProviders] = useState({});
  const [expandedSections, setExpandedSections] = useState({
    series: false,
    category: false,
    params: false,
    provider: false
  });
  const toggleSection = (key) => setExpandedSections(prev => ({...prev, [key]: !prev[key]}));

  useEffect(() => {
    fetch('http://localhost:3001/api/models')
      .then(res => res.json())
      .then(data => {
        setAllModels(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoading(false);
      });
  }, []);

  const uniqueProviders = useMemo(() => {
    return Array.from(new Set(allModels.map(m => m.provider).filter(Boolean))).sort();
  }, [allModels]);

  const openDrawer = (model) => {
    setSelectedModel(model);
    setIsDrawerOpen(true);
  };

  const handleSidebarTypeChange = (type) => {
    setSidebarTypes(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const handleResetFilters = () => {
    setActiveTab('all');
    setSearchQuery('');
    setSidebarTypes({ text: false, image: false, file: false, audio: false, video: false, embed: false });
    setSidebarTools({ function_calling: false });
    setContextLength(0);
    setPromptPrice(50);
    setOutputPrice(100);
    setSelectedProviders({});
  };

  // Compute filtered models
  const filteredModels = useMemo(() => {
    return allModels.filter(model => {
      // 1. Search Query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const idMatch = model.id?.toLowerCase().includes(query);
        const nameMatch = model.name?.toLowerCase().includes(query);
        const providerMatch = model.provider?.toLowerCase().includes(query);
        if (!idMatch && !nameMatch && !providerMatch) return false;
      }

      // 2. Top Tab (type)
      if (activeTab !== 'all') {
        if (model.type !== activeTab) return false;
      }

      // 3. Sidebar Types (if any checked, must match one of them)
      const hasCheckedSidebarType = Object.values(sidebarTypes).some(v => v);
      if (hasCheckedSidebarType) {
        if (!sidebarTypes[model.type]) return false;
      }

      // 4. Sidebar Tools
      if (sidebarTools.function_calling) {
        if (!model.supports_tools) return false;
      }

      // 5. Context Length
      if (contextLength > 0) {
        // Logarithmic scale mapping for context length slider (simplified)
        // Let's say slider 0-100 maps to 0 - 2M
        const minContext = (contextLength / 100) * 2000000;
        if (model.context_length < minContext) return false;
      }

      // 6. Prompt Price
      if (promptPrice < 50) {
        if (model.pricing_input > promptPrice) return false;
      }

      // 7. Output Price
      if (outputPrice < 100) {
        if (model.pricing_output > outputPrice) return false;
      }

      // 8. Provider
      const hasCheckedProvider = Object.values(selectedProviders).some(v => v);
      if (hasCheckedProvider) {
        if (!selectedProviders[model.provider]) return false;
      }

      return true;
    });
  }, [allModels, searchQuery, activeTab, sidebarTypes, sidebarTools, contextLength, promptPrice, outputPrice, selectedProviders]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (Object.values(sidebarTypes).some(v => v)) count++;
    if (sidebarTools.function_calling) count++;
    if (contextLength > 0) count++;
    if (promptPrice < 50) count++;
    if (outputPrice < 100) count++;
    if (Object.values(selectedProviders).some(v => v)) count++;
    return count;
  }, [sidebarTypes, sidebarTools, contextLength, promptPrice, outputPrice, selectedProviders]);

  const getCountByType = (type) => allModels.filter(m => m.type === type).length;

  const renderPriceCell = (current, original) => {
    if (current === 0 && original === 0) return <span>-</span>;
    
    let discountStr = null;
    if (original > current && original > 0) {
      discountStr = Math.round(((original - current) / original) * 100) + '% 优惠';
    }

    return (
      <div className="table-price-cell">
        <span className="table-price-current">${current.toFixed(2)}</span>
        {(original > 0 || discountStr) && (
          <div className="table-price-original-row">
            {original > 0 && <span className="table-price-original">${original.toFixed(2)}</span>}
            {discountStr && <span className="table-discount-badge">{discountStr}</span>}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="models-page-container">
      
      {/* Sidebar */}
      <div className="models-sidebar">
        <div className="sidebar-header">
          <span>筛选</span>
          <span className="sidebar-reset" onClick={handleResetFilters}>重置 <X size={14}/></span>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title">
            <span>输入模态</span>
            <ChevronDown size={16} color="#9ca3af"/>
          </div>
          <label className="sidebar-checkbox">
            <input type="checkbox" checked={sidebarTypes.text} onChange={() => handleSidebarTypeChange('text')} /> 文本
          </label>
          <label className="sidebar-checkbox">
            <input type="checkbox" checked={sidebarTypes.image} onChange={() => handleSidebarTypeChange('image')} /> 图像
          </label>
          <label className="sidebar-checkbox">
            <input type="checkbox" checked={sidebarTypes.file} onChange={() => handleSidebarTypeChange('file')} /> 文件
          </label>
          <label className="sidebar-checkbox">
            <input type="checkbox" checked={sidebarTypes.audio} onChange={() => handleSidebarTypeChange('audio')} /> 音频
          </label>
          <label className="sidebar-checkbox">
            <input type="checkbox" checked={sidebarTypes.video} onChange={() => handleSidebarTypeChange('video')} /> 视频
          </label>
          <label className="sidebar-checkbox">
            <input type="checkbox" checked={sidebarTypes.embed} onChange={() => handleSidebarTypeChange('embed')} /> 嵌入
          </label>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title">
            <span>工具</span>
            <ChevronDown size={16} color="#9ca3af"/>
          </div>
          <label className="sidebar-checkbox">
            <input type="checkbox" checked={sidebarTools.function_calling} onChange={(e) => setSidebarTools({function_calling: e.target.checked})} /> 函数调用
          </label>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title">
            <span>模型时长</span>
            <ChevronDown size={16} color="#9ca3af"/>
          </div>
          <div className="sidebar-slider-container">
            <input type="range" min="0" max="100" className="custom-range" value={contextLength} onChange={(e) => setContextLength(Number(e.target.value))} />
            <div className="slider-inputs">
              <span style={{fontSize:'0.8rem', color:'#9ca3af'}}>任意</span>
              <span style={{fontSize:'0.8rem', color:'#9ca3af'}}>任意</span>
            </div>
            {contextLength > 0 && <div style={{fontSize: '0.8rem', color:'#111827', fontWeight:'600', textAlign:'center', marginTop:'4px'}}>当前: {formatContext((contextLength / 100) * 2000000)}</div>}
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title">
            <span>提示词价格上限 ($)</span>
            <ChevronDown size={16} color="#9ca3af"/>
          </div>
          <div className="sidebar-slider-container">
            <input type="range" min="0" max="50" step="0.5" className="custom-range" value={promptPrice} onChange={(e) => setPromptPrice(Number(e.target.value))} />
            <div className="slider-inputs" style={{marginTop:'8px'}}>
              <div className="slider-input">$0</div>
              <div className="slider-input" style={{textAlign:'right', border:'none', background:'transparent', fontWeight: promptPrice < 50 ? '600' : 'normal', color: promptPrice < 50 ? '#111827' : '#9ca3af'}}>
                {promptPrice === 50 ? '任意' : `$${promptPrice.toFixed(2)}`}
              </div>
            </div>
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title">
            <span>输出价格上限 ($)</span>
            <ChevronDown size={16} color="#9ca3af"/>
          </div>
          <div className="sidebar-slider-container">
            <input type="range" min="0" max="100" step="1" className="custom-range" value={outputPrice} onChange={(e) => setOutputPrice(Number(e.target.value))} />
            <div className="slider-inputs" style={{marginTop:'8px'}}>
              <div className="slider-input">$0</div>
              <div className="slider-input" style={{textAlign:'right', border:'none', background:'transparent', fontWeight: outputPrice < 100 ? '600' : 'normal', color: outputPrice < 100 ? '#111827' : '#9ca3af'}}>
                {outputPrice === 100 ? '任意' : `$${outputPrice.toFixed(2)}`}
              </div>
            </div>
          </div>
          <div className="sidebar-section">
          <div className="sidebar-section-title" onClick={() => toggleSection('series')} style={{cursor:'pointer'}}>
            <span>系列</span>
            <ChevronDown size={16} color="#9ca3af" style={{transform: expandedSections.series ? 'rotate(180deg)' : 'none', transition: '0.2s'}}/>
          </div>
          {expandedSections.series && (
            <div style={{marginTop: '12px'}}>
              <label className="sidebar-checkbox"><input type="checkbox"/> GPT</label>
              <label className="sidebar-checkbox"><input type="checkbox"/> Claude</label>
              <label className="sidebar-checkbox"><input type="checkbox"/> Gemini</label>
              <label className="sidebar-checkbox"><input type="checkbox"/> Llama</label>
            </div>
          )}
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title" onClick={() => toggleSection('category')} style={{cursor:'pointer'}}>
            <span>类别</span>
            <ChevronDown size={16} color="#9ca3af" style={{transform: expandedSections.category ? 'rotate(180deg)' : 'none', transition: '0.2s'}}/>
          </div>
          {expandedSections.category && (
            <div style={{marginTop: '12px'}}>
              <label className="sidebar-checkbox"><input type="checkbox"/> 推荐</label>
              <label className="sidebar-checkbox"><input type="checkbox"/> 开源</label>
              <label className="sidebar-checkbox"><input type="checkbox"/> 闭源</label>
            </div>
          )}
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title" onClick={() => toggleSection('params')} style={{cursor:'pointer'}}>
            <span>支持的参数</span>
            <ChevronDown size={16} color="#9ca3af" style={{transform: expandedSections.params ? 'rotate(180deg)' : 'none', transition: '0.2s'}}/>
          </div>
          {expandedSections.params && (
            <div style={{marginTop: '12px'}}>
              <label className="sidebar-checkbox"><input type="checkbox" checked={sidebarTools.function_calling} onChange={(e) => setSidebarTools({function_calling: e.target.checked})} /> 函数调用 (Function Calling)</label>
              <label className="sidebar-checkbox"><input type="checkbox"/> JSON Mode</label>
              <label className="sidebar-checkbox"><input type="checkbox"/> 视觉识别 (Vision)</label>
            </div>
          )}
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title" onClick={() => toggleSection('provider')} style={{cursor:'pointer'}}>
            <span>供应商</span>
            <ChevronDown size={16} color="#9ca3af" style={{transform: expandedSections.provider ? 'rotate(180deg)' : 'none', transition: '0.2s'}}/>
          </div>
          {expandedSections.provider && (
            <div style={{marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '200px', overflowY: 'auto'}}>
              {uniqueProviders.map(p => (
                <label key={p} className="sidebar-checkbox">
                  <input type="checkbox" checked={!!selectedProviders[p]} onChange={(e) => setSelectedProviders(prev => ({...prev, [p]: e.target.checked}))} /> {p}
                </label>
              ))}
            </div>
          )}
        </div>

      </div>

      </div>

      {/* Main Content */}
      <div className="models-main">
        <h1 style={{fontSize:'1.5rem', fontWeight:'600', marginBottom:'24px', color:'#111827'}}>模型库</h1>
        
        <div className="models-topbar">
          <div className="models-tabs">
            <div className={`models-tab ${activeTab === 'all' ? 'active' : ''}`} onClick={() => setActiveTab('all')}>
              <LayoutGrid size={16}/> 全部 <span className="models-tab-count">{allModels.length}</span>
            </div>
            <div className={`models-tab ${activeTab === 'text' ? 'active' : ''}`} onClick={() => setActiveTab('text')}>
              <span style={{fontWeight:'bold', fontSize:'1.1rem'}}>T</span> 文本 <span className="models-tab-count">{getCountByType('text')}</span>
            </div>
            <div className={`models-tab ${activeTab === 'image' ? 'active' : ''}`} onClick={() => setActiveTab('image')}>
              <List size={16}/> 图像 <span className="models-tab-count">{getCountByType('image')}</span>
            </div>
            <div className={`models-tab ${activeTab === 'audio' ? 'active' : ''}`} onClick={() => setActiveTab('audio')}>
              音频 <span className="models-tab-count">{getCountByType('audio')}</span>
            </div>
            <div className={`models-tab ${activeTab === 'video' ? 'active' : ''}`} onClick={() => setActiveTab('video')}>
              视频 <span className="models-tab-count">{getCountByType('video')}</span>
            </div>
            <div className={`models-tab ${activeTab === 'embed' ? 'active' : ''}`} onClick={() => setActiveTab('embed')}>
              嵌入 <span className="models-tab-count">{getCountByType('embed')}</span>
            </div>
          </div>
          
          <div className="models-actions">
            <button className="models-btn" onClick={handleResetFilters} style={{background: activeFilterCount > 0 ? '#111827' : '#ffffff', color: activeFilterCount > 0 ? 'white' : '#374151', border: activeFilterCount > 0 ? 'none' : '1px solid #d1d5db'}}>
              <SlidersHorizontal size={14}/> 重置 {activeFilterCount > 0 ? activeFilterCount : ''}
            </button>
            <div className="models-search">
              <Search size={16} color="#9ca3af"/>
              <input type="text" placeholder="搜索模型..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
            <button className="models-btn">对比</button>
            <button className="models-btn"><ArrowUpDown size={14}/> 最新</button>
            <button className="models-btn"><List size={16}/></button>
          </div>
        </div>

        <div className="models-table-wrapper">
          <table className="models-table">
            <thead>
              <tr>
                <th style={{width: '25%'}}>模型 <ArrowUpDown size={12} className="sort-icon"/></th>
                <th style={{textAlign: 'right'}}>每周 Token <ArrowUpDown size={12} className="sort-icon"/></th>
                <th style={{textAlign: 'right'}}>输入 <ArrowUpDown size={12} className="sort-icon"/></th>
                <th style={{textAlign: 'right'}}>输出 <ArrowUpDown size={12} className="sort-icon"/></th>
                <th style={{textAlign: 'right'}}>上下文 <ArrowUpDown size={12} className="sort-icon"/></th>
                <th style={{textAlign: 'right'}}>发布日期 <ArrowUpDown size={12} className="sort-icon"/></th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan="7" style={{textAlign:'center', padding:'40px'}}>加载中...</td></tr>
              ) : filteredModels.length === 0 ? (
                <tr><td colSpan="7" style={{textAlign:'center', padding:'40px', color:'#6b7280'}}>未找到符合条件的模型</td></tr>
              ) : (
                filteredModels.map(model => (
                  <tr key={model.id} onClick={() => openDrawer(model)}>
                    <td>
                      <div className="table-model-name">
                        <div className="table-provider-icon">
                          {getProviderIcon(model.provider)}
                        </div>
                        {model.name || model.id}
                        {model.is_free === 1 && <span className="free-badge">免费</span>}
                        {model.is_free === 0 && <span className="pro-badge">PRO</span>}
                      </div>
                    </td>
                    <td style={{textAlign: 'right'}} className="table-weekly">{model.weekly_tokens || '-'}</td>
                    <td style={{textAlign: 'right', display: 'flex', justifyContent: 'flex-end'}}>
                      {renderPriceCell(model.pricing_input, model.original_pricing_input)}
                    </td>
                    <td style={{textAlign: 'right'}}>
                      <div style={{display: 'flex', justifyContent: 'flex-end'}}>
                        {renderPriceCell(model.pricing_output, model.original_pricing_output)}
                      </div>
                    </td>
                    <td style={{textAlign: 'right'}} className="table-context">{formatContext(model.context_length)}</td>
                    <td style={{textAlign: 'right'}} className="table-date">{model.release_date || '-'}</td>
                    <td style={{textAlign: 'right'}} className="table-more"><MoreHorizontal size={16}/></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ModelDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        model={selectedModel}
      />
    </div>
  );
};

export default ModelsPage;
