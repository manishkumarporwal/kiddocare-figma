import { motion } from 'motion/react';
import { Clock, Sun, Calendar, CheckCircle } from 'lucide-react';
import { Link } from 'react-router';

const plans = [
  {
    icon: Clock,
    type: 'Hourly',
    tagline: 'Perfect for occasional needs',
    range: '₹120 – ₹200',
    unit: 'per hour',
    features: [
      'Minimum 2 hours per booking',
      'Great for evenings & weekends',
      'Pay only for what you need',
      'Instant booking available',
    ],
    color: 'border-blue-200 bg-blue-50/30',
    iconColor: 'bg-blue-100 text-blue-600',
    cta: 'Find Hourly Nanny',
    highlight: false,
  },
  {
    icon: Sun,
    type: 'Daily',
    tagline: 'Ideal for full-day childcare',
    range: '₹750 – ₹1,300',
    unit: 'per day',
    features: [
      '8–10 hour engagement',
      'Meal preparation included',
      'School pickup & drop-off',
      'Flexible timing options',
    ],
    color: 'border-primary bg-primary/5',
    iconColor: 'bg-secondary text-primary',
    cta: 'Find Daily Nanny',
    highlight: true,
  },
  {
    icon: Calendar,
    type: 'Monthly',
    tagline: 'Best value for regular care',
    range: '₹16,000 – ₹24,000',
    unit: 'per month',
    features: [
      'Full-time dedicated caregiver',
      'All-day availability',
      'Best per-hour value',
      'Priority support & replacement',
    ],
    color: 'border-amber-200 bg-amber-50/30',
    iconColor: 'bg-amber-100 text-amber-600',
    cta: 'Find Monthly Nanny',
    highlight: false,
  },
];

export function PricingSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 bg-secondary rounded-full text-xs font-semibold text-primary uppercase tracking-wider mb-4">
            Transparent Pricing
          </span>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Flexible Plans for{' '}
            <span className="text-primary">Every Family</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you need a babysitter for a few hours or a full-time nanny, we have options that fit your schedule and budget across Bangalore.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.type}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl border-2 p-7 ${plan.color} ${plan.highlight ? 'shadow-xl shadow-primary/10' : 'shadow-sm'}`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-primary text-white rounded-full text-xs font-semibold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${plan.iconColor}`}>
                <plan.icon className="w-6 h-6" />
              </div>

              <h3 className="text-foreground mb-1">{plan.type}</h3>
              <p className="text-xs text-muted-foreground mb-4">{plan.tagline}</p>

              <div className="mb-6">
                <span className="text-3xl font-bold text-foreground">{plan.range}</span>
                <span className="text-sm text-muted-foreground ml-1">{plan.unit}</span>
              </div>

              <ul className="space-y-2.5 mb-7">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-foreground/80">
                    <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                to={`/find-nanny?duration=${plan.type.toLowerCase()}`}
                className={`block w-full text-center py-3 rounded-xl text-sm transition-all active:scale-[0.99] ${
                  plan.highlight
                    ? 'bg-primary text-white hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20'
                    : 'bg-white text-primary border border-primary/30 hover:bg-secondary'
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          * Rates vary by caregiver experience, qualifications, and specific requirements. All prices are indicative.
        </p>
      </div>
    </section>
  );
}
