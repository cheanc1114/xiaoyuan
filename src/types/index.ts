export interface User {
  id: string
  username: string
  studentId: string
  phone: string
  avatar: string
}

export interface Product {
  id: string
  userId: string
  title: string
  description: string
  price: number
  images: string[]
  category: string
  status: 'available' | 'sold'
  createdAt: Date
  seller?: User
}

export interface LoginData {
  username: string
  password: string
}

export interface RegisterData {
  username: string
  password: string
  studentId: string
  phone: string
}

export interface ProductFormData {
  title: string
  description: string
  price: number
  category: string
  images: File[]
}

export type Category = 'all' | 'electronics' | 'books' | 'clothing' | 'daily' | 'sports'

export const categories: { value: Category; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'electronics', label: '电子产品' },
  { value: 'books', label: '图书教材' },
  { value: 'clothing', label: '服饰鞋包' },
  { value: 'daily', label: '生活用品' },
  { value: 'sports', label: '运动器材' }
]
