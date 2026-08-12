import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { 
  Send, Settings, User, Bot, Plus, MessageSquare, ChevronDown, 
  PanelLeftClose, PanelLeft, Bell, Sun, Moon, Globe, LayoutDashboard, 
  Component, TrendingUp, ShieldCheck, DollarSign, FileText, Search, 
  FolderPlus, MoreHorizontal, Ghost, ArrowUp, Paperclip
} from 'lucide-react';
import './App.css';

const ChatPage = () => {
  const [conversations, setConversations] = useState([
    { id: 1, title: '新对话', active: true }
  ]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [models, setModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState('gpt-4o');
  const [selectedModelLabel, setSelectedModelLabel] = useState('gpt-4o');
  const [showModelDropdown, setShowModelDropdown] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const textareaRef = useRef(null);
  const messagesEndRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    document.body.classList.add('chat-fullscreen-body');
    return () => document.body.classList.remove('chat-fullscreen-body');
  }, []);

  useEffect(() => {
    fetch('http://localhost:3001/api/models')
      .then(res => res.json())
      .then(data => {
        setModels(data);
        // Check if a model was specified via URL query param
        const urlModel = searchParams.get('model');
        if (urlModel) {
          const found = data.find(m => m.id === urlModel);
          if (found) {
            setSelectedModel(found.id);
            setSelectedModelLabel(found.name || found.id);
            return;
          }
        }
        if (data.length > 0) {
          setSelectedModel(data[0].id);
          setSelectedModelLabel(data[0].name || data[0].id);
        }
      })
      .catch(console.error);
  }, [searchParams]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 160) + 'px';
    }
  }, [input]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowModelDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;
    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const token = localStorage.getItem('token');
      const authHeader = token ? `Bearer ${token}` : 'Bearer sk-unorouter-demo-key';
      const res = await fetch('http://localhost:3001/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': authHeader
        },
        body: JSON.stringify({
          model: selectedModel,
          messages: [...messages, userMessage]
        })
      });
      const data = await res.json();
      if (data.choices && data.choices[0]) {
        setMessages(prev => [...prev, data.choices[0].message]);
      } else if (data.error) {
        setMessages(prev => [...prev, { role: 'assistant', content: `Error: ${data.error.message}` }]);
      }
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: `Network error: ${e.message}` }]);
    } finally {
      setIsTyping(false);
    }
  };

  const newConversation = () => {
    const id = Date.now();
    setConversations(prev => [
      ...prev.map(c => ({ ...c, active: false })),
      { id, title: '新对话', active: true }
    ]);
    setMessages([]);
  };

  const isEmpty = messages.length === 0 && !isTyping;

  return (
    <div className="chat-fullscreen-wrapper">
      {/* Sidebar */}
      <div className={`ur-sidebar ${sidebarOpen ? 'ur-sidebar-open' : 'ur-sidebar-closed'}`}>
        <div className="ur-sidebar-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <Ghost className="text-gradient" size={22} />
          {sidebarOpen && <span>-坨-API站</span>}
        </div>

        {sidebarOpen && (
          <>
            <div className="ur-nav-group">
              <div className="ur-nav-title">导航</div>
              <Link to="/dashboard" className="ur-nav-item"><LayoutDashboard size={15}/><span>控制台</span></Link>
              <Link to="/models" className="ur-nav-item"><Component size={15}/><span>模型</span></Link>
              <Link to="/rankings" className="ur-nav-item"><TrendingUp size={15}/><span>排行榜</span></Link>
              <Link to="/detector" className="ur-nav-item"><ShieldCheck size={15}/><span>检测器</span></Link>
              <Link to="/pricing" className="ur-nav-item"><DollarSign size={15}/><span>价格</span></Link>
              <div className="ur-nav-item active"><MessageSquare size={15}/><span>对话</span></div>
              <Link to="/docs" className="ur-nav-item"><FileText size={15}/><span>文档</span></Link>
            </div>

            <div className="ur-sidebar-divider" />

            <div className="ur-chat-history-section">
              <div className="ur-search-bar">
                <Search size={13} style={{ color: 'var(--text-muted,#aaa)', flexShrink: 0 }} />
                <input type="text" placeholder="搜索对话..." className="ur-search-input" />
              </div>

              <button className="ur-new-group-btn" onClick={newConversation}>
                <FolderPlus size={13} /> 新建分组
              </button>

              <div className="ur-history-list">
                {conversations.map(c => (
                  <div key={c.id} className={`ur-history-item ${c.active ? 'active' : ''}`}>
                    <div className="ur-history-item-inner">
                      <MessageSquare size={13} style={{ flexShrink: 0 }} />
                      <span className="ur-history-title">{c.title}</span>
                    </div>
                    <MoreHorizontal size={14} className="ur-history-more" />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Main Area */}
      <div className="ur-main">
        {/* Header */}
        <header className="ur-header">
          <div className="ur-header-left">
            <button className="ur-icon-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
              {sidebarOpen ? <PanelLeftClose size={17}/> : <PanelLeft size={17}/>}
            </button>

            <div className="ur-model-selector-wrapper" ref={dropdownRef}>
              <button
                className="ur-model-selector"
                onClick={() => setShowModelDropdown(v => !v)}
              >
                <span className="ur-model-name">{selectedModelLabel}</span>
                {models.find(m => m.id === selectedModel)?.is_free === 1 && (
                  <span className="ur-badge-free">免费</span>
                )}
                <ChevronDown size={13} />
              </button>
              {showModelDropdown && (
                <div className="ur-model-dropdown">
                  {models.map(m => (
                    <div
                      key={m.id}
                      className={`ur-model-option ${selectedModel === m.id ? 'selected' : ''}`}
                      onClick={() => {
                        setSelectedModel(m.id);
                        setSelectedModelLabel(m.name || m.id);
                        setShowModelDropdown(false);
                      }}
                    >
                      <span>{m.name || m.id}</span>
                      {m.is_free === 1 ? (
                        <span className="ur-opt-free">免费</span>
                      ) : (
                        <span className="ur-opt-paid">付费</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button className="ur-btn-black" onClick={newConversation}>
              <Plus size={13} /> 新对话
            </button>
          </div>

          <div className="ur-header-right">
            <button className="ur-icon-btn"><Bell size={16}/></button>
            <button className="ur-icon-btn" style={{ fontSize: '16px' }}>🇨🇳</button>
            <div className="ur-avatar">
              <User size={15} />
            </div>
          </div>
        </header>

        {/* Messages Area */}
        <div className="ur-chat-scroll">
          {isEmpty ? (
            <div className="ur-empty-state">
              <Ghost size={40} style={{ opacity: 0.15, marginBottom: '12px' }} />
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>发送消息，开始对话</p>
            </div>
          ) : (
            <div className="ur-messages">
              {messages.map((msg, i) => (
                <div key={i} className={`ur-msg-row ur-msg-${msg.role}`}>
                  {msg.role === 'assistant' && (
                    <div className="ur-msg-avatar-sm">
                      <Bot size={14} />
                    </div>
                  )}
                  <div className={`ur-bubble ur-bubble-${msg.role}`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="ur-msg-row ur-msg-assistant">
                  <div className="ur-msg-avatar-sm"><Bot size={14} /></div>
                  <div className="ur-bubble ur-bubble-assistant">
                    <span className="typing-indicator"><span/><span/><span/></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <div className="ur-input-area">
          <div className="ur-input-box">
            <div className="ur-input-tools">
              <button className="ur-tool-btn" title="附件"><Paperclip size={17}/></button>
              <button className="ur-tool-btn" title="网络"><Globe size={17}/></button>
            </div>
            <textarea
              ref={textareaRef}
              className="ur-textarea"
              placeholder="输入您的消息..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              rows={1}
            />
            <button
              className={`ur-send-btn ${!input.trim() || isTyping ? 'ur-send-disabled' : ''}`}
              onClick={sendMessage}
              disabled={!input.trim() || isTyping}
            >
              <ArrowUp size={16} color="white" />
            </button>
          </div>
          <div className="ur-input-hint">
            免费模型无需登录即可使用，付费模型需要账号与余额。
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
