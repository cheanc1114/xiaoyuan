const BASE_URL = '/api'

const token = localStorage.getItem('token')

export const authHeaders = {
  'Authorization': `Bearer ${token}`
}

export const register = async (data: { username: string; password: string; studentId: string; phone: string }) => {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  return res.json()
}

export const login = async (data: { username: string; password: string }) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  return res.json()
}

export const getUser = async (id: string) => {
  const res = await fetch(`${BASE_URL}/users/${id}`)
  return res.json()
}

export const updateUser = async (id: string, formData: FormData) => {
  const res = await fetch(`${BASE_URL}/users/${id}`, {
    method: 'PUT',
    body: formData
  })
  return res.json()
}

export const getProducts = async (params?: { category?: string; search?: string }) => {
  const filteredParams: Record<string, string> = {}
  if (params?.category && params.category !== 'all') {
    filteredParams.category = params.category
  }
  if (params?.search && params.search.trim()) {
    filteredParams.search = params.search.trim()
  }
  const query = new URLSearchParams(filteredParams).toString()
  const url = query ? `${BASE_URL}/products?${query}` : `${BASE_URL}/products`
  const res = await fetch(url)
  return res.json()
}

export const getProduct = async (id: string) => {
  const res = await fetch(`${BASE_URL}/products/${id}`)
  return res.json()
}

export const createProduct = async (formData: FormData) => {
  const res = await fetch(`${BASE_URL}/products`, {
    method: 'POST',
    body: formData
  })
  return res.json()
}

export const updateProduct = async (id: string, formData: FormData) => {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'PUT',
    body: formData
  })
  return res.json()
}

export const deleteProduct = async (id: string) => {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'DELETE'
  })
  return res.json()
}

export const getUserProducts = async (userId: string) => {
  const res = await fetch(`${BASE_URL}/products/user/${userId}`)
  return res.json()
}

export const addToCart = async (userId: string, productId: string) => {
  const res = await fetch(`${BASE_URL}/cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, productId })
  })
  return res.json()
}

export const getCart = async (userId: string) => {
  const res = await fetch(`${BASE_URL}/cart/${userId}`)
  return res.json()
}

export const removeFromCart = async (userId: string, productId: string) => {
  const res = await fetch(`${BASE_URL}/cart/${userId}/${productId}`, {
    method: 'DELETE'
  })
  return res.json()
}

export const clearCart = async (userId: string) => {
  const res = await fetch(`${BASE_URL}/cart/${userId}`, {
    method: 'DELETE'
  })
  return res.json()
}
