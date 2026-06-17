'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

export interface CartItem {
  title: string
  price: string
  image: string
  quantity: number
}

interface CartContextType {
  cart: CartItem[]
  addToCart: (item: Omit<CartItem, 'quantity'>) => void
  removeFromCart: (title: string) => void
  updateQty: (title: string, qty: number) => void
  clearCart: () => void
  totalItems: number
  totalPrice: number
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCart(prev => {
      const existing = prev.find(c => c.title === item.title)
      if (existing) {
        return prev.map(c => c.title === item.title ? { ...c, quantity: c.quantity + 1 } : c)
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const removeFromCart = (title: string) => {
    setCart(prev => prev.filter(c => c.title !== title))
  }

  const updateQty = (title: string, qty: number) => {
    if (qty <= 0) { removeFromCart(title); return }
    setCart(prev => prev.map(c => c.title === title ? { ...c, quantity: qty } : c))
  }

  const clearCart = () => setCart([])

  const totalItems = cart.reduce((s, c) => s + c.quantity, 0)
  const totalPrice = cart.reduce((s, c) => {
    const num = parseFloat(c.price.replace('$', ''))
    return s + num * c.quantity
  }, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be inside CartProvider')
  return ctx
}
