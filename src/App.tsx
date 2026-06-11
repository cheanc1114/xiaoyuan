import { Routes, Route, Navigate } from 'react-router-dom'
import { Header } from './components/Header'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { UploadPage } from './pages/UploadPage'
import { EditPage } from './pages/EditPage'
import { ProfilePage } from './pages/ProfilePage'
import { CartPage } from './pages/CartPage'
import { useAuth } from './hooks/useAuth'

function App() {
  const { user, loading, login, register, logout, updateUser } = useAuth()

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <div style={{ width: '50px', height: '50px', border: '4px solid #667eea', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      </div>
    )
  }

  const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    if (!user) {
      return <Navigate to="/login" />
    }
    return <>{children}</>
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <Header user={user} logout={logout} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage login={login} />} />
        <Route path="/register" element={<RegisterPage register={register} />} />
        <Route path="/product/:id" element={<ProductDetailPage user={user} />} />
        <Route path="/upload" element={
          <ProtectedRoute>
            <UploadPage user={user} />
          </ProtectedRoute>
        } />
        <Route path="/edit/:id" element={
          <ProtectedRoute>
            <EditPage />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <ProfilePage user={user} updateUser={updateUser} />
          </ProtectedRoute>
        } />
        <Route path="/cart" element={
          <ProtectedRoute>
            <CartPage user={user} />
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  )
}

export default App
