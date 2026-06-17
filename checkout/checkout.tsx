'use client'
import Navbar from '../../components/Navbar'
import { useCart } from '../../context/CartContext'
import { useState } from 'react'
import { motion } from 'framer-motion'

type Step = 'cart' | 'details' | 'payment' | 'success'

export default function CheckoutPage() {
  const { cart, removeFromCart, updateQty, clearCart, totalPrice } = useCart()
  const [step, setStep] = useState<Step>('cart')
  const [payMethod, setPayMethod] = useState<'card' | 'cod' | 'jazzcash' | 'easypaisa'>('card')
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })
  const [cardForm, setCardForm] = useState({ number: '', expiry: '', cvv: '', holder: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateDetails = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Name required'
    if (!form.email.includes('@')) e.email = 'Valid email required'
    if (!form.phone.trim()) e.phone = 'Phone required'
    if (!form.address.trim()) e.address = 'Address required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validatePayment = () => {
    if (payMethod !== 'card') return true
    const e: Record<string, string> = {}
    if (cardForm.number.replace(/\s/g, '').length < 16) e.number = 'Valid 16-digit card number required'
    if (!cardForm.expiry.includes('/')) e.expiry = 'Format: MM/YY'
    if (cardForm.cvv.length < 3) e.cvv = 'CVV required'
    if (!cardForm.holder.trim()) e.holder = 'Cardholder name required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handlePlaceOrder = () => {
    if (!validatePayment()) return
    clearCart()
    setStep('success')
  }

  const inp = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-caramel"

  if (step === 'success') {
    return (
      <main className="min-h-screen bg-[#0e0a07] text-white flex items-center justify-center">
        <Navbar />
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center px-8">
          <div className="text-8xl mb-6">☕</div>
          <h1 className="text-5xl font-bold mb-4">Order Placed!</h1>
          <p className="text-neutral-300 text-lg mb-2">Thank you, <span className="text-caramel">{form.name}</span>!</p>
          <p className="text-neutral-400 mb-8">Your order has been confirmed. We'll notify you at <span className="text-caramel">{form.email}</span></p>
          <div className="glass rounded-2xl p-6 inline-block mb-8 text-left min-w-[300px]">
            <p className="text-sm text-neutral-400 mb-1">Payment Method</p>
            <p className="font-semibold capitalize">{payMethod === 'cod' ? 'Cash on Delivery' : payMethod === 'card' ? 'Credit/Debit Card' : payMethod}</p>
            <p className="text-sm text-neutral-400 mt-3 mb-1">Delivery To</p>
            <p className="font-semibold">{form.address}</p>
          </div>
          <br />
          <a href="/" className="bg-caramel text-black px-8 py-4 rounded-full font-bold">Back to Home</a>
        </motion.div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#0e0a07] text-white">
      <Navbar />
      <div className="pt-36 px-8 lg:px-24 pb-20 max-w-6xl mx-auto">
        {/* Steps */}
        <div className="flex items-center gap-2 mb-12 flex-wrap">
          {(['cart', 'details', 'payment'] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === s ? 'bg-caramel text-black' : 'bg-white/10 text-neutral-400'}`}>{i + 1}</div>
              <span className={`capitalize text-sm ${step === s ? 'text-caramel' : 'text-neutral-400'}`}>{s === 'cart' ? 'Review Cart' : s === 'details' ? 'Your Details' : 'Payment'}</span>
              {i < 2 && <span className="text-neutral-600 mx-1">›</span>}
            </div>
          ))}
        </div>

        {/* STEP 1: Cart Review */}
        {step === 'cart' && (
          <div>
            <h1 className="text-4xl font-bold mb-8">Your Cart</h1>
            {cart.length === 0 ? (
              <div className="text-center py-20 text-neutral-400">
                <p className="text-xl mb-4">Your cart is empty</p>
                <a href="/order" className="bg-caramel text-black px-6 py-3 rounded-full font-bold">Browse Menu</a>
              </div>
            ) : (
              <>
                <div className="space-y-4 mb-8">
                  {cart.map(item => (
                    <div key={item.title} className="glass rounded-2xl p-5 flex items-center gap-5">
                      <img src={item.image} alt={item.title} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                        <p className="text-caramel">{item.price} each</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button onClick={() => updateQty(item.title, item.quantity - 1)} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20">−</button>
                        <span className="w-6 text-center">{item.quantity}</span>
                        <button onClick={() => updateQty(item.title, item.quantity + 1)} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20">+</button>
                      </div>
                      <div className="text-right min-w-[60px]">
                        <p className="font-bold">${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}</p>
                        <button onClick={() => removeFromCart(item.title)} className="text-red-400 text-xs mt-1 hover:text-red-300">Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="glass rounded-2xl p-6 flex justify-between items-center">
                  <div>
                    <p className="text-neutral-400">Total Amount</p>
                    <p className="text-3xl font-bold text-caramel">${totalPrice.toFixed(2)}</p>
                  </div>
                  <button onClick={() => setStep('details')} className="bg-caramel text-black px-8 py-4 rounded-full font-bold">
                    Continue →
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* STEP 2: Delivery Details */}
        {step === 'details' && (
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold mb-8">Delivery Details</h1>
            <div className="space-y-4">
              <div>
                <input className={inp} placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <input className={inp} placeholder="Email Address" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
              </div>
              <div>
                <input className={inp} placeholder="Phone Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
              </div>
              <div>
                <textarea className={inp + ' resize-none'} rows={3} placeholder="Delivery Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
                {errors.address && <p className="text-red-400 text-sm mt-1">{errors.address}</p>}
              </div>
            </div>
            <div className="flex gap-4 mt-8">
              <button onClick={() => setStep('cart')} className="glass px-6 py-3 rounded-full">← Back</button>
              <button onClick={() => validateDetails() && setStep('payment')} className="bg-caramel text-black px-8 py-4 rounded-full font-bold flex-1">
                Continue to Payment →
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Payment */}
        {step === 'payment' && (
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-8">Payment Method</h1>

            {/* Payment Options */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {[
                { id: 'card', label: 'Card', icon: '💳' },
                { id: 'jazzcash', label: 'JazzCash', icon: '📱' },
                { id: 'easypaisa', label: 'EasyPaisa', icon: '💚' },
                { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
              ].map(m => (
                <button
                  key={m.id}
                  onClick={() => setPayMethod(m.id as any)}
                  className={`glass rounded-xl p-4 text-center transition-all border-2 ${
                    payMethod === m.id ? 'border-caramel bg-caramel/10' : 'border-transparent'
                  }`}
                >
                  <div className="text-2xl mb-2">{m.icon}</div>
                  <p className="text-sm font-medium">{m.label}</p>
                </button>
              ))}
            </div>

            {/* Card Form */}
            {payMethod === 'card' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 mb-8">
                <div>
                  <input className={inp} placeholder="Card Number (16 digits)" maxLength={19}
                    value={cardForm.number}
                    onChange={e => {
                      const v = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim()
                      setCardForm({ ...cardForm, number: v })
                    }}
                  />
                  {errors.number && <p className="text-red-400 text-sm mt-1">{errors.number}</p>}
                </div>
                <div>
                  <input className={inp} placeholder="Cardholder Name" value={cardForm.holder} onChange={e => setCardForm({ ...cardForm, holder: e.target.value })} />
                  {errors.holder && <p className="text-red-400 text-sm mt-1">{errors.holder}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input className={inp} placeholder="Expiry (MM/YY)" maxLength={5}
                      value={cardForm.expiry}
                      onChange={e => {
                        let v = e.target.value.replace(/\D/g, '')
                        if (v.length >= 2) v = v.slice(0, 2) + '/' + v.slice(2)
                        setCardForm({ ...cardForm, expiry: v.slice(0, 5) })
                      }}
                    />
                    {errors.expiry && <p className="text-red-400 text-sm mt-1">{errors.expiry}</p>}
                  </div>
                  <div>
                    <input className={inp} placeholder="CVV" maxLength={4} type="password"
                      value={cardForm.cvv}
                      onChange={e => setCardForm({ ...cardForm, cvv: e.target.value.replace(/\D/g, '') })}
                    />
                    {errors.cvv && <p className="text-red-400 text-sm mt-1">{errors.cvv}</p>}
                  </div>
                </div>
              </motion.div>
            )}

            {/* JazzCash */}
            {payMethod === 'jazzcash' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 mb-8">
                <p className="text-neutral-300 mb-4">Pay via JazzCash mobile account</p>
                <input className={inp} placeholder="JazzCash Mobile Number" />
                <p className="text-sm text-neutral-400 mt-3">You will receive a payment confirmation SMS on your JazzCash number.</p>
              </motion.div>
            )}

            {/* EasyPaisa */}
            {payMethod === 'easypaisa' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 mb-8">
                <p className="text-neutral-300 mb-4">Pay via EasyPaisa mobile account</p>
                <input className={inp} placeholder="EasyPaisa Mobile Number" />
                <p className="text-sm text-neutral-400 mt-3">You will receive a payment confirmation SMS on your EasyPaisa number.</p>
              </motion.div>
            )}

            {/* COD */}
            {payMethod === 'cod' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 mb-8">
                <p className="text-neutral-300">Pay with cash when your order is delivered. Please keep exact change ready.</p>
              </motion.div>
            )}

            {/* Order Summary */}
            <div className="glass rounded-2xl p-5 mb-6">
              <p className="text-neutral-400 mb-3">Order Summary</p>
              {cart.map(item => (
                <div key={item.title} className="flex justify-between text-sm py-1">
                  <span>{item.title} × {item.quantity}</span>
                  <span>${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="border-t border-white/10 mt-3 pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-caramel">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setStep('details')} className="glass px-6 py-3 rounded-full">← Back</button>
              <button onClick={handlePlaceOrder} className="bg-caramel text-black px-8 py-4 rounded-full font-bold flex-1 text-lg">
                Place Order 🛍️
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
