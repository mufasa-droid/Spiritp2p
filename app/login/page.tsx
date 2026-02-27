'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { GUIDES } from '@/lib/data'

type Mode = 'login' | 'signup'
type Role = 'seeker' | 'guide'

const TRADITIONS = [
  'African Traditional', 'Christian', 'Islamic', 'Hindu / Vedic',
  'Buddhist', 'Jewish', 'Interfaith', 'New Age / Holistic',
]

function getStrength(pw: string): { score: number; label: string; color: string } {
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Z]/.test(pw)) score++
  if (/[0-9]/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong']
  const colors = ['', '#C45A3A', '#C4963A', '#4A9B6B', '#4A9B6B']
  return { score, label: pw ? labels[score] : 'Enter a password', color: colors[score] }
}

export default function LoginPage() {
  const router = useRouter()
  const [mode, setMode] = useState<Mode>('login')
  const [role, setRole] = useState<Role>('seeker')
  const [showPw, setShowPw] = useState(false)
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; msg: string } | null>(null)

  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [signupForm, setSignupForm] = useState({
    firstName: '', lastName: '', email: '', password: '', confirmPw: '', tradition: '',
  })

  const pwStrength = getStrength(signupForm.password)

  function handleLogin() {
    if (!loginForm.email || !loginForm.password) {
      setAlert({ type: 'error', msg: 'Please fill in all fields.' })
      return
    }
    if (!loginForm.email.includes('@')) {
      setAlert({ type: 'error', msg: 'Please enter a valid email address.' })
      return
    }
    setAlert({ type: 'success', msg: 'Signing you in…' })
    setTimeout(() => router.push('/'), 1200)
  }

  function handleSignup() {
    const { firstName, email, password, confirmPw } = signupForm
    if (!firstName || !email || !password || !confirmPw) {
      setAlert({ type: 'error', msg: 'Please fill in all required fields.' })
      return
    }
    if (!email.includes('@')) {
      setAlert({ type: 'error', msg: 'Please enter a valid email address.' })
      return
    }
    if (password.length < 8) {
      setAlert({ type: 'error', msg: 'Password must be at least 8 characters.' })
      return
    }
    if (password !== confirmPw) {
      setAlert({ type: 'error', msg: 'Passwords do not match.' })
      return
    }
    setAlert({ type: 'success', msg: 'Account created! Redirecting…' })
    setTimeout(() => router.push('/'), 1400)
  }

  return (
    <div className="flex min-h-screen">

      {/* LEFT DECORATIVE PANEL */}
      <div
        className="hidden lg:flex flex-1 flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1C1410 0%, #3A2A20 100%)' }}
      >
        <div className="absolute -top-36 -left-24 w-96 h-96 rounded-full bg-gold/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-amber/8 blur-3xl pointer-events-none" />

        <Link href="/" className="font-serif text-2xl font-light text-white/85 no-underline z-10">
          S<span className="text-gold italic">e</span>rene
        </Link>

        <div className="z-10">
          <h2 className="font-serif text-4xl font-light text-white leading-snug mb-4">
            Your journey to <em className="text-gold-light italic">clarity</em><br />begins here
          </h2>
          <p className="text-white/50 text-sm leading-relaxed max-w-sm">
            Join thousands who have found peace, purpose, and guidance through our community of verified spiritual leaders.
          </p>

          {/* Floating guide cards */}
          <div className="mt-10 space-y-3">
            {GUIDES.slice(0, 3).map((g, i) => (
              <div
                key={g.id}
                className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 animate-float"
                style={{
                  animationDelay: `${i}s`,
                  marginLeft: `${[0, 24, 12][i]}px`,
                }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0"
                  style={{ background: g.avatarGradient }}
                >
                  {g.emoji}
                </div>
                <div>
                  <div className="text-sm font-medium text-white/85">{g.name}</div>
                  <div className="text-xs text-white/40">{g.title.split(' ').slice(0, 2).join(' ')}</div>
                </div>
                <div className="ml-auto text-xs text-gold-light">★ {g.rating}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-white/25 text-xs z-10">
          500+ guides · 12k+ sessions · 98% satisfaction
        </div>
      </div>

      {/* RIGHT AUTH PANEL */}
      <div className="flex-1 lg:max-w-md lg:flex-none bg-warm-white flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-sm">

          {/* Mobile logo */}
          <Link href="/" className="block lg:hidden font-serif text-2xl font-light text-deep no-underline mb-8">
            S<span className="text-gold italic">e</span>rene
          </Link>

          {/* Mode Toggle */}
          <div className="flex bg-cream rounded-full p-1 mb-8">
            {(['login', 'signup'] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setAlert(null) }}
                className={`flex-1 py-2.5 rounded-full text-sm font-medium transition-all ${
                  mode === m ? 'bg-deep text-cream' : 'text-muted hover:text-serene'
                }`}
              >
                {m === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          {/* Alert */}
          {alert && (
            <div className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm mb-5 ${
              alert.type === 'success'
                ? 'bg-success/10 text-green-700 border border-success/25'
                : 'bg-error/8 text-red-700 border border-error/20'
            }`}>
              {alert.type === 'success' ? '✓' : '⚠'} {alert.msg}
            </div>
          )}

          {/* ── LOGIN ── */}
          {mode === 'login' && (
            <>
              <h1 className="font-serif text-3xl font-light text-deep mb-1">Welcome back</h1>
              <p className="text-sm text-muted mb-6">Sign in to access your sessions and guides</p>

              {/* Social */}
              <div className="space-y-3 mb-5">
                <button className="w-full flex items-center justify-center gap-2 py-3 border border-sand rounded-xl text-sm font-medium hover:border-gold/50 transition-colors">
                  🌐 Continue with Google
                </button>
                <button className="w-full flex items-center justify-center gap-2 py-3 border border-sand rounded-xl text-sm font-medium hover:border-gold/50 transition-colors">
                  📘 Continue with Facebook
                </button>
              </div>

              <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px bg-sand" />
                <span className="text-xs text-muted">or sign in with email</span>
                <div className="flex-1 h-px bg-sand" />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-deep mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                    className="form-input"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-medium text-deep">Password</label>
                    <a href="#" className="text-xs text-gold hover:underline">Forgot password?</a>
                  </div>
                  <div className="relative">
                    <input
                      type={showPw ? 'text' : 'password'}
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      className="form-input pr-10"
                      placeholder="Enter your password"
                    />
                    <button
                      onClick={() => setShowPw(!showPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-gold"
                      type="button"
                    >
                      {showPw ? '🙈' : '👁'}
                    </button>
                  </div>
                </div>
                <label className="flex items-center gap-2 text-sm text-muted cursor-pointer">
                  <input type="checkbox" className="accent-gold" />
                  Remember me for 30 days
                </label>
              </div>

              <button
                onClick={handleLogin}
                className="w-full mt-6 bg-deep text-cream py-3.5 rounded-full text-sm font-medium hover:bg-gold hover:text-deep transition-colors"
              >
                Sign In →
              </button>
              <p className="text-center text-sm text-muted mt-5">
                No account?{' '}
                <button onClick={() => setMode('signup')} className="text-gold font-medium hover:underline">
                  Create one for free
                </button>
              </p>
            </>
          )}

          {/* ── SIGNUP ── */}
          {mode === 'signup' && (
            <>
              <h1 className="font-serif text-3xl font-light text-deep mb-1">Create account</h1>
              <p className="text-sm text-muted mb-6">Join Serene — free to get started</p>

              <button className="w-full flex items-center justify-center gap-2 py-3 border border-sand rounded-xl text-sm font-medium hover:border-gold/50 transition-colors mb-5">
                🌐 Continue with Google
              </button>

              <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px bg-sand" />
                <span className="text-xs text-muted">or sign up with email</span>
                <div className="flex-1 h-px bg-sand" />
              </div>

              <div className="space-y-4">
                {/* Role */}
                <div>
                  <label className="block text-xs font-medium text-deep mb-2">I am joining as a…</label>
                  <div className="grid grid-cols-2 gap-3">
                    {([['seeker', '🔍', 'Seeker', 'Looking for guidance'], ['guide', '🌿', 'Spiritual Guide', 'I offer guidance']] as const).map(
                      ([r, emoji, name, desc]) => (
                        <button
                          key={r}
                          onClick={() => setRole(r as Role)}
                          className={`border-2 rounded-xl p-3 text-center transition-all ${
                            role === r ? 'border-gold bg-gold/5' : 'border-sand hover:border-gold/40'
                          }`}
                        >
                          <div className="text-xl mb-1">{emoji}</div>
                          <div className="text-xs font-medium text-deep">{name}</div>
                          <div className="text-[10px] text-muted mt-0.5">{desc}</div>
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Name */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-deep mb-1.5">First Name</label>
                    <input
                      value={signupForm.firstName}
                      onChange={(e) => setSignupForm({ ...signupForm, firstName: e.target.value })}
                      className="form-input"
                      placeholder="Kemi"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-deep mb-1.5">Last Name</label>
                    <input
                      value={signupForm.lastName}
                      onChange={(e) => setSignupForm({ ...signupForm, lastName: e.target.value })}
                      className="form-input"
                      placeholder="Adeyemi"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-deep mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={signupForm.email}
                    onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                    className="form-input"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-deep mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      type={showPw ? 'text' : 'password'}
                      value={signupForm.password}
                      onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                      className="form-input pr-10"
                      placeholder="Create a strong password"
                    />
                    <button onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" type="button">
                      {showPw ? '🙈' : '👁'}
                    </button>
                  </div>
                  {signupForm.password && (
                    <div className="mt-2">
                      <div className="flex gap-1 mb-1">
                        {[1, 2, 3, 4].map((i) => (
                          <div
                            key={i}
                            className="flex-1 h-1 rounded-full transition-all"
                            style={{
                              background: i <= pwStrength.score ? pwStrength.color : '#E8DFD0',
                            }}
                          />
                        ))}
                      </div>
                      <p className="text-xs" style={{ color: pwStrength.color }}>{pwStrength.label}</p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-deep mb-1.5">Confirm Password</label>
                  <input
                    type="password"
                    value={signupForm.confirmPw}
                    onChange={(e) => setSignupForm({ ...signupForm, confirmPw: e.target.value })}
                    className="form-input"
                    placeholder="Repeat your password"
                  />
                </div>

                {/* Guide tradition */}
                {role === 'guide' && (
                  <div>
                    <label className="block text-xs font-medium text-deep mb-1.5">Your Tradition / Specialty</label>
                    <select
                      value={signupForm.tradition}
                      onChange={(e) => setSignupForm({ ...signupForm, tradition: e.target.value })}
                      className="form-input"
                    >
                      <option value="">Select your tradition</option>
                      {TRADITIONS.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                )}
              </div>

              <p className="text-xs text-muted text-center mt-4 leading-relaxed">
                By creating an account you agree to our{' '}
                <a href="#" className="text-gold hover:underline">Terms of Service</a> and{' '}
                <a href="#" className="text-gold hover:underline">Privacy Policy</a>.
              </p>

              <button
                onClick={handleSignup}
                className="w-full mt-4 bg-deep text-cream py-3.5 rounded-full text-sm font-medium hover:bg-gold hover:text-deep transition-colors"
              >
                Create My Account →
              </button>
              <p className="text-center text-sm text-muted mt-5">
                Already have an account?{' '}
                <button onClick={() => setMode('login')} className="text-gold font-medium hover:underline">
                  Sign in
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
