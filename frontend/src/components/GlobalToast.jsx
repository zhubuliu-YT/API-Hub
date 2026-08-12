import React, { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';

const GlobalToast = () => {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleToast = (e) => {
      const id = Date.now();
      setToasts(prev => [...prev, { id, message: e.detail.message, type: e.detail.type || 'success' }]);
      
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 3000);
    };

    window.addEventListener('show-toast', handleToast);
    return () => window.removeEventListener('show-toast', handleToast);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      zIndex: 9999,
      alignItems: 'center'
    }}>
      {toasts.map(toast => (
        <div key={toast.id} style={{
          backgroundColor: 'var(--bg-color)', // Fallback
          background: 'rgba(236, 253, 245, 1)', // Light emerald background
          border: '1px solid #a7f3d0',
          color: '#065f46',
          padding: '12px 24px',
          borderRadius: '6px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          animation: 'slideUpToast 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          minWidth: '200px'
        }}>
          <CheckCircle2 size={18} color="#10b981" />
          <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>{toast.message}</span>
        </div>
      ))}
      <style>
        {`
          @keyframes slideUpToast {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
};

export default GlobalToast;
