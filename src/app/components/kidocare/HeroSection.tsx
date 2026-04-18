import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { MapPin, Clock, Star, Shield, Users, ArrowRight } from 'lucide-react';
import { BANGALORE_AREAS } from '../../data/nannies';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const WHATSAPP_BASE = 'https://wa.me/919742372079?text=';

export function HeroSection() {
  const navigate = useNavigate();
  const [area, setArea] = useState('All Areas');
  const [duration, setDuration] = useState('');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (area !== 'All Areas') params.set('area', area);
    if (duration) params.set('duration', duration);
    navigate(`/find-nanny?${params.toString()}`);
  };

  const whatsappMsg = encodeURIComponent(
    `Hi Kiddocare! I'm looking for a caregiver${area !== 'All Areas' ? ` in ${area}` : ' in Bangalore'}${duration ? ` on a ${duration} basis` : ''}. Can you help me find the right one?`
  );

  const stats = [
    { icon: Users, value: '500+', label: 'Verified Caregivers' },
    { icon: Star, value: '4.8', label: 'Average Rating' },
    { icon: Shield, value: '100%', label: 'Background Checked' },
    { icon: Clock, value: '< 1hr', label: 'Response Time' },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f5f3ff] via-[#fdfbf7] to-[#fef3c7]" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />

      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-secondary rounded-full mb-6"
            >
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">Exclusively Bangalore</span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl font-bold text-foreground leading-tight mb-6">
              Trusted{' '}
              <span className="text-primary">Nannies</span>{' '}
              &{' '}
              <span className="text-accent">Babysitters</span>
              <br />
              in Bangalore
            </h1>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
              We personally screen, verify, and match caregivers to your family's unique needs — so you never have to settle for anything less than the best.
            </p>

            {/* Quick filter + CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-xl shadow-black/5 border border-border p-4 mb-5"
            >
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-1">What are you looking for?</p>
              <div className="grid sm:grid-cols-2 gap-3 mb-3">
                {/* Area */}
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                  <select
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full pl-9 pr-3 py-3 rounded-xl border border-border bg-input-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 appearance-none cursor-pointer"
                  >
                    {BANGALORE_AREAS.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>

                {/* Duration */}
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full pl-9 pr-3 py-3 rounded-xl border border-border bg-input-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 appearance-none cursor-pointer"
                  >
                    <option value="">Any Duration</option>
                    <option value="hourly">Hourly</option>
                    <option value="daily">Daily</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
              </div>

              {/* Dual CTAs */}
              <div className="grid sm:grid-cols-2 gap-2.5">
                <a
                  href={`${WHATSAPP_BASE}${whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white rounded-xl text-sm hover:bg-[#1ebe5d] transition-all hover:shadow-lg hover:shadow-green-400/20 active:scale-[0.99]"
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Request on WhatsApp
                </a>
                <button
                  onClick={handleSearch}
                  className="flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl text-sm hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20 active:scale-[0.99]"
                >
                  Browse Caregivers
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 text-sm text-muted-foreground"
            >
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-green-500" />
                Police verified
              </span>
              <span className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-accent" />
                4.8 avg rating
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-primary" />
                Fast response
              </span>
            </motion.div>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1666888735928-68814027acbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYW5ueSUyMGJhYnlzaXR0ZXIlMjBwbGF5aW5nJTIwd2l0aCUyMGNoaWxkfGVufDF8fHx8MTc3NjQzOTM2OHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Nanny playing with child"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>

              {/* Floating card: Rating */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="absolute -bottom-6 -left-8 bg-white rounded-2xl shadow-xl p-4 border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                    <Star className="w-5 h-5 text-accent fill-accent" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">4.9 ★ Rating</p>
                    <p className="text-xs text-muted-foreground">From 2000+ families</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating card: Verified */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                    <Shield className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Verified</p>
                    <p className="text-xs text-muted-foreground">Background checked</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20"
        >
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="bg-white rounded-2xl p-5 border border-border shadow-sm text-center">
              <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <p className="text-2xl font-bold text-foreground">{value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}