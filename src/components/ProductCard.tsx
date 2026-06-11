import { Link } from 'react-router-dom'
import { User, Tag } from 'lucide-react'
import { Product } from '../types'
import { categories } from '../types'

interface ProductCardProps {
  product: Product
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const categoryLabel = categories.find(c => c.value === product.category)?.label || product.category
  const formatDate = (date: Date) => new Date(date).toLocaleDateString('zh-CN')
  
  const getImageUrl = (url: string) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url
    }
    return `${url}`
  }

  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      transition: 'transform 0.2s, box-shadow 0.2s',
      cursor: 'pointer'
    }} onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)'
      e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)'
    }} onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)'
      e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)'
    }}>
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div style={{ height: '180px', overflow: 'hidden', background: '#f5f5f5' }}>
          <img 
            src={getImageUrl(product.images[0])} 
            alt={product.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <div style={{ padding: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Tag size={14} style={{ color: '#667eea' }} />
            <span style={{ fontSize: '0.8rem', color: '#667eea', fontWeight: '500' }}>{categoryLabel}</span>
          </div>

          <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '600', color: '#333', lineHeight: '1.4', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {product.title}
          </h3>

          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#e74c3c', margin: '0.5rem 0' }}>
            ¥{product.price.toFixed(2)}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
            {product.seller?.avatar ? (
              <img src={product.seller.avatar} alt={product.seller.username} style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={12} style={{ color: '#999' }} />
              </div>
            )}
            <span style={{ fontSize: '0.8rem', color: '#999' }}>{product.seller?.username}</span>
            <span style={{ fontSize: '0.7rem', color: '#bbb', marginLeft: 'auto' }}>{formatDate(product.createdAt)}</span>
          </div>
        </div>
      </Link>
    </div>
  )
}
