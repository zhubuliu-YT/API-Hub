import React, { useState, useEffect } from 'react';
import { X, Smartphone, CheckCircle2 } from 'lucide-react';

const PaymentModal = ({ isOpen, onClose, tier, amount, onSuccess }) => {
  const [step, setStep] = useState(1); // 1: Select Method, 2: Scan QR, 3: Success
  const [method, setMethod] = useState('');
  const [orderId, setOrderId] = useState(null);
  const [qrUrl, setQrUrl] = useState('');
  const [polling, setPolling] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      setMethod('');
      setOrderId(null);
      setQrUrl('');
      setPolling(false);
    }
  }, [isOpen]);

  useEffect(() => {
    let interval;
    if (step === 2 && polling && orderId) {
      interval = setInterval(() => {
        fetch(`http://localhost:3001/api/payment/status/${orderId}`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        })
        .then(res => res.json())
        .then(data => {
          if (data.status === 'paid') {
            setPolling(false);
            setStep(3);
            setTimeout(() => {
              onSuccess(data.tier);
              onClose();
            }, 2000);
          }
        })
        .catch(console.error);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [step, polling, orderId]);

  if (!isOpen) return null;

  const handleCreateOrder = async (selectedMethod) => {
    setMethod(selectedMethod);
    try {
      const res = await fetch('http://localhost:3001/api/payment/create', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ tier, method: selectedMethod, amount })
      });
      const data = await res.json();
      if (res.ok) {
        setOrderId(data.orderId);
        setQrUrl(data.mockQrUrl);
        setStep(2);
        setPolling(true);
      } else {
        alert(data.error || '创建订单失败，请重试');
      }
    } catch (e) {
      console.error(e);
      alert('网络连接错误，请重试');
    }
  };

  const simulatePayment = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/payment/mock-callback', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ orderId })
      });
      const data = await res.json();
      if (res.ok) {
        setPolling(false);
        setStep(3);
        setTimeout(() => {
          onSuccess(data.newTier || tier);
          onClose();
        }, 1500);
      } else {
        alert(data.error || '模拟付款失败');
      }
    } catch (e) {
      console.error(e);
      alert('模拟付款出错');
    }
  };

  const handleBalancePay = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/user/subscribe-with-balance', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ tier })
      });
      const data = await res.json();
      if (res.ok) {
        setStep(3);
        setTimeout(() => {
          onSuccess(data.tier);
          onClose();
        }, 1500);
      } else {
        alert(data.error || '余额支付失败');
      }
    } catch (e) {
      console.error(e);
      alert('支付出错，请稍后重试');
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
        width: '440px', 
        borderRadius: '16px', 
        padding: '28px', 
        position: 'relative', 
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9)',
        color: '#ffffff'
      }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af' }}>
          <X size={22} />
        </button>

        {step === 1 && (
          <div>
            <h2 style={{ marginTop: 0, marginBottom: '20px', fontSize: '1.3rem', fontWeight: 'bold', color: '#ffffff' }}>选择支付方式</h2>
            
            {/* Show balance payment option ONLY for subscription upgrades (PRO/VIP), NOT for topups */}
            {tier !== 'topup' && (
              <div 
                onClick={handleBalancePay} 
                style={{ 
                  border: '2px solid #a855f7', 
                  borderRadius: '10px', 
                  padding: '16px', 
                  textAlign: 'center', 
                  cursor: 'pointer', 
                  color: '#c084fc', 
                  fontWeight: 'bold', 
                  fontSize: '0.95rem',
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '10px',
                  marginBottom: '18px',
                  backgroundColor: 'rgba(168, 85, 247, 0.15)'
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>💳</span> 使用账户余额直接支付 (${amount})
              </div>
            )}

            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
              <div onClick={() => handleCreateOrder('alipay')} style={{ flex: 1, border: '1px solid #374151', borderRadius: '10px', padding: '18px', textAlign: 'center', cursor: 'pointer', color: '#3b82f6', background: '#1f2937', fontWeight: 'bold', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <Smartphone size={28} /> 支付宝
              </div>
              <div onClick={() => handleCreateOrder('wechat')} style={{ flex: 1, border: '1px solid #374151', borderRadius: '10px', padding: '18px', textAlign: 'center', cursor: 'pointer', color: '#10b981', background: '#1f2937', fontWeight: 'bold', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <Smartphone size={28} /> 微信支付
              </div>
            </div>
            <div style={{ textAlign: 'center', fontSize: '0.95rem', color: '#d1d5db', background: '#1f2937', padding: '12px', borderRadius: '8px', border: '1px solid #374151' }}>
              应付金额: <span style={{ fontWeight: '900', color: '#a855f7', fontSize: '1.3rem', marginLeft: '6px' }}>${amount}.00 USD</span>
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ marginTop: 0, marginBottom: '8px', fontSize: '1.3rem', fontWeight: 'bold', color: '#ffffff' }}>
              {method === 'alipay' ? '支付宝' : '微信'} 扫码支付
            </h2>
            <div style={{ fontSize: '0.9rem', color: '#9ca3af', marginBottom: '20px' }}>
              请使用手机 {method === 'alipay' ? '支付宝' : '微信'} 扫一扫完成支付
            </div>
            
            <div style={{ border: '2px solid #a855f7', padding: '16px', display: 'inline-block', borderRadius: '12px', marginBottom: '20px', backgroundColor: '#ffffff' }}>
              <img src={qrUrl} alt="QR Code" style={{ width: '180px', height: '180px', display: 'block' }} />
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
              <button onClick={simulatePayment} style={{ background: '#f59e0b', color: '#000000', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: '900', fontSize: '0.95rem' }}>
                [测试专用] 模拟手机已付款
              </button>
            </div>
            <div style={{ fontSize: '0.8rem', color: '#9ca3af' }}>订单号: {orderId}</div>
          </div>
        )}

        {step === 3 && (
          <div style={{ textAlign: 'center', padding: '32px 0' }}>
            <CheckCircle2 size={64} color="#10b981" style={{ margin: '0 auto 16px' }} />
            <h2 style={{ margin: '0 0 8px 0', color: '#10b981', fontSize: '1.6rem', fontWeight: 'bold' }}>支付成功！</h2>
            <p style={{ color: '#d1d5db', fontSize: '0.95rem', margin: 0 }}>
              {tier === 'topup' ? `已成功将 $${amount}.00 充值至您的账户余额` : `您已成功升级为 ${tier.toUpperCase()}`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;
