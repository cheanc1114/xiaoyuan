import express from 'express'
import cors from 'cors'
import multer from 'multer'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import fs from 'fs'

const app = express()
const PORT = 5000
const JWT_SECRET = 'campus_secondhand_secret_key_2024'

const DATA_DIR = path.join(__dirname, '../data')
const USERS_FILE = path.join(DATA_DIR, 'users.json')
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json')

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true })
}

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'))
  },
  filename: (req, file, cb) => {
    cb(null, `${uuidv4()}-${file.originalname}`)
  }
})
const upload = multer({ storage })

interface User {
  id: string
  username: string
  password: string
  studentId: string
  phone: string
  avatar: string
}

interface Product {
  id: string
  userId: string
  title: string
  description: string
  price: number
  images: string[]
  category: string
  status: 'available' | 'sold'
  createdAt: Date
}

const defaultUsers: User[] = [
  {
    id: '1',
    username: '小明',
    password: '$2a$10$EixZaYbB.rK4fl8x2q7Meu6Q6D2V5fF5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q',
    studentId: '2021001001',
    phone: '13800138001',
    avatar: ''
  },
  {
    id: '2',
    username: '小红',
    password: '$2a$10$EixZaYbB.rK4fl8x2q7Meu6Q6D2V5fF5Q5Q5Q5Q5Q5Q5Q5Q5Q',
    studentId: '2021001002',
    phone: '13800138002',
    avatar: ''
  }
]

const defaultProducts: Product[] = [
  {
    id: '1',
    userId: '1',
    title: 'iPhone 14 Pro 256GB',
    description: '95新，使用一年，电池健康度92%，无磕碰划痕，配件齐全',
    price: 5800,
    images: ['https://m.360buyimg.com/mobilecms/s750x750_jfs/t1/40141/26/20789/19920/63db50abF061bdc72/7cd98de4b90c2309.jpg!q80.dpg'],
    category: 'electronics',
    status: 'available',
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    userId: '1',
    title: '高等数学（第七版）上下册',
    description: '同济大学高等数学教材，几乎全新，无笔记划线',
    price: 50,
    images: ['https://neeko-copilot.bytedance.net/api/text_to_image?prompt=mathematics%20textbook%20chinese%20higher%20education%20book&image_size=square'],
    category: 'books',
    status: 'available',
    createdAt: new Date('2024-01-14')
  },
  {
    id: '3',
    userId: '2',
    title: 'Nike Air Force 1 白色 42码',
    description: '穿过几次，鞋底干净，正品保证，盒子还在',
    price: 450,
    images: ['https://neeko-copilot.bytedance.net/api/text_to_image?prompt=Nike%20Air%20Force%201%20white%20sneakers%20product%20photo&image_size=square'],
    category: 'clothing',
    status: 'available',
    createdAt: new Date('2024-01-13')
  },
  {
    id: '4',
    userId: '2',
    title: '小米台灯Pro',
    description: '护眼台灯，亮度可调节，使用半年，功能正常',
    price: 120,
    images: ['https://neeko-copilot.bytedance.net/api/text_to_image?prompt=xiaomi%20desk%20lamp%20LED%20white%20modern%20design&image_size=square'],
    category: 'daily',
    status: 'available',
    createdAt: new Date('2024-01-12')
  },
  {
    id: '5',
    userId: '1',
    title: '羽毛球拍 尤尼克斯 NR-D11',
    description: '入门级羽毛球拍，送球和手胶，适合初学者',
    price: 180,
    images: ['https://neeko-copilot.bytedance.net/api/text_to_image?prompt=badminton%20racket%20Yonex%20sport%20equipment&image_size=square'],
    category: 'sports',
    status: 'available',
    createdAt: new Date('2024-01-11')
  },
  {
    id: '6',
    userId: '2',
    title: 'MacBook Air M2 8GB+256GB',
    description: '2023款，成色99新，电池循环30次以内，带原装充电器',
    price: 7500,
    images: ['https://neeko-copilot.bytedance.net/api/text_to_image?prompt=MacBook%20Air%20laptop%20silver%20apple%20product%20photo&image_size=square'],
    category: 'electronics',
    status: 'available',
    createdAt: new Date('2024-01-10')
  }
]

