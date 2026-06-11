import { categories, Category } from '../types'

interface CategoryFilterProps {
  selected: Category
  onSelect: (category: Category) => void
}

export const CategoryFilter = ({ selected, onSelect }: CategoryFilterProps) => {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      {categories.map(cat => (
        <button
          key={cat.value}
          onClick={() => onSelect(cat.value)}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.2s',
            backgroundColor: selected === cat.value ? '#667eea' : '#f5f5f5',
            color: selected === cat.value ? 'white' : '#666',
            fontWeight: selected === cat.value ? '500' : 'normal'
          }}
          onMouseEnter={(e) => {
            if (selected !== cat.value) {
              e.currentTarget.style.background = '#eee'
            }
          }}
          onMouseLeave={(e) => {
            if (selected !== cat.value) {
              e.currentTarget.style.background = '#f5f5f5'
            }
          }}
        >
          {cat.label}
        </button>
      ))}
    </div>
  )
}
