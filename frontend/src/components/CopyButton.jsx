import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const CopyButton = ({ text, size = 16, style = {}, className = '' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: '已复制' } }));
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button 
      onClick={handleCopy} 
      style={{ 
        background: 'transparent', 
        border: 'none', 
        cursor: 'pointer', 
        color: copied ? '#10b981' : 'inherit',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
        ...style 
      }} 
      className={className}
      title="复制"
    >
      {copied ? <Check size={size} /> : <Copy size={size} />}
    </button>
  );
};

export default CopyButton;
