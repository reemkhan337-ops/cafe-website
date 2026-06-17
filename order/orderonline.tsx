'use client'
import Navbar from '../../components/Navbar'
import { useCart } from '../../context/CartContext'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const menuItems = [
  { category: 'Hot Coffee', items: [
    { title: 'Velvet Signature Latte', price: '$8', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop' },
    { title: 'Classic Espresso', price: '$5', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?q=80&w=600&auto=format&fit=crop' },
    { title: 'Flat White', price: '$7', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=600&auto=format&fit=crop' },
  ]},
  { category: 'Cold Drinks', items: [
    { title: 'Caramel Cold Brew', price: '$9', image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=600&auto=format&fit=crop' },
    { title: 'Iced Vanilla Latte', price: '$8', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=600&auto=format&fit=crop' },
    { title: 'Matcha Frappuccino', price: '$10', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=600&auto=format&fit=crop' },
  ]},
  { category: 'Food', items: [
    { title: 'Artisan Croissant', price: '$6', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop' },
    { title: 'Avocado Toast', price: '$12', image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?q=80&w=600&auto=format&fit=crop' },
    { title: 'Chocolate Lava Cake', price: '$9', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop' },
  ]},
]

export default function OrderPage() {
  const { addToCart, totalItems } = useCart()
  const [added, setAdded] = useState<string | null>(null)

  const handleAdd = (item: { title: string; price: string; image: string }) => {
    addToCart(item)
    setAdded(item.title)
    setTimeout(() => setAdded(null), 1500)
  }

  return (
    <main className="min-h-screen bg-[#0e0a07] text-white">
      <Navbar />
      <div className="pt-36 px-8 lg:px-24 pb-20">
        <div className="flex justify-between items-end mb-12 flex-wrap gap-4">
          <div>
            <p className="uppercase tracking-[0.3em] text-caramel mb-2">Fresh & Crafted</p>
            <h1 className="text-5xl font-bold">Order Online</h1>
            <p className="text-neutral-400 mt-3">Select your items and proceed to checkout</p>
          </div>
          {totalItems > 0 && (
            <Link href="/checkout" className="bg-caramel text-black px-6 py-3 rounded-full font-bold flex items-center gap-2">
              View Cart ({totalItems} items) →
            </Link>
          )}
        </div>

        {menuItems.map((section) => (
          <div key={section.category} className="mb-14">
            <h2 className="text-2xl font-semibold mb-6 border-b border-white/10 pb-3">{section.category}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.items.map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ scale: 1.02 }}
                  className="glass rounded-2xl overflow-hidden"
                >
                  <img src={item.image} alt={item.title} className="h-48 w-full object-cover" />
                  <div className="p-5">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      <span className="text-caramel font-bold">{item.price}</span>
                    </div>
                    <button
                      onClick={() => handleAdd(item)}
                      className={`w-full mt-3 py-2.5 rounded-full font-semibold transition-all ${
                        added === item.title ? 'bg-green-500 text-white' : 'bg-caramel text-black'
                      }`}
                    >
                      {added === item.title ? 'Added ✓' : 'Add to Cart'}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
