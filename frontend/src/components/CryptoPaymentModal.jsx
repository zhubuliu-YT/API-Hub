import React, { useState } from 'react';
import { X, Copy, Check, Coins } from 'lucide-react';

const CryptoPaymentModal = ({ isOpen, onClose, amount, onSuccess }) => {
  const [network, setNetwork] = useState('TRC20');
  const [copied, setCopied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const walletAddresses = {
    TRC20: 'TXY9a8z7K4q1mP3vR8nB6C5xD2eF1gH0iJ',
    ERC20: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    SOL: '7v98B1K4mP3vR8nB6C5xD2eF1gH0iJ9a8z'
  };

  const currentAddress = walletAddresses[network];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulateTransfer = async () => {
    setIsProcessing(true);
    try {
      const res = await fetch('http://localhost:3001/api/user/topup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ amount, method: `加密货币 (${network})` })
      });
      const data = await res.json();
      if (res.ok) {
        setIsProcessing(false);
        onSuccess(data.totalAdded || amount);
        onClose();
      } else {
        setIsProcessing(false);
        alert(data.error || '充值失败');
      }
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
      alert('提交失败');
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.75)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10000,
      backdropFilter: 'blur(8px)'
    }}>
      <div style={{
        backgroundColor: '#111827', 
        border: '1px solid #374151',
        width: '460px', 
        borderRadius: '16px', 
        padding: '28px', 
        position: 'relative', 
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9)',
        color: '#ffffff'
      }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af' }}>
          <X size={22} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{ background: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24', padding: '10px', borderRadius: '12px' }}>
            <Coins size={24} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.3rem', fontWeight: 'bold', color: '#ffffff' }}>加密货币 USDT 充值</h3>
            <div style={{ fontSize: '0.85rem', color: '#9ca3af', marginTop: '2px' }}>Web3 去中心化转账</div>
          </div>
        </div>

        {/* High Contrast Amount Header */}
        <div style={{
          background: 'rgba(245, 158, 11, 0.12)',
          border: '1px solid rgba(245, 158, 11, 0.4)',
          borderRadius: '12px',
          padding: '16px 20px',
          marginBottom: '22px',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ fontSize: '0.85rem', color: '#fef3c7', fontWeight: '500' }}>应转 USDT 数量</div>
            <div style={{ fontSize: '1.75rem', fontWeight: '900', color: '#fbbf24', marginTop: '2px' }}>{amount}.00 USDT</div>
          </div>
          <div style={{ fontSize: '0.8rem', color: '#fbbf24', fontWeight: 'bold', background: 'rgba(245,158,11,0.2)', padding: '4px 10px', borderRadius: '6px', border: '1px solid rgba(245,158,11,0.4)' }}>
            1 USDT = 1 USD
          </div>
        </div>

        {/* Network Selector */}
        <div style={{ marginBottom: '18px' }}>
          <label style={{ display: 'block', fontSize: '0.9rem', color: '#f3f4f6', fontWeight: 'bold', marginBottom: '8px' }}>选择区块链主网 (Network)</label>
          <div style={{ display: 'flex', gap: '10px' }}>
            {['TRC20', 'ERC20', 'SOL'].map(net => (
              <button
                key={net}
                onClick={() => setNetwork(net)}
                style={{
                  flex: 1,
                  padding: '10px',
                  borderRadius: '8px',
                  border: network === net ? '2px solid #fbbf24' : '1px solid #4b5563',
                  background: network === net ? 'rgba(245, 158, 11, 0.25)' : '#1f2937',
                  color: network === net ? '#fbbf24' : '#ffffff',
                  fontWeight: 'bold',
                  fontSize: '0.9rem',
                  cursor: 'pointer'
                }}
              >
                USDT-{net}
              </button>
            ))}
          </div>
        </div>

        {/* QR Code */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{ background: '#ffffff', padding: '12px', display: 'inline-block', borderRadius: '12px', border: '2px solid #fbbf24' }}>
            <img 
              src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${currentAddress}`} 
              alt="Crypto Address QR" 
              style={{ width: '150px', height: '150px', display: 'block' }}
            />
          </div>
        </div>

        {/* Address Copy Bar */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontSize: '0.9rem', color: '#f3f4f6', fontWeight: 'bold', marginBottom: '6px' }}>充值钱包地址 ({network})</label>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: '#1f2937', border: '1px solid #4b5563',
            borderRadius: '8px', padding: '10px 14px'
          }}>
            <code style={{ fontSize: '0.85rem', wordBreak: 'break-all', flex: 1, color: '#f3f4f6', fontWeight: '500' }}>{currentAddress}</code>
            <button 
              onClick={handleCopy}
              style={{
                background: copied ? '#10b981' : '#f59e0b', color: '#ffffff', border: 'none',
                padding: '8px 12px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem', fontWeight: 'bold'
              }}
            >
              {copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? '已复制' : '复制'}
            </button>
          </div>
        </div>

        <button 
          onClick={handleSimulateTransfer}
          disabled={isProcessing}
          style={{
            width: '100%', 
            background: '#f59e0b', 
            color: '#000000', 
            border: 'none', 
            padding: '14px', 
            borderRadius: '10px', 
            fontWeight: '900', 
            fontSize: '1rem', 
            cursor: isProcessing ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: '0 4px 14px 0 rgba(245, 158, 11, 0.4)'
          }}
        >
          {isProcessing ? '检测链上区块到账中...' : '[测试专用] 模拟已完成链上转账'}
        </button>
      </div>
    </div>
  );
};

export default CryptoPaymentModal;
