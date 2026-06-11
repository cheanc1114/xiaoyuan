import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Search, ShoppingBag } from 'lucide-react'
import { ProductCard } from '../components/ProductCard'
import { CategoryFilter } from '../components/CategoryFilter'
import { Product, Category } from '../types'
import { getProducts } from '../utils/api'

export const HomePage = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState<Category>('all')
  const [search, setSearch] = useState('')
  const location = useLocation()

  useEffect(() => {
    fetchProducts()
  }, [category, search, location.pathname])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = { category: category === 'all' ? undefined : category, search: search || undefined }
      const data = await getProducts(params)
      console.log('Products fetched:', data)
      setProducts(data)
    } catch (error) {
      console.error('Failed to fetch products:', error)
      setProducts([])
    }
    setLoading(false)
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#333', marginBottom: '0.5rem' }}>
          热门商品
        </h2>
        <p style={{ color: '#666' }}>发现校园里的优质二手好物</p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '300px', position: 'relative' }}>
          <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#999' }} size={20} />
          <input
            type="text"
            placeholder="搜索商品..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 1rem 0.75rem 3rem',
              borderRadius: '8px',
              border: '1px solid #ddd',
              fontSize: '1rem',
              outline: 'none',
              transition: 'border-color 0.2s'
            }}
            onFocus={(e) => e.currentTarget.style.borderColor = '#667eea'}
            onBlur={(e) => e.currentTarget.style.borderColor = '#ddd'}
          />
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <CategoryFilter selected={category} onSelect={setCategory} />
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
          <div style={{ width: '50px', height: '50px', border: '4px solid #667eea', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        </div>
      ) : products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', background: '#fafafa', borderRadius: '12px' }}>
          <ShoppingBag size={64} style={{ color: '#ccc', marginBottom: '1rem' }} />
          <p style={{ color: '#999', fontSize: '1.2rem' }}>暂无商品</p>
          <p style={{ color: '#bbb', fontSize: '0.9rem' }}>快来发布第一个商品吧！</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
