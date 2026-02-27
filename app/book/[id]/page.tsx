'use client'

import { useState } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import { GUIDES } from '@/lib/data'
import type { SessionFormat } from '@/types'

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const CAL_CELLS = [
  ...Array(6).fill(null),
  { day: 1, available: false }, { day: 2, available: true }, { day: 3, available: true },
  { day: 4, available: false }, { day: 5, available: true }, { day: 6, available: true },
  { day: 7, available: true }, { day: 8, available: false }, { day: 9, available: true },
  { day: 10, available: true }, { day: 11, available: false }, { day: 12, available: true },
  { day: 13, available: true }, { day: 14, available: true }, { day: 15, available: false },
  { day: 16, available: false }, { day: 17, available: false }, { day: 18, available: true, today: true },
  { day: 19, available: true }, { day: 20, available: true }, { day: 21, available: true },
  { day: 22, available: false }, { day: 23, available: true }, { day: 24, available: true },
  { day: 25, available: false }, { day: 26, available: true }, { day: 27, available: true },
  { day: 28, available: true },
]
const TIME_SLOTS = [
  { time: '9:00 AM', full: true }, { time: '10:00 AM', full: false },
  { time: '11:00 AM', full: false }, { time: '12:00 PM', full: true },
  { time: '2:00 PM', full: false }, { time: '3:00 PM', full: false },
  { time: '4:00 PM', full: true }, { time: '5:00 PM', full: false },
  { time: '6:00 PM', full: false }, { time: '7:00 PM', full: false },
]
const PAY_METHODS = ['💳 Card', '🏦 Bank Transfer', '📱 Paystack', '🌍 Flutterwave']

