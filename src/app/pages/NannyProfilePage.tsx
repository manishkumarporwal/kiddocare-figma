import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import {
  ArrowLeft, Star, MapPin, Shield, CheckCircle, Clock, Globe, Award,
  Heart, Phone, MessageCircle, IndianRupee, Calendar, BookOpen
} from 'lucide-react';
import { NANNIES } from '../data/nannies';

const durationColors: Record<string, string> = {
  hourly: 'bg-blue-50 text-blue-700 border-blue-200',
  daily: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  monthly: 'bg-purple-50 text-purple-700 border-purple-200',
};

const durationLabels: Record<string, string> = {
  hourly: 'Hourly',
  daily: 'Daily',
  monthly: 'Monthly',
};

export function NannyProfilePage() {
  const { id } = useParams();
  const nanny = NANNIES.find((n) => n.id === id);

  if (!nanny) {
    return (
      <div className="min-h-screen bg-background pt-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Profile not found</h2>
          <p className="text-muted-foreground mb-6">This caregiver profile doesn't exist or has been removed.</p>
          <Link to="/find-nanny" className="px-5 py-2.5 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all">
            Browse Caregivers
          </Link>
        </div>
      </div>
    );
  }

  const ratingBreakdown = [
    { stars: 5, pct: Math.round(nanny.rating * 15) },
    { stars: 4, pct: Math.round((5 - nanny.rating) * 40) },
    { stars: 3, pct: 4 },
    { stars: 2, pct: 2 },
    { stars: 1, pct: 1 },
  ];

  const mockReviews = [
    {
      name: 'Preethi K.',
      date: 'March 2026',
      rating: 5,
      text: `${nanny.name} is wonderful! She is caring, patient, and my child absolutely loves spending time with her.`,
      service: nanny.availability[0],
    },
    {
      name: 'Rajan S.',
      date: 'February 2026',
      rating: Math.min(5, Math.round(nanny.rating)),
      text: `Very professional and reliable. Always on time and takes great care. We've been very happy with ${nanny.name}.`,
      service: nanny.availability[nanny.availability.length - 1],
    },
    {
      name: 'Ananya M.',
      date: 'January 2026',
      rating: Math.min(5, Math.round(nanny.rating)),
      text: `${nanny.name} came highly recommended and she lived up to every expectation. My baby settled with her immediately.`,
      service: nanny.availability[0],
    },
  ];

  return (
    <div className="min-h-screen bg-background pt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back */}
        <Link
          to="/find-nanny"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Listings
        </Link>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: Profile card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-1 space-y-4"
          >
            {/* Main profile card */}
            <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
              <div className="relative h-72">
                <img
                  src={nanny.image}
                  alt={nanny.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  {nanny.verified && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/95 rounded-lg text-xs font-semibold text-emerald-600">
                      <CheckCircle className="w-3 h-3" />
                      Verified
                    </span>
                  )}
                  {nanny.backgroundChecked && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/95 rounded-lg text-xs font-semibold text-blue-600">
                      <Shield className="w-3 h-3" />
                      Background Checked
                    </span>
                  )}
                </div>

                {/* Name overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h1 className="text-white text-xl font-bold">{nanny.name}</h1>
                  <div className="flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-white/80" />
                    <span className="text-white/80 text-sm">{nanny.location}, Bangalore</span>
                  </div>
                </div>
              </div>

              <div className="p-5">
                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${s <= Math.round(nanny.rating) ? 'text-accent fill-accent' : 'text-border'}`}
                      />
                    ))}
                  </div>
                  <span className="font-bold text-foreground">{nanny.rating}</span>
                  <span className="text-sm text-muted-foreground">({nanny.reviewCount} reviews)</span>
                </div>

                {/* Quick info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-primary/50" />
                    <span className="text-muted-foreground">{nanny.experience} years experience</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <BookOpen className="w-4 h-4 text-primary/50" />
                    <span className="text-muted-foreground">{nanny.education}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Heart className="w-4 h-4 text-primary/50" />
                    <span className="text-muted-foreground">Specializes in {nanny.ageGroupExpertise}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Globe className="w-4 h-4 text-primary/50" />
                    <span className="text-muted-foreground">{nanny.languages.join(', ')}</span>
                  </div>
                </div>

                {/* Availability */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {nanny.availability.map((av) => (
                    <span key={av} className={`px-2.5 py-1 rounded-full text-xs font-medium border ${durationColors[av]}`}>
                      {durationLabels[av]}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className="space-y-2.5">
                  <button className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl text-sm hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20">
                    <Phone className="w-4 h-4" />
                    Contact {nanny.name.split(' ')[0]}
                  </button>
                  <button className="w-full flex items-center justify-center gap-2 py-3 bg-secondary text-primary rounded-xl text-sm border border-primary/20 hover:bg-secondary/80 transition-all">
                    <MessageCircle className="w-4 h-4" />
                    Send Message
                  </button>
                </div>
              </div>
            </div>

            {/* Rates card */}
            <div className="bg-white rounded-2xl border border-border shadow-sm p-5">
              <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-primary" />
                Rates
              </h3>
              <div className="space-y-3">
                {nanny.hourlyRate && (
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <div className="flex items-center gap-2 text-sm text-foreground">
                      <Clock className="w-4 h-4 text-blue-500" />
                      Hourly
                    </div>
                    <span className="font-bold text-foreground">₹{nanny.hourlyRate}/hr</span>
                  </div>
                )}
                {nanny.dailyRate && (
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <div className="flex items-center gap-2 text-sm text-foreground">
                      <Calendar className="w-4 h-4 text-emerald-500" />
                      Daily (8–10 hrs)
                    </div>
                    <span className="font-bold text-foreground">₹{nanny.dailyRate}/day</span>
                  </div>
                )}
                {nanny.monthlyRate && (
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2 text-sm text-foreground">
                      <Award className="w-4 h-4 text-purple-500" />
                      Monthly
                    </div>
                    <span className="font-bold text-foreground">₹{nanny.monthlyRate.toLocaleString()}/mo</span>
                  </div>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                * Rates are negotiable. Final rate to be agreed with caregiver.
              </p>
            </div>
          </motion.div>

          {/* Right: Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-5"
          >
            {/* Bio */}
            <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
              <h2 className="font-bold text-foreground mb-3">About {nanny.name.split(' ')[0]}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{nanny.bio}</p>
            </div>

            {/* Specialties */}
            <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
              <h2 className="font-bold text-foreground mb-4">Specialties & Skills</h2>
              <div className="flex flex-wrap gap-2">
                {nanny.specialties.map((s) => (
                  <span key={s} className="px-3 py-1.5 bg-secondary text-primary rounded-xl text-sm">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Rating breakdown */}
            <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
              <h2 className="font-bold text-foreground mb-5">Rating Breakdown</h2>
              <div className="flex items-center gap-8 mb-6">
                <div className="text-center">
                  <p className="text-5xl font-bold text-foreground">{nanny.rating}</p>
                  <div className="flex gap-0.5 justify-center my-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${s <= Math.round(nanny.rating) ? 'text-accent fill-accent' : 'text-border'}`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">{nanny.reviewCount} reviews</p>
                </div>
                <div className="flex-1 space-y-1.5">
                  {ratingBreakdown.map((r) => (
                    <div key={r.stars} className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground w-3">{r.stars}</span>
                      <Star className="w-3 h-3 text-accent fill-accent flex-shrink-0" />
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full"
                          style={{ width: `${r.pct}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-8">{r.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample reviews */}
              <div className="space-y-4">
                {mockReviews.map((review, i) => (
                  <div key={i} className="border-t border-border pt-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-xs font-bold text-primary">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{review.name}</p>
                          <p className="text-xs text-muted-foreground">{review.date} · {durationLabels[review.service]}</p>
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${s <= review.rating ? 'text-accent fill-accent' : 'text-border'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Similar caregivers */}
            <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-foreground">Similar Caregivers in {nanny.location}</h2>
                <Link to="/find-nanny" className="text-sm text-primary hover:text-primary/80 transition-colors">
                  View all →
                </Link>
              </div>
              <div className="space-y-3">
                {NANNIES.filter((n) => n.id !== nanny.id && n.location === nanny.location)
                  .slice(0, 2)
                  .concat(NANNIES.filter((n) => n.id !== nanny.id && n.location !== nanny.location).slice(0, 1))
                  .slice(0, 3)
                  .map((n) => (
                    <Link
                      key={n.id}
                      to={`/nanny/${n.id}`}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors group"
                    >
                      <img
                        src={n.image}
                        alt={n.name}
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground text-sm group-hover:text-primary transition-colors">{n.name}</p>
                        <p className="text-xs text-muted-foreground">{n.location} · {n.experience} yrs exp</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                        <span className="text-xs font-bold text-foreground">{n.rating}</span>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
