import { motion } from 'motion/react';
import { Shield, Star, Clock, MapPin, HeartHandshake, BadgeCheck } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const features = [
  {
    icon: Shield,
    title: 'Background Verified',
    description: 'Every caregiver undergoes thorough police verification and background checks before listing.',
    color: 'text-emerald-500 bg-emerald-50',
  },
  {
    icon: Star,
    title: 'Reviewed & Rated',
    description: 'Genuine reviews from Bangalore families. Only real bookings lead to ratings.',
    color: 'text-amber-500 bg-amber-50',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Book for a few hours, a full day, or recurring monthly. Complete flexibility to suit your lifestyle.',
    color: 'text-blue-500 bg-blue-50',
  },
  {
    icon: MapPin,
    title: 'Bangalore Only',
    description: 'We focus exclusively on Bangalore, ensuring hyper-local caregivers near your home.',
    color: 'text-primary bg-secondary',
  },
  {
    icon: HeartHandshake,
    title: 'Trial Visits',
    description: 'Meet the caregiver before committing. We encourage a paid trial session for comfort.',
    color: 'text-pink-500 bg-pink-50',
  },
  {
    icon: BadgeCheck,
    title: 'Quality Assured',
    description: 'Our team personally screens and interviews each caregiver for quality and trustworthiness.',
    color: 'text-violet-500 bg-violet-50',
  },
];

export function WhyChooseUs() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 bg-secondary rounded-full text-xs font-semibold text-primary uppercase tracking-wider mb-4">
                Why Kiddocare
              </span>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Your Child's Safety is Our{' '}
                <span className="text-primary">Top Priority</span>
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                We built Kiddocare because finding a trustworthy caregiver in Bangalore shouldn't be stressful. Every feature is designed with safety, transparency, and your peace of mind in mind.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex gap-3 p-4 rounded-xl hover:bg-muted/50 transition-colors"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${feature.color}`}>
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-0.5">{feature.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Image collage */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative hidden lg:block"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden h-64 shadow-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1767902012640-b674176019f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGJhYnklMjB0b2RkbGVyJTIwcGxheWluZyUyMGluZG9vcnxlbnwxfHx8fDE3NzY0MzkzNjl8MA&ixlib=rb-4.1.0&q=80&w=600"
                    alt="Happy toddler"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-40 shadow-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1763478868195-1c61e84a6949?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RoZXIlMjBob2xkaW5nJTIwYmFieSUyMGNoaWxkJTIwY2FyZXxlbnwxfHx8fDE3NzY0MzkzNzR8MA&ixlib=rb-4.1.0&q=80&w=600"
                    alt="Mother and baby"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-2xl overflow-hidden h-40 shadow-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1580471261280-70f801d33146?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMGNhcmVnaXZlciUyMHNtaWxpbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc2NDM5MzY4fDA&ixlib=rb-4.1.0&q=80&w=600"
                    alt="Caregiver"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-64 shadow-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1666888735928-68814027acbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYW5ueSUyMGJhYnlzaXR0ZXIlMjBwbGF5aW5nJTIwd2l0aCUyMGNoaWxkfGVufDF8fHx8MTc3NjQzOTM2OHww&ixlib=rb-4.1.0&q=80&w=600"
                    alt="Nanny and child"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary rounded-full blur-2xl opacity-60" />
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-amber-100 rounded-full blur-2xl opacity-60" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}