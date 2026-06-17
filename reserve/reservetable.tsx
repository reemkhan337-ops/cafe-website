'use client'
import Navbar from '../../components/Navbar'
import { useState } from 'react'
import { motion } from 'framer-motion'

type TimeSlot = string
const timeSlots: TimeSlot[] = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM']
const tableTypes = [
  { id: 'window', label: 'Window Seat', desc: 'Beautiful street view, romantic setting', icon: '🪟', capacity: '1-2 guests' },
  { id: 'booth', label: 'Private Booth', desc: 'Cozy and private, perfect for meetings', icon: '🛋️', capacity: '2-4 guests' },
  { id: 'center', label: 'Center Table', desc: 'Open atmosphere, social setting', icon: '☕', capacity: '2-6 guests' },
  { id: 'outdoor', label: 'Outdoor Patio', desc: 'Fresh air and natural light', icon: '🌿', capacity: '2-8 guests' },
]

export default function ReservePage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', guests: '2', notes: '' })
  const [selectedTime, setSelectedTime] = useState<string>('')
  const [selectedTable, setSelectedTable] = useState<string>('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [success, setSuccess] = useState(false)

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.includes('@')) e.email = 'Valid email required'
    if (!form.phone.trim()) e.phone = 'Phone number required'
    if (!form.date) e.date = 'Please select a date'
    else {
      const selected = new Date(form.date)
      const today = new Date(); today.setHours(0, 0, 0, 0)
      if (selected < today) e.date = 'Please select a future date'
    }
    if (!selectedTime) e.time = 'Please select a time slot'
    if (!selectedTable) e.table = 'Please select a table type'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
    if (validate()) setSuccess(true)
  }

  const getTodayDate = () => {
    const d = new Date()
    return d.toISOString().split('T')[0]
  }

  if (success) {
    return (
      <main className="min-h-screen bg-[#0e0a07] text-white flex items-center justify-center">
        <Navbar />
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center px-8 max-w-lg">
          <div className="text-8xl mb-6">🎉</div>
          <h1 className="text-4xl font-bold mb-4">Reservation Confirmed!</h1>
          <p className="text-neutral-300 mb-2">Thank you, <span className="text-caramel">{form.name}</span>!</p>
          <p className="text-neutral-400 mb-8">Confirmation sent to <span className="text-caramel">{form.email}</span></p>
          <div className="glass rounded-2xl p-6 text-left mb-8 space-y-3">
            <div className="flex justify-between">
              <span className="text-neutral-400">Date</span>
              <span className="font-semibold">{new Date(form.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">Time</span>
              <span className="font-semibold">{selectedTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">Guests</span>
              <span className="font-semibold">{form.guests} people</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">Table</span>
              <span className="font-semibold">{tableTypes.find(t => t.id === selectedTable)?.label}</span>
            </div>
          </div>
          <a href="/" className="bg-caramel text-black px-8 py-4 rounded-full font-bold">Back to Home</a>
        </motion.div>
      </main>
    )
  }

  const inp = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-caramel"

  return (
    <main className="min-h-screen bg-[#0e0a07] text-white">
      <Navbar />
      <div className="pt-36 px-8 lg:px-24 pb-20 max-w-5xl mx-auto">
        <p className="uppercase tracking-[0.3em] text-caramel mb-3">Book Your Experience</p>
        <h1 className="text-5xl font-bold mb-3">Reserve a Table</h1>
        <p className="text-neutral-400 mb-12">Secure your spot at Velvet Brew Café for an unforgettable experience</p>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Form */}
          <div className="space-y-5">
            <h2 className="text-xl font-semibold text-caramel">Your Information</h2>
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
            <div className="grid grid-cols-2 gap-4">
              <div>
                <input className={inp} type="date" min={getTodayDate()} value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={{ colorScheme: 'dark' }} />
                {errors.date && <p className="text-red-400 text-sm mt-1">{errors.date}</p>}
              </div>
              <select className={inp + ' cursor-pointer'} value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })} style={{ colorScheme: 'dark' }}>
                {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n} className="bg-[#1a1005]">{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
              </select>
            </div>
            <div>
              <textarea className={inp + ' resize-none'} rows={3} placeholder="Special requests or notes (optional)" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
            </div>
          </div>

          {/* Right: Table & Time */}
          <div className="space-y-7">
            <div>
              <h2 className="text-xl font-semibold text-caramel mb-4">Select Table Type</h2>
              <div className="grid grid-cols-2 gap-3">
                {tableTypes.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTable(t.id)}
                    className={`glass rounded-2xl p-4 text-left transition-all border-2 ${selectedTable === t.id ? 'border-caramel bg-caramel/10' : 'border-transparent hover:border-white/20'}`}
                  >
                    <div className="text-2xl mb-2">{t.icon}</div>
                    <p className="font-semibold text-sm">{t.label}</p>
                    <p className="text-xs text-neutral-400 mt-1">{t.capacity}</p>
                  </button>
                ))}
              </div>
              {errors.table && <p className="text-red-400 text-sm mt-2">{errors.table}</p>}
            </div>

            <div>
              <h2 className="text-xl font-semibold text-caramel mb-4">Select Time Slot</h2>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map(t => (
                  <button
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all border ${selectedTime === t ? 'bg-caramel text-black border-caramel' : 'glass border-white/10 hover:border-caramel/50'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {errors.time && <p className="text-red-400 text-sm mt-2">{errors.time}</p>}
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-end">
          <button
            onClick={handleSubmit}
            className="bg-caramel text-black px-10 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-all"
          >
            Confirm Reservation 🎊
          </button>
        </div>
      </div>
    </main>
  )
}
