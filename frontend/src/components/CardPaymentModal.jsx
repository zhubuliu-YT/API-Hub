import React, { useState } from 'react';
import { X, CreditCard, Lock, CheckCircle2, ShieldCheck } from 'lucide-react';

const CardPaymentModal = ({ isOpen, onClose, amount, onSuccess }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [expDate, setExpDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : value;
  };

  const handleCardNumberChange = (e) => {
    setCardNumber(formatCardNumber(e.target.value));
  };

  const handleExpChange = (e) => {
    let v = e.target.value.replace(/[^0-9]/g, '');
    if (v.length > 2) {
      v = v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    setExpDate(v.substring(0, 5));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const res = await fetch('http://localhost:3001/api/user/topup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ amount, method: '信用卡' })
      });
      const data = await res.json();
      if (res.ok) {
        setIsProcessing(false);
        setIsSuccess(true);
        setTimeout(() => {
          setIsSuccess(false);
          onSuccess(data.totalAdded || amount);
          onClose();
        }, 1500);
      } else {
        setIsProcessing(false);
        alert(data.error || '充值失败');
      }
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
      alert('网络提交失败，请稍后重试');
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

        {isSuccess ? (
          <div style={{ textAlign: 'center', padding: '32px 0' }}>
            <CheckCircle2 size={64} color="#10b981" style={{ margin: '0 auto 16px' }} />
            <h2 style={{ margin: '0 0 8px 0', color: '#10b981', fontSize: '1.6rem', fontWeight: 'bold' }}>充值成功！</h2>
            <p style={{ color: '#d1d5db', margin: 0, fontSize: '0.95rem' }}>已成功将 ${amount}.00 充值至您的账户余额</p>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ background: 'rgba(168, 85, 247, 0.2)', color: '#c084fc', padding: '10px', borderRadius: '12px' }}>
                <CreditCard size={24} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.3rem', fontWeight: 'bold', color: '#ffffff' }}>信用卡 / 借记卡充值</h3>
                <div style={{ fontSize: '0.85rem', color: '#9ca3af', marginTop: '2px' }}>安全加密支付 Gateway</div>
              </div>
            </div>

            {/* High Contrast Price Preview Card */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.25), rgba(59, 130, 246, 0.25))',
              border: '1px solid rgba(168, 85, 247, 0.5)',
              borderRadius: '12px',
              padding: '16px 20px',
              marginBottom: '22px',
              display: 'flex',
              justify: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <div style={{ fontSize: '0.85rem', color: '#e5e7eb', fontWeight: '500' }}>本次充值金额</div>
                <div style={{ fontSize: '1.75rem', fontWeight: '900', color: '#c084fc', marginTop: '2px' }}>${amount}.00 USD</div>
              </div>
              <div style={{ fontSize: '0.75rem', background: 'rgba(168, 85, 247, 0.3)', color: '#f3e8ff', border: '1px solid rgba(168, 85, 247, 0.6)', padding: '4px 10px', borderRadius: '6px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <ShieldCheck size={14}/> 256-bit SSL
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', color: '#f3f4f6', fontWeight: 'bold', marginBottom: '6px' }}>持卡人姓名</label>
                <input 
                  type="text" 
                  placeholder="e.g. JOHN DOE" 
                  value={cardHolder} 
                  onChange={(e) => setCardHolder(e.target.value)} 
                  required
                  style={{
                    width: '100%', padding: '12px 14px', borderRadius: '8px', border: '1px solid #4b5563',
                    background: '#1f2937', color: '#ffffff', fontSize: '0.95rem', outline: 'none'
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', color: '#f3f4f6', fontWeight: 'bold', marginBottom: '6px' }}>卡号</label>
                <input 
                  type="text" 
                  placeholder="4000 0000 0000 0000" 
                  value={cardNumber} 
                  onChange={handleCardNumberChange} 
                  maxLength={19}
                  required
                  style={{
                    width: '100%', padding: '12px 14px', borderRadius: '8px', border: '1px solid #4b5563',
                    background: '#1f2937', color: '#ffffff', fontSize: '0.95rem', outline: 'none', letterSpacing: '1.5px'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '14px', marginBottom: '24px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.9rem', color: '#f3f4f6', fontWeight: 'bold', marginBottom: '6px' }}>有效期 (MM/YY)</label>
                  <input 
                    type="text" 
                    placeholder="MM/YY" 
                    value={expDate} 
                    onChange={handleExpChange} 
                    maxLength={5}
                    required
                    style={{
                      width: '100%', padding: '12px 14px', borderRadius: '8px', border: '1px solid #4b5563',
                      background: '#1f2937', color: '#ffffff', fontSize: '0.95rem', outline: 'none'
                    }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.9rem', color: '#f3f4f6', fontWeight: 'bold', marginBottom: '6px' }}>CVC / CVV</label>
                  <input 
                    type="password" 
                    placeholder="123" 
                    value={cvv} 
                    onChange={(e) => setCvv(e.target.value.replace(/[^0-9]/g, '').substring(0, 4))} 
                    maxLength={4}
                    required
                    style={{
                      width: '100%', padding: '12px 14px', borderRadius: '8px', border: '1px solid #4b5563',
                      background: '#1f2937', color: '#ffffff', fontSize: '0.95rem', outline: 'none'
                    }}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isProcessing}
                style={{
                  width: '100%', 
                  background: 'linear-gradient(135deg, #a855f7, #6366f1)', 
                  color: '#ffffff', 
                  border: 'none', 
                  padding: '14px', 
                  borderRadius: '10px', 
                  fontWeight: 'bold', 
                  fontSize: '1.05rem', 
                  cursor: isProcessing ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 14px 0 rgba(168, 85, 247, 0.5)'
                }}
              >
                {isProcessing ? '安全扣款中...' : <><Lock size={18}/> 确认支付并充值 ${amount}.00</>}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default CardPaymentModal;