function loadData<T>(filePath: string, defaultValue: T[]): T[] {
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf-8')
      return JSON.parse(data)
    }
  } catch (error) {
    console.error(`Error loading data from ${filePath}:`, error)
  }
  saveData(filePath, defaultValue)
  return defaultValue
}

function saveData<T>(filePath: string, data: T[]) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2))
  } catch (error) {
    console.error(`Error saving data to ${filePath}:`, error)
  }
}

let users: User[] = loadData<User>(USERS_FILE, defaultUsers)
let products: Product[] = loadData<Product>(PRODUCTS_FILE, defaultProducts)

app.post('/api/auth/register', async (req, res) => {
  const { username, password, studentId, phone } = req.body
  
  if (!username || !password || !studentId || !phone) {
    return res.status(400).json({ message: '请填写完整信息' })
  }
  
  const existingUser = users.find(u => u.username === username || u.studentId === studentId)
  if (existingUser) {
    return res.status(400).json({ message: '用户名或学号已存在' })
  }
  
  const hashedPassword = await bcrypt.hash(password, 10)
  const user: User = {
    id: uuidv4(),
    username,
    password: hashedPassword,
    studentId,
    phone,
    avatar: ''
  }
  
  users.push(user)
  saveData(USERS_FILE, users)
  
  const token = jwt.sign({ userId: user.id }, JWT_SECRET)
  
  res.json({ token, user: { id: user.id, username, studentId, phone, avatar: user.avatar } })
})

app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body
  
  const user = users.find(u => u.username === username)
  if (!user) {
    return res.status(400).json({ message: '用户不存在' })
  }
  
  const isValid = await bcrypt.compare(password, user.password)
  if (!isValid) {
    return res.status(400).json({ message: '密码错误' })
  }
  
  const token = jwt.sign({ userId: user.id }, JWT_SECRET)
  res.json({ token, user: { id: user.id, username: user.username, studentId: user.studentId, phone: user.phone, avatar: user.avatar } })
})

app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id)
  if (!user) {
    return res.status(404).json({ message: '用户不存在' })
  }
  res.json({ id: user.id, username: user.username, studentId: user.studentId, phone: user.phone, avatar: user.avatar })
})

app.put('/api/users/:id', upload.single('avatar'), async (req, res) => {
  const { username, studentId, phone, password } = req.body
  const user = users.find(u => u.id === req.params.id)
  
  if (!user) {
    return res.status(404).json({ message: '用户不存在' })
  }
  
  if (username) user.username = username
  if (studentId) user.studentId = studentId
  if (phone) user.phone = phone
  if (password) user.password = await bcrypt.hash(password, 10)
  if (req.file) user.avatar = `/uploads/${req.file.filename}`
  
  saveData(USERS_FILE, users)
  
  res.json({ id: user.id, username: user.username, studentId: user.studentId, phone: user.phone, avatar: user.avatar })
})

app.get('/api/products', (req, res) => {
  const { category, search } = req.query
  console.log('GET /api/products called with:', { category, search })
  let filteredProducts = products
  
  if (category && category !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.category === category)
  }
  
  if (search) {
    filteredProducts = filteredProducts.filter(p => 
      p.title.toLowerCase().includes(search.toString().toLowerCase()) ||
      p.description.toLowerCase().includes(search.toString().toLowerCase())
    )
  }
  
  const productsWithUser = filteredProducts.map(p => {
    const user = users.find(u => u.id === p.userId)
    return { ...p, seller: user ? { id: user.id, username: user.username, avatar: user.avatar } : null }
  })
  
  console.log('Returning', productsWithUser.length, 'products')
  res.json(productsWithUser)
})

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id)
  if (!product) {
    return res.status(404).json({ message: '商品不存在' })
  }
  
  const user = users.find(u => u.id === product.userId)
  res.json({ ...product, seller: user ? { id: user.id, username: user.username, phone: user.phone, avatar: user.avatar } : null })
})

app.post('/api/products', upload.array('images', 5), (req, res) => {
  const { title, description, price, category, userId } = req.body
  
  if (!title || !description || !price || !category || !userId) {
    return res.status(400).json({ message: '请填写完整信息' })
  }
  
  const images = (req.files as Express.Multer.File[]).map(f => `/uploads/${f.filename}`)
  const product: Product = {
    id: uuidv4(),
    userId,
    title,
    description,
    price: parseFloat(price),
    images,
    category,
    status: 'available',
    createdAt: new Date()
  }
  
  products.push(product)
  saveData(PRODUCTS_FILE, products)
  
  res.json(product)
})

