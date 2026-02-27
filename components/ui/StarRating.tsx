interface StarRatingProps {
  rating: number
  size?: 'sm' | 'md' | 'lg'
  showNumber?: boolean
  reviewCount?: number
}

export default function StarRating({
  rating,
  size = 'md',
  showNumber = true,
  reviewCount,
}: StarRatingProps) {
  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  }

  return (
    <div className={`flex items-center gap-1 ${sizeClasses[size]}`}>
      <span className="text-gold">{'★'.repeat(Math.floor(rating))}</span>
      {showNumber && (
        <span className="text-muted">
          <strong className="text-serene">{rating.toFixed(1)}</strong>
          {reviewCount !== undefined && ` (${reviewCount} reviews)`}
        </span>
      )}
    </div>
  )
}