export default function BookPage({ params }: { params: { id: string } }) {
  const guide = GUIDES.find((g) => g.id === params.id)
  if (!guide) notFound()

  const [selectedFormat, setSelectedFormat] = useState<SessionFormat>('Video Call')
  const [selectedDay, setSelectedDay] = useState(18)
  const [selectedTime, setSelectedTime] = useState('10:00 AM')
  const [payMethod, setPayMethod] = useState('💳 Card')
  const [showSuccess, setShowSuccess] = useState(false)
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', message: '', referral: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const SESSION_FORMATS: { format: SessionFormat; icon: string }[] = [
    { format: 'Video Call', icon: '🎥' },
    { format: 'Voice Call', icon: '📞' },
    { format: 'Text Chat', icon: '💬' },
  ]

  function validate() {
    const e: Record<string, string> = {}
    if (!form.firstName) e.firstName = 'Required'
    if (!form.email) e.email = 'Required'
    else if (!form.email.includes('@')) e.email = 'Invalid email'
    if (!form.phone) e.phone = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleConfirm() {
    if (validate()) setShowSuccess(true)
  }

  const totalPrice = guide.pricePerSession + 4 - 4 // session + fee - first-time discount

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-cream">
        {/* PROGRESS BAR */}
        <div className="bg-warm-white border-b border-sand pt-18">
          <div className="flex justify-center items-center gap-4 py-4 px-[5%]">
            {['Session Details', 'Your Info', 'Payment'].map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                {i > 0 && <div className="w-12 h-0.5 bg-sand" />}
                <div className="flex items-center gap-2 text-sm">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${
                    i === 0 ? 'bg-deep text-cream' : 'border-2 border-sand text-muted'
                  }`}>
                    {i + 1}
                  </div>
                  <span className={i === 0 ? 'text-deep font-medium' : 'text-muted'}>{step}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-[1fr_360px] gap-6 px-[5%] py-10 max-w-5xl mx-auto">
          {/* FORM */}
          <div className="space-y-5">

            {/* 1. Session Type */}
            <div className="bg-warm-white border border-sand rounded-2xl p-6">
              <h2 className="font-serif text-xl font-semibold text-deep mb-5 flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-deep text-cream text-xs flex items-center justify-center font-sans">1</span>
                Choose Session Type
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {SESSION_FORMATS.filter((sf) => guide.sessionFormats.includes(sf.format)).map(({ format, icon }) => (
                  <button
                    key={format}
                    onClick={() => setSelectedFormat(format)}
                    className={`border-2 rounded-xl p-4 text-center transition-all ${
                      selectedFormat === format
                        ? 'border-gold bg-gold/5'
                        : 'border-sand hover:border-gold/40'
                    }`}
                  >
                    <div className="text-2xl mb-1">{icon}</div>
                    <div className="text-sm font-medium text-deep">{format}</div>
                    <div className="text-xs text-muted mt-0.5">60 min</div>
                    <div className="text-xs text-gold mt-1 font-medium">${guide.pricePerSession}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Date & Time */}
            <div className="bg-warm-white border border-sand rounded-2xl p-6">
              <h2 className="font-serif text-xl font-semibold text-deep mb-5 flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-deep text-cream text-xs flex items-center justify-center font-sans">2</span>
                Select Date & Time
              </h2>

              {/* Calendar */}
              <div className="flex justify-between items-center mb-4">
                <button className="w-8 h-8 border border-sand rounded-full text-muted hover:border-gold hover:text-gold transition-colors">‹</button>
                <span className="font-medium text-deep text-sm">February 2026</span>
                <button className="w-8 h-8 border border-sand rounded-full text-muted hover:border-gold hover:text-gold transition-colors">›</button>
              </div>
              <div className="grid grid-cols-7 gap-1 mb-1">
                {DAYS.map((d) => (
                  <div key={d} className="text-center text-xs text-muted font-medium py-1">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {CAL_CELLS.map((cell, i) => (
                  <div
                    key={i}
                    onClick={() => cell?.available && setSelectedDay(cell.day)}
                    className={`text-center py-2 text-sm rounded-lg transition-all ${
                      !cell ? '' :
                      !cell.available ? 'text-sand cursor-not-allowed' :
                      selectedDay === cell.day ? 'bg-deep text-cream font-semibold cursor-pointer' :
                      cell.today ? 'text-gold font-bold border border-gold cursor-pointer hover:bg-gold/10' :
                      'text-serene cursor-pointer hover:bg-gold/10 rounded-lg'
                    }`}
                  >
                    {cell?.day || ''}
                  </div>
                ))}
              </div>

              {/* Time Slots */}
              <div className="mt-5">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-medium text-deep">Available times — Feb {selectedDay}</span>
                  <span className="text-xs text-muted bg-cream px-2 py-0.5 rounded-full">WAT (Lagos)</span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {TIME_SLOTS.map(({ time, full }) => (
                    <button
                      key={time}
                      disabled={full}
                      onClick={() => setSelectedTime(time)}
                      className={`py-2 text-xs rounded-lg border-[1.5px] transition-all ${
                        full ? 'text-sand border-sand cursor-not-allowed line-through' :
                        selectedTime === time ? 'bg-gold text-white border-gold font-medium' :
                        'border-sand bg-warm-white hover:border-gold hover:text-gold'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Your Info */}
            <div className="bg-warm-white border border-sand rounded-2xl p-6">
              <h2 className="font-serif text-xl font-semibold text-deep mb-5 flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-deep text-cream text-xs flex items-center justify-center font-sans">3</span>
                Your Information
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-deep mb-1.5">First Name</label>
                  <input
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    className={`form-input ${errors.firstName ? 'border-error' : ''}`}
                    placeholder="Kemi"
                  />
                  {errors.firstName && <p className="text-xs text-error mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-deep mb-1.5">Last Name</label>
                  <input
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    className="form-input"
                    placeholder="Adeyemi"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-deep mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`form-input ${errors.email ? 'border-error' : ''}`}
                    placeholder="kemi@example.com"
                  />
                  {errors.email && <p className="text-xs text-error mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-deep mb-1.5">WhatsApp / Phone</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={`form-input ${errors.phone ? 'border-error' : ''}`}
                    placeholder="+234 800 000 0000"
                  />
                  {errors.phone && <p className="text-xs text-error mt-1">{errors.phone}</p>}
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-deep mb-1.5">
                    What brings you to this session? <span className="text-muted">(optional but helpful)</span>
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="form-input resize-none min-h-20"
                    placeholder="Share a little about what you're going through or hoping to explore…"
                  />
                </div>
              </div>
            </div>

            {/* 4. Payment */}
            <div className="bg-warm-white border border-sand rounded-2xl p-6">
              <h2 className="font-serif text-xl font-semibold text-deep mb-5 flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-deep text-cream text-xs flex items-center justify-center font-sans">4</span>
                Payment
              </h2>
              <div className="flex flex-wrap gap-2 mb-5">
                {PAY_METHODS.map((m) => (
                  <button
                    key={m}
                    onClick={() => setPayMethod(m)}
                    className={`px-4 py-2 border-2 rounded-xl text-sm transition-all ${
                      payMethod === m
                        ? 'border-gold bg-gold/5 font-medium text-deep'
                        : 'border-sand text-muted hover:border-gold/40'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              {payMethod === '💳 Card' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-deep mb-1.5">Cardholder Name</label>
                    <input className="form-input" placeholder="Name as on card" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-deep mb-1.5">Card Number</label>
                    <input className="form-input" placeholder="0000  0000  0000  0000" maxLength={19} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-deep mb-1.5">Expiry Date</label>
                      <input className="form-input" placeholder="MM / YY" maxLength={7} />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-deep mb-1.5">CVV</label>
                      <input className="form-input" placeholder="•••" maxLength={4} />
                    </div>
                  </div>
                </div>
              )}
              {payMethod !== '💳 Card' && (
                <div className="bg-cream rounded-xl p-5 text-center text-sm text-muted">
                  <p className="mb-1 font-medium text-deep">Redirect to {payMethod.split(' ').slice(1).join(' ')}</p>
                  <p>You&apos;ll be securely redirected to complete payment after confirming your booking details.</p>
                </div>
              )}
            </div>
          </div>

          {/* ORDER SUMMARY */}
          <aside>
            <div className="bg-warm-white border border-sand rounded-2xl p-6 sticky top-24">
              <h3 className="font-serif text-xl font-semibold text-deep mb-5">Session Summary</h3>

              {/* Guide preview */}
              <div className="flex gap-3 items-center pb-5 border-b border-sand mb-5">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-2xl shrink-0"
                  style={{ background: guide.avatarGradient }}
                >
                  {guide.emoji}
                </div>
                <div>
                  <div className="font-semibold text-deep text-sm">{guide.name}</div>
                  <div className="text-xs text-muted">{guide.title}</div>
                  <div className="text-xs text-gold mt-0.5">★ {guide.rating} · {guide.reviewCount} reviews</div>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3 mb-5">
                {[
                  ['Session Type', selectedFormat],
                  ['Date', `Feb ${selectedDay}, 2026`],
                  ['Time', `${selectedTime} (WAT)`],
                  ['Duration', '60 minutes'],
                  ['Format', 'Online · Zoom link sent'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-sm">
                    <span className="text-muted">{k}</span>
                    <span className="font-medium text-serene text-right">{v}</span>
                  </div>
                ))}
              </div>

              {/* Price breakdown */}
              <div className="border-t border-sand pt-4 space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Session fee</span>
                  <span>${guide.pricePerSession}.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Platform fee</span>
                  <span>$4.00</span>
                </div>
                <div className="flex justify-between text-sm text-success">
                  <span>First-session discount</span>
                  <span>−$4.00</span>
                </div>
              </div>
              <div className="flex justify-between items-center border-t border-sand pt-4">
                <span className="font-semibold text-deep">Total Due</span>
                <span className="font-serif text-2xl font-semibold text-deep">${totalPrice}</span>
              </div>

              <button
                onClick={handleConfirm}
                className="w-full mt-5 bg-deep text-cream py-3.5 rounded-full text-sm font-medium hover:bg-gold hover:text-deep transition-colors"
              >
                Confirm Booking →
              </button>
              <p className="text-xs text-muted text-center mt-3 leading-relaxed">
                🔒 Secure payment · <strong>Full refund</strong> if cancelled 24h before
              </p>
            </div>
          </aside>
        </div>
      </main>

      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div className="fixed inset-0 bg-deep/75 z-50 flex items-center justify-center p-4">
          <div className="bg-warm-white rounded-2xl p-10 max-w-md w-full text-center animate-pop-in">
            <div className="text-5xl mb-4">🌿</div>
            <h2 className="font-serif text-3xl font-light text-deep mb-2">Session Booked!</h2>
            <p className="text-sm text-muted leading-relaxed mb-6">
              Your session with {guide.name} is confirmed. A confirmation and Zoom link have been sent to your email.
            </p>
            <div className="bg-cream rounded-xl p-4 mb-6 text-sm text-serene text-left">
              <strong className="block text-deep mb-1">Your Session Details</strong>
              {guide.name} · {selectedFormat}<br />
              February {selectedDay}, 2026 · {selectedTime} (WAT)<br />
              Duration: 60 minutes
            </div>
            <Link
              href="/"
              className="block bg-deep text-cream py-3 rounded-full text-sm font-medium hover:bg-gold hover:text-deep transition-colors no-underline"
            >
              Return to Home
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
