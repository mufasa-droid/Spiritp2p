import Link from 'next/link'

const FOOTER_LINKS = [
  { href: '/browse', label: 'Browse Guides' },
  { href: '/#how', label: 'How It Works' },
  { href: '/#become', label: 'Become a Guide' },
  { href: '/login', label: 'Sign In' },
  { href: '#', label: 'Privacy Policy' },
  { href: '#', label: 'Terms of Service' },
]

export default function Footer() {
  return (
    <footer className="bg-deep text-white/40 py-10 px-[5%] text-center text-sm">
      <Link href="/" className="font-serif text-2xl font-light text-white/80 no-underline">
        S<span className="text-gold-light italic">e</span>rene
      </Link>
      <ul className="flex flex-wrap justify-center gap-6 list-none mt-5 mb-4">
        {FOOTER_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-white/40 text-xs no-underline hover:text-gold-light transition-colors">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-2">© {new Date().getFullYear()} Serene · Connecting seekers with guides worldwide</p>
    </footer>
  )
}
