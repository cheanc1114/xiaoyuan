import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { User, Phone, MapPin, Calendar, Tag, ChevronLeft, Trash2, Edit3, ShoppingCart } from 'lucide-react'
import { Product } from '../types'
import { getProduct, deleteProduct, addToCart } from '../utils/api'

interface ProductDetailPageProps {
  user: { id: string } | null
}

export const ProductDetailPage = ({ user }: ProductDetailPageProps) => {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (id) {
      fetchProduct(id)
    }
  }, [id])

  const fetchProduct = async (productId: string) => {
    setLoading(true)
    const data = await getProduct(productId)
    setProduct(data)
    setLoading(false)
  }

  const handleDelete = async () => {
    if (!id || !window.confirm('确定要删除这个商品吗？')) return
    await deleteProduct(id)
    navigate('/')
  }

  const handleAddToCart = async () => {
    if (!user) {
      setMessage('请先登录')
      setTimeout(() => setMessage(''), 2000)
      return
    }
    if (!id) return
    
    const result = await addToCart(user.id, id)
    if (result.message) {
      setMessage(result.message)
    } else {
      setMessage('已添加到购物车')
    }
    setTimeout(() => setMessage(''), 2000)
  }

  const handleBuyNow = () => {
    if (!user) {
      setMessage('请先登录')
      setTimeout(() => setMessage(''), 2000)
      return
    }
    navigate('/cart')
  }

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <div style={{ width: '50px', height: '50px', border: '4px solid #667eea', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      </div>
    )
  }

  if (!product) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>商品不存在</div>
  }

  const formatDate = (date: Date) => new Date(date).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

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

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div>
          <div style={{ height: '400px', background: '#f5f5f5', borderRadius: '12px', overflow: 'hidden', marginBottom: '1rem' }}>
            <img
              src={product.images[currentImageIndex]}
              alt={product.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {product.images.length > 1 && (
            <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  style={{
                    width: '80px',
                    height: '80px',
                    border: `2px solid ${index === currentImageIndex ? '#667eea' : 'transparent'}`,
                    borderRadius: '8px',
                    overflow: 'hidden',
                    cursor: 'pointer'
                  }}
                >
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Tag size={16} style={{ color: '#667eea' }} />
            <span style={{ color: '#667eea', fontWeight: '500' }}>
              {product.category === 'electronics' ? '电子产品' :
               product.category === 'books' ? '图书教材' :
               product.category === 'clothing' ? '服饰鞋包' :
               product.category === 'daily' ? '生活用品' :
               product.category === 'sports' ? '运动器材' : product.category}
            </span>
            {product.status === 'sold' && (
              <span style={{ padding: '0.25rem 0.75rem', borderRadius: '20px', background: '#eee', color: '#999', fontSize: '0.8rem' }}>已售出</span>
            )}
          </div>

          <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#333', marginBottom: '1rem' }}>
            {product.title}
          </h1>

          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#e74c3c', marginBottom: '2rem' }}>
            ¥{product.price.toFixed(2)}
          </p>

          <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '2rem', padding: '1rem', background: '#fafafa', borderRadius: '8px' }}>
            {product.description}
          </p>

          <div style={{ padding: '1rem', background: '#fafafa', borderRadius: '8px', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Calendar size={16} style={{ color: '#999' }} />
              <span style={{ color: '#666' }}>发布时间：{formatDate(product.createdAt)}</span>
            </div>
          </div>

          <div style={{ padding: '1rem', background: '#fff3e0', borderRadius: '8px' }}>
            <h3 style={{ margin: '0 0 1rem 0', color: '#e65100', fontWeight: '600' }}>卖家信息</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {product.seller?.avatar ? (
                <img src={product.seller.avatar} alt={product.seller.username} style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <User size={24} style={{ color: '#999' }} />
                </div>
              )}
              <div>
                <p style={{ margin: '0 0 0.5rem 0', fontWeight: '600', color: '#333' }}>{product.seller?.username}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#666' }}>
                  <Phone size={14} />
                  <span>{product.seller?.phone}</span>
                </div>
              </div>
            </div>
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

          {user?.id !== product.userId && (
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button
                onClick={handleBuyNow}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#667eea',
                  color: 'white',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#5a6fd6'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#667eea'}
              >
                立即购买
              </button>
              <button
                onClick={handleAddToCart}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: '1px solid #667eea',
                  background: 'white',
                  color: '#667eea',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
              >
                <ShoppingCart size={18} />
                加入购物车
              </button>
            </div>
          )}

          {user?.id === product.userId && (
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button
                onClick={() => navigate(`/edit/${product.id}`)}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: '1px solid #667eea',
                  background: 'white',
                  color: '#667eea',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
              >
                <Edit3 size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
                编辑商品
              </button>
              <button
                onClick={handleDelete}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#e74c3c',
                  color: 'white',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#c0392b'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#e74c3c'}
              >
                <Trash2 size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
                删除商品
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
