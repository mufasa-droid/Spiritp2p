'use client'

import { useState } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
// import StarRating from '@/components/ui/StarRating'
import { GUIDES, REVIEWS } from '@/lib/data'
import type { SessionFormat } from '@/types'

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const CAL_CELLS = [
  ...Array(6).fill(null),
  { day: 1, available: false },
  { day: 2, available: true }, { day: 3, available: true }, { day: 4, available: false },
  { day: 5, available: true }, { day: 6, available: true }, { day: 7, available: true },
  { day: 8, available: false }, { day: 9, available: true }, { day: 10, available: true },
  { day: 11, available: false }, { day: 12, available: true }, { day: 13, available: true },
  { day: 14, available: true }, { day: 15, available: false }, { day: 16, available: false },
  { day: 17, available: false }, { day: 18, available: true, today: true },
  { day: 19, available: true }, { day: 20, available: true }, { day: 21, available: true },
  { day: 22, available: false }, { day: 23, available: true }, { day: 24, available: true },
  { day: 25, available: false }, { day: 26, available: true }, { day: 27, available: true },
  { day: 28, available: true },
]
const TIME_SLOTS = [
  { time: '9:00 AM', full: true }, { time: '10:00 AM', full: false }, { time: '11:00 AM', full: false },
  { time: '12:00 PM', full: true }, { time: '2:00 PM', full: false }, { time: '3:00 PM', full: false },
  { time: '4:00 PM', full: true }, { time: '5:00 PM', full: false }, { time: '6:00 PM', full: false },
]
const SPECIALTIES_ICONS: Record<string, string> = {
  'Ancestral Healing': '🌿', 'Grief': '🕊️', 'Grief & Loss': '🕊️', 'Life Transitions': '🧭',
  'Life Direction': '🧭', 'Spiritual Crises': '⚡', 'Family & Marriage': '👪', 'Family': '👪',
  'Generational Patterns': '🌀', 'Meditation': '🧘', 'Purpose': '🎯', 'Faith & Prayer': '🙏',
}

