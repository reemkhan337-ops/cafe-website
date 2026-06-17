'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ title, price, image }: { title: string; price: string; image: string }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart({ title, price, image })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <motion.div whileHover={{ scale: 1.03 }} className="glass rounded-3xl overflow-hidden glow transition-all duration-500">
      <img src={image} className="h-64 w-full object-cover" alt={title} />
      <div className="p-5">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-semibold">{title}</h3>
          <span className="text-caramel">{price}</span>
        </div>
        <p className="text-sm text-neutral-300 mt-3">Handcrafted artisan coffee with cinematic flavor notes.</p>
        <button
          onClick={handleAddToCart}
          className={`mt-5 px-5 py-3 rounded-full font-semibold transition-all ${
            added ? 'bg-green-500 text-white' : 'bg-caramel text-black'
          }`}
        >
          {added ? 'Added to Cart ✓' : 'Add to Cart'}
        </button>
      </div>
    </motion.div>
  )
}
