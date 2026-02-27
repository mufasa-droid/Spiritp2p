import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import GuideCard from '@/components/ui/GuideCard'
import { GUIDES, CATEGORIES } from '@/lib/data'

const STATS = [
  { num: '500+', label: 'Verified Guides' },
  { num: '12k+', label: 'Sessions Held' },
  { num: '98%', label: 'Satisfaction Rate' },
]

const HOW_STEPS = [
  {
    num: '01',
    icon: '🔍',
    title: 'Describe your situation',
    desc: 'Tell us what you\'re going through — relationship struggles, grief, life direction, spiritual questions. No judgment, complete privacy.',
  },
  {
    num: '02',
    icon: '🧭',
    title: 'Match with a guide',
    desc: 'Browse profiles filtered by tradition, specialty, and language. Read reviews, watch intro videos, and choose who resonates with you.',
  },
  {
    num: '03',
    icon: '🌿',
    title: 'Book a private session',
    desc: 'Schedule a video, voice, or text session at your convenience. Pay securely and receive guidance from wherever you are in the world.',
  },
]

const TESTIMONIALS = [
  {
    quote: 'After losing my mother, I felt completely lost. Elder Amara helped me understand grief from my cultural roots — something no therapist had ever offered me.',
    name: 'Kemi A.',
    from: 'Lagos, Nigeria',
  },
  {
    quote: 'One session with Swami Priya gave me more clarity than five years of overthinking. I\'m finally at peace with the direction of my life.',
    name: 'James T.',
    from: 'Accra, Ghana',
  },
]

const HERO_CARDS = GUIDES.slice(0, 3)

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ── HERO ── */}
        <section className="min-h-screen grid md:grid-cols-2 items-center px-[5%] pt-28 pb-16 relative overflow-hidden">
          {/* Glow effects */}
          <div className="absolute -top-48 -right-24 w-125 h-125 rounded-full bg-gold/8 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 left-[10%] w-80 h-80 rounded-full bg-amber/6 blur-3xl pointer-events-none" />

          {/* Text */}
          <div className="z-10">
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/25 text-gold px-4 py-1.5 rounded-full text-xs tracking-widest uppercase mb-8 animate-fade-up">
              <span className="text-[10px]">✦</span> Trusted Spiritual Guidance
            </div>

            <h1 className="font-serif text-5xl md:text-6xl font-light text-deep leading-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Find your <em className="text-gold italic">guide</em> through life&apos;s deepest questions
            </h1>

            <p className="text-muted text-lg leading-relaxed mt-6 max-w-md animate-fade-up" style={{ animationDelay: '0.2s' }}>
              Connect with verified spiritual leaders, healers, and counselors — one-on-one sessions for clarity, healing, and inner peace.
            </p>

            <div className="flex gap-4 flex-wrap mt-10 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <Link href="/browse" className="btn-primary">Browse Spiritual Guides →</Link>
              <Link href="/#how" className="btn-secondary">How it works</Link>
            </div>

            <div className="flex gap-10 mt-14 animate-fade-up" style={{ animationDelay: '0.4s' }}>
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-serif text-3xl font-semibold text-deep">{s.num}</div>
                  <div className="text-xs text-muted mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Cards Stack */}
          <div className="flex justify-center items-center z-10 mt-12 md:mt-0 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="relative w-72 h-105">
              {HERO_CARDS.map((guide, i) => {
                const rotations = [-4, 1.5, -1]
                const tops = [0, 40, 80]
                const lefts = [0, 50, 30]
                const zIndexes = [1, 2, 3]
                return (
                  <div
                    key={guide.id}
                    className="absolute bg-warm-white border border-sand rounded-2xl p-5 w-60 shadow-xl"
                    style={{
                      transform: `rotate(${rotations[i]}deg)`,
                      top: tops[i],
                      left: lefts[i],
                      zIndex: zIndexes[i],
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-3"
                      style={{ background: guide.avatarGradient }}
                    >
                      {guide.emoji}
                    </div>
                    <div className="font-serif text-base font-semibold text-deep">{guide.name}</div>
                    <div className="text-xs text-muted mt-0.5">{guide.title}</div>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {guide.specialties.slice(0, 2).map((s) => (
                        <span key={s} className="text-[10px] text-amber bg-amber/10 px-2 py-0.5 rounded-full">{s}</span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-xs text-muted"><span className="text-gold">★</span> {guide.rating}</span>
                      <button className="text-xs bg-deep text-cream px-3 py-1 rounded-full hover:bg-gold hover:text-deep transition-colors">
                        Book
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section id="how" className="bg-cream py-24 px-[5%]">
          <div className="section-label">Simple Process</div>
          <h2 className="section-title">Three steps to clarity</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-14">
            {HOW_STEPS.map((step, i) => (
              <div
                key={step.num}
                className="bg-warm-white rounded-2xl p-8 border border-sand relative overflow-hidden card-hover animate-fade-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="absolute top-2 right-4 font-serif text-6xl font-light text-gold/15 leading-none select-none">
                  {step.num}
                </div>
                <div className="text-3xl mb-4">{step.icon}</div>
                <h3 className="font-serif text-xl font-semibold text-deep mb-2">{step.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── BROWSE BY NEED ── */}
        <section className="py-20 px-[5%]">
          <div className="section-label">Find By Topic</div>
          <h2 className="section-title">What are you seeking?</h2>
          <div className="flex flex-wrap gap-3 mt-8">
            {CATEGORIES.map((cat, i) => (
              <Link
                key={cat.label}
                href={`/browse?category=${encodeURIComponent(cat.label)}`}
                className={`flex items-center gap-2 px-5 py-3 rounded-full border-[1.5px] text-sm transition-all duration-200 no-underline ${
                  i === 0
                    ? 'bg-deep text-cream border-deep'
                    : 'border-sand text-serene hover:bg-deep hover:text-cream hover:border-deep'
                }`}
              >
                {cat.emoji} {cat.label}
              </Link>
            ))}
          </div>
        </section>

        {/* ── FEATURED GUIDES ── */}
        <section className="pt-0 pb-20 px-[5%]">
          <div className="section-label">Featured Guides</div>
          <h2 className="section-title">Meet our spiritual leaders</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {GUIDES.map((guide, i) => (
              <GuideCard
                key={guide.id}
                guide={guide}
                variant="grid"
                animationDelay={`${i * 0.08}s`}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/browse" className="btn-primary">
              Browse All 500+ Guides →
            </Link>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="bg-deep py-24 px-[5%]">
          <div className="text-xs tracking-widest uppercase text-gold-light mb-3">Real Voices</div>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-white leading-tight mb-12">
            What seekers are saying
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 animate-fade-up"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <p className="font-serif text-lg italic text-white leading-relaxed mb-6">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">👤</span>
                  <div>
                    <div className="text-sm font-medium text-white">{t.name}</div>
                    <div className="text-xs text-white/40">{t.from}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA BANNER ── */}
        <section className="bg-linear-to-br from-cream to-sand py-24 px-[5%] text-center">
          <div className="section-label">Begin Your Journey</div>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-deep mb-4">
            Ready to find your guide?
          </h2>
          <p className="text-muted mb-10">It takes less than 2 minutes. Your first consultation is free.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/browse" className="btn-primary">Find My Guide →</Link>
            <Link href="/login?tab=signup&role=guide" className="btn-secondary">
              Are you a spiritual leader? Join us
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
