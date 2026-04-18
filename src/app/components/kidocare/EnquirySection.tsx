import { motion } from 'motion/react';
import { Phone, MessageCircle, Clock, MapPin, Baby, CalendarDays } from 'lucide-react';

const whatsappBase = 'https://wa.me/919742372079?text=';

const quickRequests = [
  {
    icon: Clock,
    label: 'Hourly Babysitter',
    color: 'bg-blue-50 text-blue-600 border-blue-200',
    msg: "Hi Kiddocare! I need an hourly babysitter in Bangalore. Can you help me find one?",
  },
  {
    icon: CalendarDays,
    label: 'Full-Day Nanny',
    color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    msg: "Hi Kiddocare! I'm looking for a full-day nanny in Bangalore. Please help.",
  },
  {
    icon: Baby,
    label: 'Newborn Care',
    color: 'bg-pink-50 text-pink-600 border-pink-200',
    msg: "Hi Kiddocare! I need a newborn care specialist in Bangalore. Can you suggest someone?",
  },
  {
    icon: MapPin,
    label: 'Monthly Nanny',
    color: 'bg-purple-50 text-purple-700 border-purple-200',
    msg: "Hi Kiddocare! I'm looking for a monthly nanny in Bangalore. Please help me find one.",
  },
];

export function EnquirySection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-secondary rounded-full text-xs font-semibold text-primary uppercase tracking-wider mb-4">
            Get in Touch
          </span>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Tell Us What You{' '}
            <span className="text-primary">Need</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            No forms, no waiting. Reach us directly on WhatsApp or call us — we'll personally help you find the right caregiver for your family in Bangalore.
          </p>
        </motion.div>

        {/* Quick request buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10"
        >
          {quickRequests.map((req, i) => (
            <motion.a
              key={req.label}
              href={`${whatsappBase}${encodeURIComponent(req.msg)}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 cursor-pointer hover:scale-[1.03] transition-all ${req.color}`}
            >
              <div className="w-10 h-10 rounded-xl bg-white/70 flex items-center justify-center">
                <req.icon className="w-5 h-5" />
              </div>
              <span className="text-sm font-semibold text-center leading-snug">{req.label}</span>
            </motion.a>
          ))}
        </motion.div>

        {/* Main CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#f5f3ff] to-[#fdfbf7] rounded-3xl border border-border p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Reach us directly — <span className="text-primary">we respond fast</span>
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Just tell us your child's age, your area in Bangalore, what type of care you need, and your preferred schedule. We'll do the rest.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {[
                  'Typical response time: under 1 hour',
                  'Available Mon–Sat, 8 AM – 8 PM',
                  'Free consultation, no commitment',
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Buttons */}
            <div className="flex flex-col gap-4">
              <a
                href={`${whatsappBase}${encodeURIComponent("Hi Kiddocare! I'm looking for a caregiver in Bangalore. Can you help me find the right one for my family?")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 py-4 px-6 bg-[#25D366] text-white rounded-2xl hover:bg-[#1ebe5d] transition-all hover:shadow-lg hover:shadow-green-400/20 active:scale-[0.98]"
              >
                <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <div className="text-left">
                  <p className="font-semibold">Chat on WhatsApp</p>
                  <p className="text-xs text-white/80">Fastest way to reach us</p>
                </div>
              </a>

              <a
                href="tel:+919742372079"
                className="flex items-center justify-center gap-3 py-4 px-6 bg-white text-foreground rounded-2xl border-2 border-border hover:border-primary/40 hover:bg-secondary transition-all active:scale-[0.98]"
              >
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="text-left">
                  <p className="font-semibold">Call Us</p>
                  <p className="text-xs text-muted-foreground">+91 97423 72079</p>
                </div>
              </a>

              <a
                href="mailto:hello@kiddocare.in"
                className="flex items-center justify-center gap-3 py-4 px-6 bg-white text-foreground rounded-2xl border-2 border-border hover:border-primary/40 hover:bg-secondary transition-all active:scale-[0.98]"
              >
                <MessageCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="text-left">
                  <p className="font-semibold">Email Us</p>
                  <p className="text-xs text-muted-foreground">hello@kiddocare.in</p>
                </div>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