export default function ProfilePage({ params }: { params: { id: string } }) {
  const guide = GUIDES.find((g) => g.id === params.id)
  if (!guide) notFound()

  const reviews = REVIEWS.filter((r) => r.guideId === guide.id)
  const [activeTab, setActiveTab] = useState<'about' | 'availability' | 'reviews'>('about')
  const [selectedFormat, setSelectedFormat] = useState<SessionFormat>(guide.sessionFormats[0])
  const [selectedDay, setSelectedDay] = useState(18)
  const [selectedTime, setSelectedTime] = useState('10:00 AM')

  const SESSION_FORMATS: { format: SessionFormat; icon: string }[] = [
    { format: 'Video Call', icon: '🎥' },
    { format: 'Voice Call', icon: '📞' },
    { format: 'Text Chat', icon: '💬' },
  ]

  return (
    <>
      <Navbar />
      <main>
        {/* PROFILE HERO */}
        <div
          className="mt-15 py-14 px-[5%] pb-0 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1C1410 0%, #3A2A20 100%)' }}
        >
          <div className="absolute -top-32 -right-24 w-96 h-96 rounded-full bg-gold/10 blur-3xl pointer-events-none" />
          <div className="grid md:grid-cols-[auto_1fr_auto] gap-8 items-end relative z-10">
            {/* Avatar */}
            <div
              className="w-28 h-28 rounded-full flex items-center justify-center text-5xl border-2 border-gold/30 mb-10"
              style={{ background: guide.avatarGradient }}
            >
              {guide.emoji}
            </div>

            {/* Info */}
            <div className="pb-10">
              <div className="flex gap-2 flex-wrap mb-3">
                {guide.isVerified && (
                  <span className="text-xs bg-success/20 text-green-300 px-3 py-0.5 rounded-full font-medium">
                    ✓ Identity Verified
                  </span>
                )}
                {guide.isOnline && (
                  <span className="text-xs bg-success/15 text-green-300 px-3 py-0.5 rounded-full flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-success rounded-full" />
                    Online Now
                  </span>
                )}
                <span className="text-xs bg-gold/15 text-gold-light px-3 py-0.5 rounded-full">
                  {guide.tradition}
                </span>
              </div>
              <h1 className="font-serif text-4xl font-light text-white">{guide.name}</h1>
              <p className="text-white/60 mt-1 text-sm">
                {guide.title} · {guide.location} · {guide.yearsExperience}+ years practice
              </p>
              <div className="flex items-center gap-5 mt-3">
                <span className="text-gold text-lg">{'★'.repeat(5)}</span>
                <span className="text-white/70 text-sm">
                  <strong className="text-white">{guide.rating}</strong> · {guide.reviewCount} reviews
                </span>
                <span className="text-white/70 text-sm">
                  {guide.sessionCount.toLocaleString()} sessions completed
                </span>
              </div>
            </div>

            {/* Booking Panel */}
            <div className="bg-warm-white rounded-t-2xl p-6 w-72 self-end shadow-2xl">
              <div className="font-serif text-3xl font-semibold text-deep">
                ${guide.pricePerSession}
                <span className="text-sm font-sans text-muted font-normal"> / session</span>
              </div>
              <hr className="border-sand my-4" />
              <div className="space-y-2 mb-5">
                {SESSION_FORMATS.filter((sf) => guide.sessionFormats.includes(sf.format)).map(({ format, icon }) => (
                  <button
                    key={format}
                    onClick={() => setSelectedFormat(format)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-sm text-left transition-all ${
                      selectedFormat === format
                        ? 'border-gold bg-gold/5'
                        : 'border-sand hover:border-gold/40'
                    }`}
                  >
                    <span className="text-lg">{icon}</span>
                    <span className="font-medium text-deep">{format}</span>
                    <span className="ml-auto text-xs text-muted">60 min</span>
                  </button>
                ))}
              </div>
              <Link
                href={`/book/${guide.id}`}
                className="block w-full bg-deep text-cream text-center py-3 rounded-full text-sm font-medium hover:bg-gold hover:text-deep transition-colors no-underline"
              >
                Book a Session →
              </Link>
              <p className="text-xs text-muted text-center mt-2">✦ First 15-min intro call is free</p>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="border-b border-sand bg-warm-white px-[5%] sticky top-15 z-40">
          <div className="flex gap-0">
            {(['about', 'availability', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm capitalize transition-all border-b-2 ${
                  activeTab === tab
                    ? 'text-gold border-gold font-medium'
                    : 'text-muted border-transparent hover:text-serene'
                }`}
              >
                {tab === 'reviews' ? `Reviews (${guide.reviewCount})` : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-[1fr_300px] gap-10 px-[5%] py-10 max-w-6xl mx-auto">
          <main>

            {/* ABOUT TAB */}
            {activeTab === 'about' && (
              <div className="space-y-10">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-deep mb-4 flex items-center gap-3">
                    About {guide.name.split(' ')[1] || guide.name}
                    <span className="flex-1 h-px bg-sand" />
                  </h2>
                  {guide.longBio?.split('\n\n').map((para, i) => (
                    <p key={i} className="text-sm text-serene leading-relaxed mb-4">{para}</p>
                  ))}
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-semibold text-deep mb-4 flex items-center gap-3">
                    Specialties <span className="flex-1 h-px bg-sand" />
                  </h2>
                  <div className="grid grid-cols-2 gap-3">
                    {guide.specialties.map((s) => (
                      <div key={s} className="flex items-start gap-3 p-4 bg-cream rounded-xl">
                        <span className="text-xl">{SPECIALTIES_ICONS[s] || '✨'}</span>
                        <div>
                          <div className="text-sm font-medium text-deep">{s}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-semibold text-deep mb-4 flex items-center gap-3">
                    Session Structure <span className="flex-1 h-px bg-sand" />
                  </h2>
                  <p className="text-sm text-serene leading-relaxed">
                    A typical session begins with an opening grounding (5 min), followed by deep listening where you share what has brought you to seek guidance (20 min). The core involves oracular consultation and wisdom dialogue, drawing from {guide.tradition} traditions to offer perspective and insight (25 min). Sessions close with practical guidance and time for questions (10 min).
                  </p>
                </div>
              </div>
            )}

            {/* AVAILABILITY TAB */}
            {activeTab === 'availability' && (
              <div>
                <h2 className="font-serif text-2xl font-semibold text-deep mb-6 flex items-center gap-3">
                  Choose a Date & Time <span className="flex-1 h-px bg-sand" />
                </h2>
                <div className="bg-cream rounded-2xl p-6">
                  <div className="flex justify-between items-center mb-5">
                    <button className="w-8 h-8 border border-sand rounded-full text-muted hover:border-gold hover:text-gold transition-colors">‹</button>
                    <span className="font-medium text-deep">February 2026</span>
                    <button className="w-8 h-8 border border-sand rounded-full text-muted hover:border-gold hover:text-gold transition-colors">›</button>
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {DAYS.map((d) => (
                      <div key={d} className="text-center text-xs text-muted font-medium py-1">{d}</div>
                    ))}
                    {CAL_CELLS.map((cell, i) => (
                      <div
                        key={i}
                        onClick={() => cell?.available && !cell?.day && null || (cell?.available && setSelectedDay(cell.day))}
                        className={`text-center py-2 text-sm rounded-lg transition-all ${
                          !cell ? '' :
                          !cell.available ? 'text-sand cursor-not-allowed' :
                          selectedDay === cell.day ? 'bg-deep text-cream font-semibold cursor-pointer' :
                          cell.today ? 'text-gold font-bold border border-gold cursor-pointer' :
                          'text-serene cursor-pointer hover:bg-gold/15'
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
                      <span className="text-xs text-muted bg-warm-white px-2 py-0.5 rounded-full">WAT (Lagos)</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {TIME_SLOTS.map(({ time, full }) => (
                        <button
                          key={time}
                          disabled={full}
                          onClick={() => setSelectedTime(time)}
                          className={`py-2 text-xs rounded-lg border transition-all ${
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

                <div className="mt-6">
                  <Link
                    href={`/book/${guide.id}`}
                    className="btn-primary"
                  >
                    Continue to Booking →
                  </Link>
                </div>
              </div>
            )}

            {/* REVIEWS TAB */}
            {activeTab === 'reviews' && (
              <div>
                <h2 className="font-serif text-2xl font-semibold text-deep mb-6 flex items-center gap-3">
                  Client Reviews <span className="flex-1 h-px bg-sand" />
                </h2>

                {/* Summary */}
                <div className="flex gap-8 items-center bg-cream rounded-2xl p-6 mb-6">
                  <div className="text-center">
                    <div className="font-serif text-5xl font-light text-deep">{guide.rating}</div>
                    <div className="text-gold text-lg mt-1">{'★'.repeat(5)}</div>
                    <div className="text-xs text-muted mt-1">{guide.reviewCount} reviews</div>
                  </div>
                  <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((star) => {
                      const pct = star === 5 ? 88 : star === 4 ? 9 : star === 3 ? 2 : star === 2 ? 1 : 0.5
                      return (
                        <div key={star} className="flex items-center gap-2 text-xs text-muted">
                          <span>{star}★</span>
                          <div className="flex-1 h-1.5 bg-sand rounded-full overflow-hidden">
                            <div className="h-full bg-gold rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <span>{Math.round((pct / 100) * guide.reviewCount)}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Review cards */}
                <div className="divide-y divide-sand">
                  {reviews.map((review) => (
                    <div key={review.id} className="py-6">
                      <div className="flex justify-between mb-2">
                        <span className="font-medium text-sm text-deep">{review.authorName}</span>
                        <span className="text-xs text-muted">{review.date}</span>
                      </div>
                      <div className="text-gold text-sm mb-2">{'★'.repeat(review.rating)}</div>
                      <p className="text-sm text-serene leading-relaxed">{review.text}</p>
                    </div>
                  ))}
                  {reviews.length === 0 && (
                    <p className="text-muted text-sm py-6">No reviews yet.</p>
                  )}
                </div>
              </div>
            )}
          </main>

          {/* SIDEBAR */}
          <aside className="space-y-4">
            <div className="bg-warm-white border border-sand rounded-2xl p-5">
              <h3 className="font-serif text-base font-semibold text-deep mb-4">Quick Facts</h3>
              <div className="space-y-3">
                {[
                  ['Experience', `${guide.yearsExperience}+ years`],
                  ['Sessions', guide.sessionCount.toLocaleString()],
                  ['Response time', guide.responseTime],
                  ['Location', guide.location],
                  ['Formats', guide.sessionFormats.join(', ')],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-sm">
                    <span className="text-muted">{k}</span>
                    <span className="font-medium text-deep text-right max-w-[55%]">{v}</span>
                  </div>
                ))}
              </div>
              <hr className="border-sand my-4" />
              <p className="text-xs font-medium text-deep mb-2">Languages</p>
              <div className="flex flex-wrap gap-1.5">
                {guide.languages.map((l) => (
                  <span key={l} className="text-xs text-amber bg-amber/8 px-2.5 py-0.5 rounded-full">{l}</span>
                ))}
              </div>
            </div>

            <div className="bg-warm-white border border-sand rounded-2xl p-5">
              <h3 className="font-serif text-base font-semibold text-deep mb-4">Similar Guides</h3>
              {GUIDES.filter((g) => g.id !== guide.id && g.tradition === guide.tradition).slice(0, 3).map((g) => (
                <Link key={g.id} href={`/profile/${g.id}`} className="flex gap-3 items-center py-3 border-b border-sand last:border-0 no-underline hover:opacity-70 transition-opacity">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0" style={{ background: g.avatarGradient }}>
                    {g.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-deep">{g.name}</div>
                    <div className="text-xs text-muted">{g.title.split(' ')[0]} {g.title.split(' ')[1]}</div>
                  </div>
                  <span className="text-sm text-gold font-medium">${g.pricePerSession}</span>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  )
}
