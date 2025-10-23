export interface Product {
  _id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  stock: number
  sizes?: string[]
}

export interface CartItem extends Product {
  quantity: number
  selectedSize?: string
}

export interface User {
  id: string
  name: string
  email: string
  token: string
}

export interface AuthResponse {
  user: {
    id?: string
    _id?: string
    name: string
    email: string
  }
  token: string
}
