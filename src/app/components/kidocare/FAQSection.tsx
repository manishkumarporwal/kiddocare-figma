import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Is Kiddocare available only in Bangalore?',
    a: 'Yes, Kiddocare is exclusively for Bangalore. We focus on our city to ensure the highest quality caregivers and hyper-local service. This allows us to do thorough background verification with Bangalore police and local references.',
  },
  {
    q: 'What is the minimum booking duration?',
    a: 'For hourly bookings, the minimum is 2 hours. Daily bookings are typically 8–10 hours. Monthly engagements are for the full month with one day off per week by default.',
  },
  {
    q: 'Are all caregivers background verified?',
    a: 'We conduct Aadhaar verification and police background checks for all verified caregivers (shown with a "Verified" badge). Some newer caregivers may still be undergoing the process, which is clearly indicated on their profile.',
  },
  {
    q: 'Can I request a trial visit before committing?',
    a: 'Absolutely! We strongly encourage a paid trial visit (2–3 hours) before any long-term booking. This helps both your family and the caregiver get comfortable and assess compatibility.',
  },
  {
    q: 'What happens if the caregiver doesn\'t show up?',
    a: 'We take reliability very seriously. If a caregiver fails to show up without notice, we will arrange a replacement as quickly as possible and you will receive a credit for that booking. Repeated no-shows result in caregiver removal from our platform.',
  },
  {
    q: 'How do payments work?',
    a: 'For monthly engagements, payment is made directly to the caregiver at the start of the month. For hourly and daily bookings, you can pay cash or UPI directly to the caregiver. Kiddocare charges a small platform fee for connecting you with caregivers.',
  },
  {
    q: 'What if I need a nanny for overnight or night shifts?',
    a: 'We have caregivers who offer overnight and night shift services. You can filter for this when searching. Night shift rates are typically 1.5x the standard rate due to the nature of the work.',
  },
  {
    q: 'Can I hire a male caregiver or manny?',
    a: 'Yes, we have male caregivers (mannies) available on our platform. You can find them by browsing profiles — we currently have a smaller number but are actively growing this category.',
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 bg-secondary rounded-full text-xs font-semibold text-primary uppercase tracking-wider mb-4">
            Common Questions
          </span>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Frequently Asked{' '}
            <span className="text-primary">Questions</span>
          </h2>
          <p className="text-muted-foreground">
            Everything you need to know about using Kiddocare in Bangalore.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="bg-white rounded-2xl border border-border overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-muted/30 transition-colors"
              >
                <span className="font-medium text-foreground text-sm pr-4">{faq.q}</span>
                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                </motion.div>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 border-t border-border pt-4">
                      <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}