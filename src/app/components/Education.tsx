import { motion } from 'motion/react';
import { useState } from 'react';
import { ChevronDown, HelpCircle, DollarSign, Scale, TrendingUp } from 'lucide-react';

export default function Education() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      icon: DollarSign,
      question: 'What is CTC?',
      answer: 'CTC (Cost to Company) is the total amount a company spends on an employee annually. It includes your salary, allowances, bonuses, and employer contributions like PF. Your in-hand salary is always less than CTC due to deductions and taxes.',
    },
    {
      icon: TrendingUp,
      question: 'What is in-hand salary?',
      answer: 'In-hand salary (or take-home salary) is the actual amount you receive in your bank account after all deductions. This includes deductions for PF, professional tax, income tax, and other statutory deductions.',
    },
    {
      icon: Scale,
      question: 'Old vs New Tax Regime: What\'s the difference?',
      answer: 'Old Tax Regime allows deductions like 80C, HRA, and home loan interest, which can reduce your taxable income. New Tax Regime has lower tax rates but doesn\'t allow most deductions. Choose based on your deductions - if you have significant investments and exemptions, Old Regime might be better.',
    },
    {
      icon: HelpCircle,
      question: 'When should I choose the Old Tax Regime?',
      answer: 'Choose the Old Tax Regime if you have significant deductions like 80C investments (₹1.5L+), home loan interest, or high HRA claims. If your total deductions exceed ₹2-2.5 lakhs annually, Old Regime usually works better.',
    },
    {
      icon: HelpCircle,
      question: 'When should I choose the New Tax Regime?',
      answer: 'Choose the New Tax Regime if you have minimal deductions, don\'t invest much in tax-saving instruments, or are a first-time taxpayer. The lower tax rates without deductions can be more beneficial for those with simpler financial profiles.',
    },
    {
      icon: DollarSign,
      question: 'What are 80C deductions?',
      answer: 'Section 80C allows deductions up to ₹1.5 lakhs for investments in PPF, ELSS, EPF, life insurance premiums, principal repayment of home loan, NSC, and children\'s tuition fees. These reduce your taxable income under the Old Tax Regime.',
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-primary mb-4">
            Quick Guide
          </h2>
          <p className="text-xl text-muted-foreground">
            Understand salary and tax concepts without the jargon
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const Icon = faq.icon;
            const isOpen = openFaq === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <span className="font-semibold text-primary text-lg">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground transition-transform flex-shrink-0 ml-4 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-5 border-t border-border"
                  >
                    <p className="text-muted-foreground leading-relaxed pt-4">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-8 bg-gradient-to-r from-accent/10 to-cyan-400/10 rounded-2xl border border-accent/20"
        >
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">
                Pro Tip: Review Annually
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Tax laws and your financial situation change. Review your tax regime choice every year at the start of the financial year (April) to ensure you're maximizing your take-home salary.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
