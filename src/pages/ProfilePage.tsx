import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, GraduationCap, Phone, Camera, X, Package, Trash2 } from 'lucide-react'
import { User as UserType, Product } from '../types'
import { updateUser, getUserProducts, deleteProduct } from '../utils/api'

interface ProfilePageProps {
  user: UserType | null
  updateUser: (user: UserType) => void
}

export const ProfilePage = ({ user, updateUser: updateUserState }: ProfilePageProps) => {
  const navigate = useNavigate()
  const [username, setUsername] = useState(user?.username || '')
  const [studentId, setStudentId] = useState(user?.studentId || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [avatar, setAvatar] = useState<File | null>(null)
  const [avatarPreview, setAvatarPreview] = useState('')
  const [showEditForm, setShowEditForm] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [productsLoading, setProductsLoading] = useState(true)

  const fetchProducts = async () => {
    if (!user) return
    setProductsLoading(true)
    const data = await getUserProducts(user.id)
    setProducts(data)
    setProductsLoading(false)
  }

  useEffect(() => {
    if (!showEditForm && productsLoading) {
      fetchProducts()
    }
  }, [showEditForm, productsLoading])

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setAvatar(file)
      setAvatarPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!username || !studentId || !phone) {
      setError('请填写完整信息')
      return
    }

    const formData = new FormData()
    formData.append('username', username)
    formData.append('studentId', studentId)
    formData.append('phone', phone)
    if (avatar) {
      formData.append('avatar', avatar)
    }

    setLoading(true)
    const result = await updateUser(user!.id, formData)
    
    if (result.id) {
      updateUserState(result)
      setShowEditForm(false)
      if (avatarPreview) {
        URL.revokeObjectURL(avatarPreview)
        setAvatarPreview('')
      }
    } else {
      setError('更新失败，请重试')
    }
    setLoading(false)
  }

  const handleDeleteProduct = async (productId: string) => {
    if (!window.confirm('确定要删除这个商品吗？')) return
    await deleteProduct(productId)
    setProducts(products.filter(p => p.id !== productId))
  }

  if (!user) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>请先登录</div>
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#333', marginBottom: '2rem' }}>个人设置</h1>

      <div style={{ background: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
          <div style={{ position: 'relative' }}>
            {avatarPreview ? (
              <img src={avatarPreview} alt="预览头像" style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover' }} />
            ) : user.avatar ? (
              <img src={user.avatar} alt={user.username} style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={48} style={{ color: '#999' }} />
              </div>
            )}
            <label style={{
              position: 'absolute',
              bottom: '0',
              right: '0',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: '#667eea',
              color: 'white',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '3px solid white'
            }}>
              <Camera size={16} />
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                style={{ display: 'none' }}
              />
            </label>
          </div>

          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333', margin: '0 0 0.5rem 0' }}>{user.username}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#666' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <GraduationCap size={14} />
                {user.studentId}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Phone size={14} />
                {user.phone}
              </span>
            </div>
          </div>
        </div>

        {showEditForm ? (
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#666', fontWeight: '500' }}>用户名</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    fontSize: '1rem',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#667eea'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#ddd'}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#666', fontWeight: '500' }}>学号</label>
                <input
                  type="text"
                  value={studentId}
                  readOnly
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    fontSize: '1rem',
                    outline: 'none',
                    background: '#f5f5f5',
                    color: '#999'
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#666', fontWeight: '500' }}>手机号</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: '1rem',
                  outline: 'none'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#667eea'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#ddd'}
              />
            </div>

            {error && (
              <p style={{ color: '#e74c3c', marginBottom: '1rem' }}>{error}</p>
            )}

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                type="button"
                onClick={() => {
                  setShowEditForm(false)
                  setAvatarPreview('')
                }}
                style={{
                  flex: 1,
                  padding: '0.5rem',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  background: 'white',
                  cursor: 'pointer'
                }}
              >
                取消
              </button>
              <button
                type="submit"
                disabled={loading}
                style={{
                  flex: 1,
                  padding: '0.5rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#667eea',
                  color: 'white',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1
                }}
              >
                {loading ? '保存中...' : '保存'}
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setShowEditForm(true)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              border: '1px solid #667eea',
              background: 'white',
              color: '#667eea',
              cursor: 'pointer'
            }}
          >
            编辑资料
          </button>
        )}
      </div>

      <div style={{ background: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#333', margin: '0 0 1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Package size={20} />
          我的商品 ({products.length})
        </h3>

        {productsLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
            <div style={{ width: '30px', height: '30px', border: '3px solid #667eea', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          </div>
        ) : products.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#999', padding: '2rem' }}>暂无发布的商品</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            {products.map(product => (
              <div 
                key={product.id} 
                style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', border: '1px solid #eee', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
                onClick={() => navigate(`/product/${product.id}`)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{ height: '120px', background: '#f5f5f5' }}>
                  <img src={product.images[0]} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '0.75rem' }}>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', fontWeight: '600', color: '#333', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {product.title}
                  </p>
                  <p style={{ margin: '0', fontSize: '1rem', fontWeight: 'bold', color: '#e74c3c' }}>¥{product.price.toFixed(2)}</p>
                  <span style={{ display: 'inline-block', padding: '0.2rem 0.5rem', borderRadius: '10px', background: product.status === 'available' ? '#e3f2fd' : '#ffebee', color: product.status === 'available' ? '#1976d2' : '#c62828', fontSize: '0.7rem', marginTop: '0.5rem' }}>
                    {product.status === 'available' ? '在售' : '已售出'}
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDeleteProduct(product.id)
                  }}
                  style={{
                    position: 'absolute',
                    top: '0.5rem',
                    right: '0.5rem',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: 'rgba(0,0,0,0.5)',
                    color: 'white',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
