import { Link } from 'react-router';
import { Baby, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export function KidocareFooter() {
  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                <Baby className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold">Kiddo<span className="text-accent">care</span>.in</span>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-5">
              Bangalore's most trusted platform for finding verified nannies and babysitters for your little ones.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Find a Nanny', to: '/find-nanny' },
                { label: 'Hourly Babysitter', to: '/find-nanny?duration=hourly' },
                { label: 'Daily Nanny', to: '/find-nanny?duration=daily' },
                { label: 'Monthly Nanny', to: '/find-nanny?duration=monthly' },
                { label: 'Night Nanny', to: '/find-nanny' },
                { label: 'Special Needs Care', to: '/find-nanny' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-sm text-white/60 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-semibold text-white mb-4">Popular Areas</h4>
            <ul className="space-y-2.5">
              {[
                'Koramangala', 'Indiranagar', 'Whitefield', 'HSR Layout',
                'Jayanagar', 'Marathahalli', 'Bellandur', 'BTM Layout',
              ].map((area) => (
                <li key={area}>
                  <Link to={`/find-nanny?area=${area}`} className="text-sm text-white/60 hover:text-white transition-colors">
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-white/60">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" />
                Kiddocare.in, Koramangala,<br />Bangalore, Karnataka 560034
              </li>
              <li>
                <a href="tel:+919742372079" className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors">
                  <Phone className="w-4 h-4 flex-shrink-0 text-accent" />
                  +91 97423 72079
                </a>
              </li>
              <li>
                <a href="mailto:hello@kiddocare.in" className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors">
                  <Mail className="w-4 h-4 flex-shrink-0 text-accent" />
                  hello@kiddocare.in
                </a>
              </li>
            </ul>

            <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-xs text-white/50 mb-2">List your caregiver profile</p>
              <a
                href="mailto:join@kiddocare.in"
                className="text-sm font-medium text-accent hover:text-accent/80 transition-colors"
              >
                join@kiddocare.in →
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            © 2026 Kiddocare.in · All rights reserved · Bangalore, India
          </p>
          <div className="flex gap-6 text-xs text-white/40">
            <a href="#" className="hover:text-white/70 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/70 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/70 transition-colors">Safety</a>
          </div>
        </div>
      </div>
    </footer>
  );
}