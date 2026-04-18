import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { NANNIES } from '../../data/nannies';
import { NannyCard } from './NannyCard';

export function FeaturedNannies() {
  const featured = NANNIES.filter((n) => n.rating >= 4.8).slice(0, 6);

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="inline-block px-4 py-1.5 bg-secondary rounded-full text-xs font-semibold text-primary uppercase tracking-wider mb-4">
              Top Rated
            </span>
            <h2 className="text-4xl font-bold text-foreground">
              Featured <span className="text-primary">Caregivers</span>
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              Highly rated, verified caregivers trusted by hundreds of Bangalore families.
            </p>
          </div>
          <Link
            to="/find-nanny"
            className="flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all whitespace-nowrap"
          >
            View All Caregivers
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((nanny, i) => (
            <NannyCard key={nanny.id} nanny={nanny} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
