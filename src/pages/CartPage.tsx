import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShoppingCart, Trash2, ChevronLeft } from 'lucide-react'
import { addToCart, getCart, removeFromCart, clearCart } from '../utils/api'
import { PaymentModal } from '../components/PaymentModal'
import { Product } from '../types'

interface CartItem {
  productId: string
  quantity: number
  addedAt: Date
  product: Product & { seller?: { id: string; username: string; avatar: string } }
}

interface CartPageProps {
  user: { id: string } | null
}

export const CartPage = ({ user }: CartPageProps) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [showPayment, setShowPayment] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<CartItem | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      fetchCart()
    }
  }, [user])

  const fetchCart = async () => {
    if (!user) return
    setLoading(true)
    const data = await getCart(user.id)
    setCartItems(data)
    setLoading(false)
  }

  const handleRemove = async (productId: string) => {
    if (!user) return
    await removeFromCart(user.id, productId)
    setCartItems(cartItems.filter(item => item.productId !== productId))
    setMessage('已从购物车移除')
    setTimeout(() => setMessage(''), 2000)
  }

  const handleClearCart = async () => {
    if (!user || !window.confirm('确定要清空购物车吗？')) return
    await clearCart(user.id)
    setCartItems([])
    setMessage('购物车已清空')
    setTimeout(() => setMessage(''), 2000)
  }

  const handleBuyNow = (productId: string) => {
    navigate(`/product/${productId}`)
  }

  const handlePayment = (item: CartItem) => {
    setSelectedProduct(item)
    setShowPayment(true)
  }

  const handlePaymentSuccess = async () => {
    if (selectedProduct) {
      await removeFromCart(user!.id, selectedProduct.productId)
      setCartItems(cartItems.filter(item => item.productId !== selectedProduct.productId))
      setMessage('购买成功！')
      setTimeout(() => setMessage(''), 2000)
    }
  }

  const handleBatchPayment = () => {
    if (cartItems.length > 0) {
      setSelectedProduct(null)
      setShowPayment(true)
    }
  }

  const handleBatchPaymentSuccess = async () => {
    await clearCart(user!.id)
    setCartItems([])
    setMessage('购买成功！')
    setTimeout(() => setMessage(''), 2000)
  }

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.product?.price || 0), 0)

  if (!user) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>请先登录</h2>
      </div>
    )
  }

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <div style={{ width: '50px', height: '50px', border: '4px solid #667eea', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
      <button
        onClick={() => navigate(-1)}
        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid #ddd', background: 'white', cursor: 'pointer', marginBottom: '2rem' }}
        onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
      >
        <ChevronLeft size={20} />
        <span>返回</span>
      </button>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#333', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShoppingCart size={28} />
          我的购物车 ({cartItems.length})
        </h1>
        {cartItems.length > 0 && (
          <button
            onClick={handleClearCart}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              border: '1px solid #e74c3c',
              background: 'white',
              color: '#e74c3c',
              cursor: 'pointer'
            }}
          >
            清空购物车
          </button>
        )}
      </div>

      {message && (
        <div style={{
          padding: '1rem',
          background: message.includes('已') ? '#d4edda' : '#f8d7da',
          color: message.includes('已') ? '#155724' : '#721c24',
          borderRadius: '8px',
          marginBottom: '1rem',
          textAlign: 'center'
        }}>
          {message}
        </div>
      )}

      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', background: 'white', borderRadius: '12px' }}>
          <ShoppingCart size={64} style={{ color: '#ccc', marginBottom: '1rem' }} />
          <p style={{ color: '#999', fontSize: '1.2rem' }}>购物车是空的</p>
          <p style={{ color: '#bbb', fontSize: '0.9rem' }}>快去逛逛吧！</p>
          <button
            onClick={() => navigate('/')}
            style={{
              marginTop: '1rem',
              padding: '0.75rem 2rem',
              borderRadius: '8px',
              border: 'none',
              background: '#667eea',
              color: 'white',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            去购物
          </button>
        </div>
      ) : (
        <>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {cartItems.map(item => (
              <div key={item.productId} style={{ display: 'flex', background: 'white', borderRadius: '12px', padding: '1rem', gap: '1rem', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                <div style={{ width: '120px', height: '120px', borderRadius: '8px', overflow: 'hidden', background: '#f5f5f5' }}>
                  <img src={item.product?.images[0]} alt={item.product?.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem', fontWeight: '600' }}>{item.product?.title}</h3>
                  <p style={{ color: '#666', fontSize: '0.9rem', margin: '0 0 0.5rem 0' }}>{item.product?.description?.substring(0, 60)}...</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#e74c3c' }}>¥{item.product?.price.toFixed(2)}</span>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        onClick={() => handlePayment(item)}
                        style={{
                          padding: '0.5rem 1rem',
                          borderRadius: '8px',
                          border: 'none',
                          background: '#e74c3c',
                          color: 'white',
                          cursor: 'pointer',
                          fontWeight: '600'
                        }}
                      >
                        立即付款
                      </button>
                      <button
                        onClick={() => handleRemove(item.productId)}
                        style={{
                          padding: '0.5rem 1rem',
                          borderRadius: '8px',
                          border: '1px solid #e74c3c',
                          background: 'white',
                          color: '#e74c3c',
                          cursor: 'pointer'
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2rem', background: 'white', borderRadius: '12px', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ color: '#666' }}>共 {cartItems.length} 件商品</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
              <span style={{ fontSize: '1.2rem', color: '#666' }}>合计：</span>
              <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e74c3c' }}>¥{totalPrice.toFixed(2)}</span>
              <button
                onClick={handleBatchPayment}
                style={{
                  padding: '0.75rem 2rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#e74c3c',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: '600'
                }}
              >
                结算全部
              </button>
            </div>
          </div>
        </>
      )}

      <PaymentModal
        isOpen={showPayment}
        onClose={() => setShowPayment(false)}
        onSuccess={selectedProduct ? handlePaymentSuccess : handleBatchPaymentSuccess}
        totalAmount={selectedProduct ? selectedProduct.product?.price : totalPrice}
        productTitle={selectedProduct ? selectedProduct.product?.title : `${cartItems.length}件商品`}
      />
    </div>
  )
}