app.put('/api/products/:id', upload.array('images', 5), (req, res) => {
  const { title, description, price, category, status } = req.body
  const product = products.find(p => p.id === req.params.id)
  
  if (!product) {
    return res.status(404).json({ message: '商品不存在' })
  }
  
  if (title) product.title = title
  if (description) product.description = description
  if (price) product.price = parseFloat(price)
  if (category) product.category = category
  if (status) product.status = status as 'available' | 'sold'
  if (req.files && (req.files as Express.Multer.File[]).length > 0) {
    const newImages = (req.files as Express.Multer.File[]).map(f => `/uploads/${f.filename}`)
    product.images = [...product.images, ...newImages]
  }
  
  saveData(PRODUCTS_FILE, products)
  
  res.json(product)
})

app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ message: '商品不存在' })
  }
  
  products.splice(index, 1)
  saveData(PRODUCTS_FILE, products)
  
  res.json({ message: '删除成功' })
})

app.get('/api/products/user/:userId', (req, res) => {
  const userProducts = products.filter(p => p.userId === req.params.userId)
  const productsWithUser = userProducts.map(p => {
    const user = users.find(u => u.id === p.userId)
    return { ...p, seller: user ? { id: user.id, username: user.username, avatar: user.avatar } : null }
  })
  res.json(productsWithUser)
})

interface CartItem {
  userId: string
  productId: string
  quantity: number
  addedAt: Date
}

const CARTS_FILE = path.join(DATA_DIR, 'carts.json')

function loadCarts(): CartItem[] {
  try {
    if (fs.existsSync(CARTS_FILE)) {
      const data = fs.readFileSync(CARTS_FILE, 'utf-8')
      return JSON.parse(data)
    }
  } catch (error) {
    console.error('Error loading carts:', error)
  }
  return []
}

function saveCarts(carts: CartItem[]) {
  try {
    fs.writeFileSync(CARTS_FILE, JSON.stringify(carts, null, 2))
  } catch (error) {
    console.error('Error saving carts:', error)
  }
}

let carts: CartItem[] = loadCarts()

app.post('/api/cart', (req, res) => {
  const { userId, productId } = req.body
  
  if (!userId || !productId) {
    return res.status(400).json({ message: '缺少必要参数' })
  }
  
  const existingIndex = carts.findIndex(c => c.userId === userId && c.productId === productId)
  
  if (existingIndex !== -1) {
    return res.status(400).json({ message: '该商品已在购物车中' })
  }
  
  const cartItem: CartItem = {
    userId,
    productId,
    quantity: 1,
    addedAt: new Date()
  }
  
  carts.push(cartItem)
  saveCarts(carts)
  
  res.json({ message: '已添加到购物车' })
})

app.get('/api/cart/:userId', (req, res) => {
  const userCart = carts.filter(c => c.userId === req.params.userId)
  
  const cartItems = userCart.map(item => {
    const product = products.find(p => p.id === item.productId)
    const seller = product ? users.find(u => u.id === product.userId) : null
    return {
      ...item,
      product: product ? { ...product, seller: seller ? { id: seller.id, username: seller.username, avatar: seller.avatar } : null } : null
    }
  }).filter(item => item.product !== null)
  
  res.json(cartItems)
})

app.delete('/api/cart/:userId/:productId', (req, res) => {
  const { userId, productId } = req.params
  const index = carts.findIndex(c => c.userId === userId && c.productId === productId)
  
  if (index === -1) {
    return res.status(404).json({ message: '购物车中找不到该商品' })
  }
  
  carts.splice(index, 1)
  saveCarts(carts)
  
  res.json({ message: '已从购物车移除' })
})

app.delete('/api/cart/:userId', (req, res) => {
  const { userId } = req.params
  carts = carts.filter(c => c.userId !== userId)
  saveCarts(carts)
  res.json({ message: '购物车已清空' })
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`)
  console.log(`Server accessible at http://0.0.0.0:${PORT}`)
})
