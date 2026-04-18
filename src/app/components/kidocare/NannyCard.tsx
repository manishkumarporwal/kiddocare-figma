import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Star, MapPin, Shield, CheckCircle, Clock, IndianRupee } from 'lucide-react';
import type { Nanny } from '../../data/nannies';

interface NannyCardProps {
  nanny: Nanny;
  index?: number;
}

const durationLabels: Record<string, string> = {
  hourly: 'Hourly',
  daily: 'Daily',
  monthly: 'Monthly',
};

const durationColors: Record<string, string> = {
  hourly: 'bg-blue-50 text-blue-700 border-blue-200',
  daily: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  monthly: 'bg-purple-50 text-purple-700 border-purple-200',
};

export function NannyCard({ nanny, index = 0 }: NannyCardProps) {
  const lowestRate = nanny.hourlyRate
    ? `₹${nanny.hourlyRate}/hr`
    : nanny.dailyRate
    ? `₹${nanny.dailyRate}/day`
    : `₹${nanny.monthlyRate}/mo`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all overflow-hidden group"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={nanny.image}
          alt={nanny.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {nanny.verified && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/95 rounded-lg text-[11px] font-semibold text-emerald-600 shadow-sm">
              <CheckCircle className="w-3 h-3" />
              Verified
            </span>
          )}
          {nanny.backgroundChecked && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/95 rounded-lg text-[11px] font-semibold text-blue-600 shadow-sm">
              <Shield className="w-3 h-3" />
              BGC
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-1 bg-white/95 rounded-lg shadow-sm">
          <Star className="w-3.5 h-3.5 text-accent fill-accent" />
          <span className="text-xs font-bold text-foreground">{nanny.rating}</span>
          <span className="text-[10px] text-muted-foreground">({nanny.reviewCount})</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Name & location */}
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-bold text-foreground text-base">{nanny.name}</h3>
            <div className="flex items-center gap-1 text-muted-foreground mt-0.5">
              <MapPin className="w-3.5 h-3.5" />
              <span className="text-xs">{nanny.location}, Bangalore</span>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-0.5 text-primary">
              <IndianRupee className="w-3.5 h-3.5" />
              <span className="font-bold text-sm">{lowestRate.replace('₹', '')}</span>
            </div>
            <span className="text-[10px] text-muted-foreground">Starting from</span>
          </div>
        </div>

        {/* Experience & age group */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-primary/50" />
            {nanny.experience} yrs exp
          </span>
          <span>•</span>
          <span>Ages: {nanny.ageGroupExpertise}</span>
        </div>

        {/* Availability badges */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {nanny.availability.map((av) => (
            <span
              key={av}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${durationColors[av]}`}
            >
              {durationLabels[av]}
            </span>
          ))}
        </div>

        {/* Languages */}
        <p className="text-[11px] text-muted-foreground mb-4">
          <span className="font-medium text-foreground/70">Languages: </span>
          {nanny.languages.join(', ')}
        </p>

        {/* Specialties (top 2) */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {nanny.specialties.slice(0, 2).map((s) => (
            <span key={s} className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded-md text-[11px]">
              {s}
            </span>
          ))}
          {nanny.specialties.length > 2 && (
            <span className="px-2 py-0.5 bg-muted text-muted-foreground rounded-md text-[11px]">
              +{nanny.specialties.length - 2} more
            </span>
          )}
        </div>

        {/* CTA */}
        <Link
          to={`/nanny/${nanny.id}`}
          className="block w-full text-center py-2.5 bg-primary text-white rounded-xl text-sm hover:bg-primary/90 transition-all hover:shadow-md hover:shadow-primary/20 active:scale-[0.99]"
        >
          View Profile
        </Link>
      </div>
    </motion.div>
  );
}
