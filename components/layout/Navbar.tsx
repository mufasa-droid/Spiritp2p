'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '/browse', label: 'Browse Guides' },
  { href: '/#how', label: 'How It Works' },
  { href: '/#become', label: 'Become a Guide' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5%] py-5 bg-warm-white/90 backdrop-blur-md border-b border-gold/10">
      {/* Logo */}
      <Link href="/" className="font-serif text-2xl font-light tracking-wide text-deep no-underline">
        S<span className="text-gold italic">e</span>rene
      </Link>

      {/* Desktop links */}
      <ul className="hidden md:flex items-center gap-8 list-none">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={cn(
                'nav-link',
                pathname === link.href && 'text-gold font-medium'
              )}
            >
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/login"
            className="bg-deep text-cream px-5 py-2 rounded-full text-sm font-medium hover:bg-gold hover:text-deep transition-all duration-200 no-underline"
          >
            Sign In
          </Link>
        </li>
      </ul>

      {/* Mobile hamburger (simple) */}
      <button className="md:hidden flex flex-col gap-1.5 p-1" aria-label="Menu">
        <span className="block w-5 h-0.5 bg-deep" />
        <span className="block w-5 h-0.5 bg-deep" />
        <span className="block w-4 h-0.5 bg-deep" />
      </button>
    </nav>
  )
}
