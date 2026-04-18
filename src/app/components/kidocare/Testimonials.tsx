import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Aishwarya Menon',
    location: 'Koramangala',
    avatar: 'AM',
    rating: 5,
    text: 'Kiddocare made it so easy to find a reliable nanny for my 8-month-old. Priya has been with us for 4 months now and we couldn\'t be happier. The background check gave us real peace of mind.',
    service: 'Monthly Nanny',
    color: 'bg-purple-100 text-purple-700',
  },
  {
    name: 'Rohit & Divya Sharma',
    location: 'HSR Layout',
    avatar: 'RS',
    rating: 5,
    text: 'We needed a babysitter urgently for a Saturday evening. Found Sunita on Kiddocare and she was amazing with our twins. Booked her for every weekend now!',
    service: 'Hourly Babysitter',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    name: 'Preethi Rajan',
    location: 'Whitefield',
    avatar: 'PR',
    rating: 5,
    text: 'As a working mother, finding trustworthy daily care was crucial. Kavitha has been exceptional — patient, caring, and follows all our routines perfectly. Highly recommend Kiddocare!',
    service: 'Daily Nanny',
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    name: 'Sanjay Kumar',
    location: 'Indiranagar',
    avatar: 'SK',
    rating: 5,
    text: 'The platform is simple and the caregivers are professional. We tried the trial visit feature and it was excellent — really helped us and our daughter get comfortable before committing.',
    service: 'Monthly Nanny',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    name: 'Nandita Iyer',
    location: 'Jayanagar',
    avatar: 'NI',
    rating: 4,
    text: 'Great experience overall. I love that all caregivers are verified and the reviews are from real families. Found the perfect match for my toddler within 2 days of signing up.',
    service: 'Daily Nanny',
    color: 'bg-pink-100 text-pink-700',
  },
  {
    name: 'Vikram & Pooja Nair',
    location: 'BTM Layout',
    avatar: 'VN',
    rating: 5,
    text: 'Kiddocare is a lifesaver for Bangalore parents! We\'ve used both hourly and monthly options. The flexible booking is exactly what we needed as our schedules keep changing.',
    service: 'Hourly & Monthly',
    color: 'bg-violet-100 text-violet-700',
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 bg-secondary rounded-full text-xs font-semibold text-primary uppercase tracking-wider mb-4">
            Family Stories
          </span>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Loved by Bangalore{' '}
            <span className="text-primary">Families</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what families across Bangalore are saying about Kiddocare.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-background rounded-2xl p-6 border border-border hover:shadow-lg hover:shadow-primary/5 transition-all"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-primary/20 mb-4" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-4 h-4 ${idx < t.rating ? 'text-accent fill-accent' : 'text-border'}`}
                  />
                ))}
              </div>

              <p className="text-sm text-foreground/80 leading-relaxed mb-5">"{t.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${t.color}`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location} · {t.service}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}