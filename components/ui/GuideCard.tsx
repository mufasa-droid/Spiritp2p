import Link from 'next/link'
import type { Guide } from '@/types'
import { cn } from '@/lib/utils'

interface GuideCardProps {
  guide: Guide
  variant?: 'grid' | 'list'
  animationDelay?: string
}

export default function GuideCard({ guide, variant = 'list', animationDelay }: GuideCardProps) {
  if (variant === 'grid') {
    return (
      <div
        className="bg-warm-white border border-sand rounded-2xl overflow-hidden card-hover animate-fade-up"
        style={{ animationDelay }}
      >
        {/* Card Top */}
        <div className="p-6 pb-4 flex gap-4 items-start">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl shrink-0"
            style={{ background: guide.avatarGradient }}
          >
            {guide.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-serif text-xl font-semibold text-deep truncate">{guide.name}</div>
            <div className="text-xs text-muted mt-0.5">{guide.title}</div>
            {guide.isVerified && (
              <span className="inline-block mt-1.5 text-xs bg-success/10 text-success px-2 py-0.5 rounded-full">
                ✓ Verified
              </span>
            )}
          </div>
        </div>

        {/* Card Body */}
        <div className="px-6 pb-4">
          <p className="text-sm text-muted leading-relaxed line-clamp-2">{guide.bio}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {guide.specialties.slice(0, 3).map((s) => (
              <span key={s} className="text-xs text-amber bg-amber/8 px-2.5 py-0.5 rounded-full">
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Card Footer */}
        <div className="border-t border-sand px-6 py-4 flex justify-between items-center">
          <div className="text-sm text-muted">
            <span className="text-gold">★</span> {guide.rating} ·{' '}
            <strong className="text-deep">${guide.pricePerSession}</strong>
            <span className="text-muted">/session</span>
          </div>
          <Link
            href={`/profile/${guide.id}`}
            className="bg-deep text-cream text-xs font-medium px-4 py-2 rounded-full hover:bg-gold hover:text-deep transition-colors no-underline"
          >
            Book
          </Link>
        </div>
      </div>
    )
  }

  // List variant (used in Browse page)
  return (
    <Link
      href={`/profile/${guide.id}`}
      className={cn(
        'bg-warm-white border border-sand rounded-2xl grid gap-6 p-7 no-underline text-serene card-hover animate-fade-up',
        'grid-cols-[auto_1fr_auto]'
      )}
      style={{ animationDelay }}
    >
      {/* Avatar */}
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center text-3xl shrink-0"
        style={{ background: guide.avatarGradient }}
      >
        {guide.emoji}
      </div>

      {/* Main Info */}
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-serif text-xl font-semibold text-deep">{guide.name}</span>
          {guide.isVerified && (
            <span className="text-xs bg-success/10 text-success px-2 py-0.5 rounded-full font-medium">
              ✓ Verified
            </span>
          )}
          {guide.isOnline && (
            <span className="w-2 h-2 bg-success rounded-full" title="Online now" />
          )}
        </div>
        <div className="text-sm text-muted mt-0.5">
          {guide.title} · {guide.location}
        </div>
        <p className="text-sm text-serene leading-relaxed mt-2 max-w-xl line-clamp-2">
          {guide.bio}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {guide.specialties.slice(0, 4).map((s) => (
            <span key={s} className="text-xs text-amber bg-amber/8 px-2.5 py-0.5 rounded-full">
              {s}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-5 mt-3 flex-wrap">
          <span className="text-sm text-muted flex items-center gap-1">
            <span className="text-gold">★</span>
            <strong className="text-serene">{guide.rating}</strong>
            ({guide.reviewCount} reviews)
          </span>
          <span className="text-sm text-muted">
            📅 <strong className="text-serene">{guide.sessionCount.toLocaleString()}</strong> sessions
          </span>
          <span className="text-sm text-muted">
            🌐 {guide.languages.join(', ')}
          </span>
        </div>
      </div>

      {/* Action */}
      <div className="flex flex-col items-end gap-3 shrink-0">
        <div className="text-right">
          <div className="font-serif text-2xl font-semibold text-deep">${guide.pricePerSession}</div>
          <div className="text-xs text-muted">per session</div>
        </div>
        <Link
          href={`/book/${guide.id}`}
          onClick={(e) => e.stopPropagation()}
          className="bg-deep text-cream text-sm font-medium px-5 py-2.5 rounded-full hover:bg-gold hover:text-deep transition-colors no-underline whitespace-nowrap"
        >
          Book Session
        </Link>
        <span className="text-xs text-gold">View Profile →</span>
      </div>
    </Link>
  )
}
