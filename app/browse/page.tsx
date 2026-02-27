'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import GuideCard from '@/components/ui/GuideCard'
import { GUIDES, TRADITIONS, SPECIALTIES, LANGUAGES } from '@/lib/data'
import type { Guide } from '@/types'

const SORT_OPTIONS = ['Best Match', 'Highest Rated', 'Price: Low to High', 'Price: High to Low', 'Most Sessions']

export default function BrowsePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTraditions, setSelectedTraditions] = useState<string[]>([])
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([])
  const [maxPrice, setMaxPrice] = useState(200)
  const [minRating, setMinRating] = useState(0)
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([])
  const [availableToday, setAvailableToday] = useState(false)
  const [sortBy, setSortBy] = useState('Best Match')
  const [activeTags, setActiveTags] = useState<string[]>(['English', 'Available Today'])

  const toggleItem = (arr: string[], setArr: (v: string[]) => void, item: string) => {
    setArr(arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item])
  }

  const removeTag = (tag: string) => setActiveTags((prev) => prev.filter((t) => t !== tag))

const filteredGuides = useMemo(() => {
  let result: Guide[] = [...GUIDES]
  if (searchQuery) {
    const q = searchQuery.toLowerCase()
    result = result.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.title.toLowerCase().includes(q) ||
        g.tradition.toLowerCase().includes(q) ||
        g.specialties.some((s) => s.toLowerCase().includes(q))
    )
  }

  if (selectedTraditions.length) {
    result = result.filter((g) => selectedTraditions.includes(g.tradition))
  }

  if (selectedSpecialties.length) {
    const selected = selectedSpecialties.map((s) => s.toLowerCase())
    result = result.filter((g) =>
      g.specialties.some((s) => selected.includes(s.toLowerCase()))
    )
  }

  if (selectedLanguages.length) {
    result = result.filter((g) =>
      g.languages?.some((lang) => selectedLanguages.includes(lang))
    )
  }

  result = result.filter((g) => g.pricePerSession <= maxPrice)
  result = result.filter((g) => g.rating >= minRating)
  if (availableToday) result = result.filter((g) => g.isAvailableToday)

  if (sortBy === "Highest Rated") result.sort((a, b) => b.rating - a.rating)
  else if (sortBy === "Price: Low to High") result.sort((a, b) => a.pricePerSession - b.pricePerSession)
  else if (sortBy === "Price: High to Low") result.sort((a, b) => b.pricePerSession - a.pricePerSession)
  else if (sortBy === "Most Sessions") result.sort((a, b) => b.sessionCount - a.sessionCount)

  return result
}, [
  searchQuery,
  selectedTraditions,
  selectedSpecialties,
  selectedLanguages,
  maxPrice,
  minRating,
  availableToday,
  sortBy,
])


  return (
    <>
      <Navbar />
      <main>
        {/* PAGE HEADER */}
        <div className="pt-24 pb-8 px-[5%] bg-linear-to-b from-cream to-warm-white border-b border-sand">
          <div className="text-xs text-muted mb-4 flex items-center gap-2">
            <Link href="/" className="text-muted no-underline hover:text-gold">Home</Link>
            <span>›</span>
            <span>Browse Guides</span>
          </div>
          <h1 className="font-serif text-4xl font-light text-deep animate-fade-up">
            Find your spiritual guide
          </h1>
          <p className="text-muted mt-1 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Explore 500+ verified leaders across traditions, languages, and specialties
          </p>

          {/* Search */}
          <div className="flex gap-3 mt-6 flex-wrap animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative flex-1 min-w-65">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted text-sm">🔍</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, tradition, or topic…"
                className="w-full pl-10 pr-4 py-3 border border-sand rounded-full bg-warm-white font-sans text-sm text-serene outline-none focus:border-gold transition-colors"
              />
            </div>
            <button
              onClick={() => {}}
              className="bg-deep text-cream px-7 py-3 rounded-full text-sm font-medium hover:bg-gold hover:text-deep transition-colors"
            >
              Search
            </button>
          </div>
        </div>

        {/* LAYOUT */}
        <div className="grid md:grid-cols-[260px_1fr] gap-8 px-[5%] py-10">

          {/* SIDEBAR */}
          <aside className="md:sticky md:top-24 h-fit space-y-4">

            {/* Tradition */}
            <div className="bg-warm-white border border-sand rounded-2xl p-5">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-serif text-base font-semibold text-deep">Tradition</h3>
                <button onClick={() => setSelectedTraditions([])} className="text-xs text-gold hover:underline">
                  Clear
                </button>
              </div>
              <div className="space-y-2.5">
                {TRADITIONS.map((t) => (
                  <label key={t} className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedTraditions.includes(t)}
                      onChange={() => toggleItem(selectedTraditions, setSelectedTraditions, t)}
                      className="accent-gold w-4 h-4"
                    />
                    <span className="text-sm text-serene">{t}</span>
                    <span className="ml-auto text-xs text-muted bg-cream px-1.5 py-0.5 rounded-full">
                      {GUIDES.filter((g) => g.tradition === t).length}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Specialty */}
            <div className="bg-warm-white border border-sand rounded-2xl p-5">
              <h3 className="font-serif text-base font-semibold text-deep mb-4">Specialty</h3>
              <div className="space-y-2.5">
                {SPECIALTIES.slice(0, 7).map((s) => (
                  <label key={s} className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedSpecialties.includes(s)}
                      onChange={() => toggleItem(selectedSpecialties, setSelectedSpecialties, s)}
                      className="accent-gold w-4 h-4"
                    />
                    <span className="text-sm text-serene">{s}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="bg-warm-white border border-sand rounded-2xl p-5">
              <h3 className="font-serif text-base font-semibold text-deep mb-4">Price / Session</h3>
              <input
                type="range"
                min={0}
                max={200}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-gold"
              />
              <div className="flex justify-between text-xs text-muted mt-1">
                <span>$0</span>
                <span className="text-gold font-medium">${maxPrice}</span>
                <span>$200+</span>
              </div>
            </div>

            {/* Rating */}
            <div className="bg-warm-white border border-sand rounded-2xl p-5">
              <h3 className="font-serif text-base font-semibold text-deep mb-4">Minimum Rating</h3>
              <div className="space-y-2">
                {[5, 4, 3, 0].map((r) => (
                  <label key={r} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="rating"
                      checked={minRating === r}
                      onChange={() => setMinRating(r)}
                      className="accent-gold"
                    />
                    <span className="text-gold text-sm">{'★'.repeat(r)}</span>
                    <span className="text-xs text-muted">{r > 0 ? `${r}.0+` : 'Any rating'}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="bg-warm-white border border-sand rounded-2xl p-5">
              <h3 className="font-serif text-base font-semibold text-deep mb-4">Availability</h3>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={availableToday}
                  onChange={(e) => setAvailableToday(e.target.checked)}
                  className="accent-gold w-4 h-4"
                />
                <span className="text-sm text-serene">Available Today</span>
              </label>
            </div>

            {/* Language */}
            <div className="bg-warm-white border border-sand rounded-2xl p-5">
              <h3 className="font-serif text-base font-semibold text-deep mb-4">Language</h3>
              <div className="space-y-2.5">
                {LANGUAGES.slice(0, 6).map((l) => (
                  <label key={l} className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedLanguages.includes(l)}
                      onChange={() => toggleItem(selectedLanguages, setSelectedLanguages, l)}
                      className="accent-gold w-4 h-4"
                    />
                    <span className="text-sm text-serene">{l}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* RESULTS */}
          <main>
            {/* Results header */}
            <div className="flex justify-between items-center mb-4 flex-wrap gap-3">
              <p className="text-sm text-muted">
                <strong className="text-serene">{filteredGuides.length} guides</strong> match your search
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-sand rounded-full bg-warm-white font-sans text-sm text-serene outline-none cursor-pointer focus:border-gold"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>

            {/* Active filter tags */}
            {activeTags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-5">
                {activeTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => removeTag(tag)}
                    className="flex items-center gap-1.5 bg-gold/10 border border-gold/25 text-gold text-xs px-3 py-1 rounded-full hover:bg-gold/20 transition-colors"
                  >
                    {tag} ✕
                  </button>
                ))}
              </div>
            )}

            {/* Guide list */}
            <div className="space-y-4">
              {filteredGuides.length === 0 ? (
                <div className="text-center py-20 text-muted">
                  <div className="text-4xl mb-4">🔍</div>
                  <p className="font-serif text-xl text-deep mb-2">No guides found</p>
                  <p className="text-sm">Try adjusting your filters or search query</p>
                </div>
              ) : (
                filteredGuides.map((guide, i) => (
                  <GuideCard
                    key={guide.id}
                    guide={guide}
                    variant="list"
                    animationDelay={`${i * 0.05}s`}
                  />
                ))
              )}
            </div>

            {/* Pagination */}
            {filteredGuides.length > 0 && (
              <div className="flex justify-center items-center gap-2 mt-12">
                <button className="px-4 py-2 border border-sand rounded-full text-sm text-muted hover:border-gold hover:text-gold transition-colors">
                  ← Prev
                </button>
                {[1, 2, 3].map((p) => (
                  <button
                    key={p}
                    className={`w-9 h-9 rounded-full text-sm transition-colors ${
                      p === 1
                        ? 'bg-deep text-cream'
                        : 'border border-sand hover:bg-deep hover:text-cream hover:border-deep'
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <span className="text-muted text-sm">…</span>
                <button className="w-9 h-9 rounded-full border border-sand text-sm hover:bg-deep hover:text-cream transition-colors">
                  12
                </button>
                <button className="px-4 py-2 border border-sand rounded-full text-sm text-muted hover:border-gold hover:text-gold transition-colors">
                  Next →
                </button>
              </div>
            )}
          </main>
        </div>
      </main>
      <Footer />
    </>
  )
}
