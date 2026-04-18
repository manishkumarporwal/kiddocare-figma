import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { motion } from 'motion/react';
import { Search, MapPin, Clock, Users, SlidersHorizontal, X, Star } from 'lucide-react';
import { NANNIES, BANGALORE_AREAS, type Nanny } from '../data/nannies';
import { NannyCard } from '../components/kidocare/NannyCard';

type Duration = 'hourly' | 'daily' | 'monthly' | '';
type SortOption = 'rating' | 'experience' | 'price_asc' | 'price_desc';

export function FindNannyPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [area, setArea] = useState(searchParams.get('area') || 'All Areas');
  const [duration, setDuration] = useState<Duration>((searchParams.get('duration') as Duration) || '');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const filtered = NANNIES.filter((n) => {
    if (area !== 'All Areas' && n.location !== area) return false;
    if (duration && !n.availability.includes(duration as 'hourly' | 'daily' | 'monthly')) return false;
    if (minRating > 0 && n.rating < minRating) return false;
    if (verifiedOnly && !n.verified) return false;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      return (
        n.name.toLowerCase().includes(term) ||
        n.location.toLowerCase().includes(term) ||
        n.specialties.some((s) => s.toLowerCase().includes(term)) ||
        n.languages.some((l) => l.toLowerCase().includes(term))
      );
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'experience') return b.experience - a.experience;
    if (sortBy === 'price_asc') {
      const aPrice = a.hourlyRate || a.dailyRate || a.monthlyRate || 0;
      const bPrice = b.hourlyRate || b.dailyRate || b.monthlyRate || 0;
      return aPrice - bPrice;
    }
    if (sortBy === 'price_desc') {
      const aPrice = a.hourlyRate || a.dailyRate || a.monthlyRate || 0;
      const bPrice = b.hourlyRate || b.dailyRate || b.monthlyRate || 0;
      return bPrice - aPrice;
    }
    return 0;
  });

  const activeFilterCount = [
    area !== 'All Areas',
    duration !== '',
    minRating > 0,
    verifiedOnly,
  ].filter(Boolean).length;

  const clearFilters = () => {
    setArea('All Areas');
    setDuration('');
    setMinRating(0);
    setVerifiedOnly(false);
    setSearchTerm('');
  };

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name, area, specialty, language..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-input-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            {/* Area filter */}
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="pl-9 pr-8 py-2.5 rounded-xl border border-border bg-input-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 appearance-none cursor-pointer min-w-[160px]"
              >
                {BANGALORE_AREAS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>

            {/* Duration filter */}
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value as Duration)}
                className="pl-9 pr-8 py-2.5 rounded-xl border border-border bg-input-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 appearance-none cursor-pointer"
              >
                <option value="">Any Duration</option>
                <option value="hourly">Hourly</option>
                <option value="daily">Daily</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            {/* More filters toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm transition-colors ${
                showFilters || activeFilterCount > 0
                  ? 'bg-primary text-white border-primary'
                  : 'border-border bg-white text-foreground hover:bg-muted'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 bg-white/20 rounded-full text-xs flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Extended filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap gap-4 pt-4 mt-4 border-t border-border"
            >
              {/* Min Rating */}
              <div className="flex items-center gap-3">
                <label className="text-xs font-medium text-foreground whitespace-nowrap">Min Rating:</label>
                <div className="flex gap-1.5">
                  {[0, 4, 4.5, 4.8].map((r) => (
                    <button
                      key={r}
                      onClick={() => setMinRating(r)}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs border transition-colors ${
                        minRating === r
                          ? 'bg-primary text-white border-primary'
                          : 'border-border text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {r === 0 ? 'Any' : (
                        <>
                          <Star className="w-3 h-3 fill-current" />
                          {r}+
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort by */}
              <div className="flex items-center gap-3">
                <label className="text-xs font-medium text-foreground whitespace-nowrap">Sort by:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3 py-1.5 rounded-lg border border-border bg-white text-xs focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value="rating">Highest Rated</option>
                  <option value="experience">Most Experienced</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
              </div>

              {/* Verified only */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="w-4 h-4 accent-primary rounded"
                />
                <span className="text-xs font-medium text-foreground">Verified only</span>
              </label>

              {/* Clear */}
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1.5 text-xs text-destructive hover:text-destructive/80 transition-colors ml-auto"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear all filters
                </button>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {area !== 'All Areas' ? `Caregivers in ${area}` : 'All Caregivers in Bangalore'}
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {filtered.length} caregiver{filtered.length !== 1 ? 's' : ''} found
              {duration && ` · ${duration.charAt(0).toUpperCase() + duration.slice(1)} availability`}
            </p>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-foreground mb-2">No caregivers found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Try adjusting your filters or search in a nearby area.
            </p>
            <button
              onClick={clearFilters}
              className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm hover:bg-primary/90 transition-all"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((nanny, i) => (
              <NannyCard key={nanny.id} nanny={nanny} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
