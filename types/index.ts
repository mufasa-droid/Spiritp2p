// ── Guide / Leader types ──────────────────────────────────────────
export interface Guide {
  id: string
  name: string
  title: string
  location: string
  tradition: Tradition
  emoji: string
  avatarGradient: string
  bio: string
  longBio?: string
  specialties: string[]
  rating: number
  reviewCount: number
  sessionCount: number
  pricePerSession: number
  languages: string[]
  responseTime: string
  isVerified: boolean
  isOnline: boolean
  isAvailableToday: boolean
  sessionFormats: SessionFormat[]
  yearsExperience: number
}

export type Tradition =
  | 'African Traditional'
  | 'Christian'
  | 'Islamic'
  | 'Hindu / Vedic'
  | 'Buddhist'
  | 'Jewish'
  | 'Interfaith'
  | 'New Age / Holistic'

export type SessionFormat = 'Video Call' | 'Voice Call' | 'Text Chat'

// ── Review types ──────────────────────────────────────────────────
export interface Review {
  id: string
  guideId: string
  authorName: string
  authorLocation?: string
  rating: number
  date: string
  text: string
}

// ── Booking types ─────────────────────────────────────────────────
export interface BookingDetails {
  guideId: string
  sessionFormat: SessionFormat
  date: string
  time: string
  firstName: string
  lastName: string
  email: string
  phone: string
  message?: string
  referral?: string
}

// ── Filter types ──────────────────────────────────────────────────
export interface BrowseFilters {
  traditions: Tradition[]
  specialties: string[]
  maxPrice: number
  minRating: number
  languages: string[]
  availableToday: boolean
  onlineOnly: boolean
}

export type SortOption =
  | 'Best Match'
  | 'Highest Rated'
  | 'Price: Low to High'
  | 'Price: High to Low'
  | 'Most Sessions'

// ── Auth types ────────────────────────────────────────────────────
export type UserRole = 'seeker' | 'guide'

export interface AuthUser {
  id: string
  firstName: string
  lastName: string
  email: string
  role: UserRole
  avatar?: string
}
