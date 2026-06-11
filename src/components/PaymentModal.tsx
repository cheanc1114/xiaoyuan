import { useState } from 'react'

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  totalAmount: number
  productTitle?: string
}

export const PaymentModal = ({ isOpen, onClose, onSuccess, totalAmount, productTitle }: PaymentModalProps) => {
  const [paymentMethod, setPaymentMethod] = useState('wechat')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  if (!isOpen) return null

  const handlePayment = async () => {
    setIsProcessing(true)
    
    // 模拟支付过程
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsProcessing(false)
    setShowSuccess(true)
    
    // 2秒后关闭并回调
    setTimeout(() => {
      setShowSuccess(false)
      onSuccess()
      onClose()
    }, 2000)
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }} onClick={onClose}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        width: '90%',
        maxWidth: '500px',
        padding: '2rem',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }} onClick={(e) => e.stopPropagation()}>
        
        {showSuccess ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: '#4CAF50',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem'
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h2 style={{ margin: '0 0 0.5rem 0', color: '#333', fontSize: '1.5rem' }}>支付成功</h2>
            <p style={{ margin: 0, color: '#666' }}>感谢您的购买！</p>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold', color: '#333' }}>订单支付</h2>
              <button onClick={onClose} style={{
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: '#999'
              }}>×</button>
            </div>

            <div style={{ backgroundColor: '#f8f9fa', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem' }}>
              <p style={{ margin: '0 0 0.5rem 0', color: '#666', fontSize: '0.9rem' }}>商品信息</p>
              <p style={{ margin: 0, fontWeight: '600', color: '#333' }}>
                {productTitle || '购物车商品'}
              </p>
            </div>

            <div style={{ backgroundColor: '#fff3e0', padding: '1rem', borderRadius: '12px', marginBottom: '2rem' }}>
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>支付金额</p>
              <p style={{ margin: '0.5rem 0 0 0', fontSize: '2rem', fontWeight: 'bold', color: '#e74c3c' }}>
                ¥{totalAmount.toFixed(2)}
              </p>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <p style={{ margin: '0 0 1rem 0', fontWeight: '600', color: '#333' }}>支付方式</p>
              
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <div
                  onClick={() => setPaymentMethod('wechat')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '1rem',
                    borderRadius: '12px',
                    border: paymentMethod === 'wechat' ? '2px solid #07c160' : '2px solid #e0e0e0',
                    backgroundColor: paymentMethod === 'wechat' ? '#f0fdf4' : 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    backgroundColor: '#07c160',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem'
                  }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.007-.265-.03-.406-.03zm-1.834 2.994c.536 0 .97.44.97.983a.976.976 0 0 1-.97.983.976.976 0 0 1-.97-.983c0-.542.434-.983.97-.983zm4.857 0c.536 0 .97.44.97.983a.976.976 0 0 1-.97.983.976.976 0 0 1-.97-.983c0-.542.434-.983.97-.983z"/>
                    </svg>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontWeight: '500', color: '#333' }}>微信支付</p>
                    <p style={{ margin: '2px 0 0 0', fontSize: '0.8rem', color: '#999' }}>推荐</p>
                  </div>
                  {paymentMethod === 'wechat' && (
                    <div style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      backgroundColor: '#07c160',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                  )}
                </div>

                <div
                  onClick={() => setPaymentMethod('alipay')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '1rem',
                    borderRadius: '12px',
                    border: paymentMethod === 'alipay' ? '2px solid #1677ff' : '2px solid #e0e0e0',
                    backgroundColor: paymentMethod === 'alipay' ? '#f0f6ff' : 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    backgroundColor: '#1677ff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem'
                  }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <path d="M19.5 10.5c0 1.38-1.12 2.5-2.5 2.5s-2.5-1.12-2.5-2.5 1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5z"/>
                      <path d="M12 10.5c0 1.38-1.12 2.5-2.5 2.5s-2.5-1.12-2.5-2.5S8.12 8 9.5 8s2.5 1.12 2.5 2.5z"/>
                      <path d="M4.5 10.5c0 1.38-1.12 2.5-2.5 2.5S-.5 11.88-.5 10.5 1.12 8 2.5 8s2.5 1.12 2.5 2.5z"/>
                    </svg>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontWeight: '500', color: '#333' }}>支付宝</p>
                    <p style={{ margin: '2px 0 0 0', fontSize: '0.8rem', color: '#999' }}>安全快捷</p>
                  </div>
                  {paymentMethod === 'alipay' && (
                    <div style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      backgroundColor: '#1677ff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                  )}
                </div>

                <div
                  onClick={() => setPaymentMethod('bank')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '1rem',
                    borderRadius: '12px',
                    border: paymentMethod === 'bank' ? '2px solid #722ed1' : '2px solid #e0e0e0',
                    backgroundColor: paymentMethod === 'bank' ? '#f9f0ff' : 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    backgroundColor: '#722ed1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem'
                  }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <rect x="2" y="5" width="20" height="14" rx="2" fill="none" stroke="white" strokeWidth="2"/>
                      <path d="M2 10h20" stroke="white" strokeWidth="2"/>
                      <path d="M6 15h4" stroke="white" strokeWidth="2"/>
                    </svg>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontWeight: '500', color: '#333' }}>银行卡支付</p>
                    <p style={{ margin: '2px 0 0 0', fontSize: '0.8rem', color: '#999' }}>支持多家银行</p>
                  </div>
                  {paymentMethod === 'bank' && (
                    <div style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      backgroundColor: '#722ed1',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={handlePayment}
              disabled={isProcessing}
              style={{
                width: '100%',
                padding: '1rem',
                borderRadius: '12px',
                border: 'none',
                backgroundColor: isProcessing ? '#ccc' : '#667eea',
                color: 'white',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: isProcessing ? 'not-allowed' : 'pointer',
                transition: 'background 0.2s'
              }}
            >
              {isProcessing ? '支付中...' : `确认支付 ¥${totalAmount.toFixed(2)}`}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
