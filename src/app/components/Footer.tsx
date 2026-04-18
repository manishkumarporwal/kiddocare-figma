import { Calculator } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">SalaryIQ</span>
            </div>
            <p className="text-white/70 mb-4 max-w-md">
              Fast, accurate salary and tax calculations built for Indian IT professionals. Make smarter financial decisions without the complexity.
            </p>
            <p className="text-sm text-white/50">
              Updated for Financial Year 2026-27
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-white/70">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Tax Calculator
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Salary Tool
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Resources
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-white/70">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Disclaimer
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-white/50">
              © 2026 SalaryIQ. All rights reserved.
            </p>
            <p className="text-xs text-white/40 max-w-2xl text-center md:text-right">
              Disclaimer: This calculator provides estimates based on standard tax rules. Actual tax liability may vary. Please consult a tax professional for personalized advice.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
