import { useState, useEffect, useCallback } from 'react'
import { User } from '../types'
import { login as apiLogin, register as apiRegister, getUser } from '../utils/api'

const STORAGE_KEY = 'campus_user'

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const savedUser = JSON.parse(stored)
        setUser(savedUser)
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    setLoading(false)
  }, [])

  const login = useCallback(async (username: string, password: string) => {
    const res = await apiLogin({ username, password })
    if (res.user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(res.user))
      localStorage.setItem('token', res.token)
      setUser(res.user)
      return { success: true, message: '' }
    }
    return { success: false, message: res.message }
  }, [])

  const register = useCallback(async (username: string, password: string, studentId: string, phone: string) => {
    const res = await apiRegister({ username, password, studentId, phone })
    if (res.user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(res.user))
      localStorage.setItem('token', res.token)
      setUser(res.user)
      return { success: true, message: '' }
    }
    return { success: false, message: res.message }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem('token')
    setUser(null)
  }, [])

  const updateUser = useCallback((updatedUser: User) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser))
    setUser(updatedUser)
  }, [])

  const refreshUser = useCallback(async (userId: string) => {
    const res = await getUser(userId)
    if (res.id) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(res))
      setUser(res)
    }
  }, [])

  return { user, loading, login, register, logout, updateUser, refreshUser }
}
