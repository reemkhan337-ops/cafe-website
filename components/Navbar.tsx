'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { totalItems } = useCart()

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 w-full z-50 px-8 py-5 flex justify-between items-center glass"
    >
      <div>
        <h1 className="text-2xl font-bold tracking-[0.3em] text-cream">VELVET BREW</h1>
      </div>

      <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest items-center">
        <Link href="/">Home</Link>
        <Link href="/menu">Menu</Link>
        <Link href="/order">Order Online</Link>
        <Link href="/reserve">Reserve Table</Link>
        <Link href="/gallery">Gallery</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/checkout" className="relative">
          <ShoppingCart size={22} />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-caramel text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </motion.nav>
  )
}
