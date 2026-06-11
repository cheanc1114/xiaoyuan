import { Link, useNavigate } from 'react-router-dom'
import { User, LogOut, Settings, Home, Plus } from 'lucide-react'

interface HeaderProps {
  user: { id: string; username: string; avatar: string } | null
  logout: () => void
}

export const Header = ({ user, logout }: HeaderProps) => {
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '1rem 2rem',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h1 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>
            校园二手交易平台
          </h1>
        </Link>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '8px' }}>
            <Home size={20} />
            <span>首页</span>
          </Link>

          {user ? (
            <>
              <Link to="/upload" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '8px', background: 'rgba(255,255,255,0.2)' }}>
                <Plus size={20} />
                <span>发布商品</span>
              </Link>

              <Link to="/cart" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '8px' }}>
                <span>购物车</span>
              </Link>

              <Link to="/profile" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '8px' }}>
                <Settings size={20} />
                <span>设置</span>
              </Link>

              <div onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', cursor: 'pointer', borderRadius: '8px' }}>
                <LogOut size={20} />
                <span>退出</span>
              </div>

              <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
                {user.avatar ? (
                  <img src={user.avatar} alt={user.username} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '2px solid white' }} />
                ) : (
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <User size={20} style={{ color: 'white' }} />
                  </div>
                )}
                <span style={{ color: 'white', fontWeight: '500' }}>{user.username}</span>
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', borderRadius: '8px' }}>
                登录
              </Link>
              <Link to="/register" style={{ color: '#667eea', textDecoration: 'none', padding: '0.5rem 1rem', borderRadius: '8px', background: 'white' }}>
                注册
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
