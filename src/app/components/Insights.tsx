import { motion } from 'motion/react';
import { Lightbulb, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';
import { SalaryData } from '../App';
import { calculateNewRegimeTax, calculateOldRegimeTax } from '../utils/taxCalculations';

export default function Insights({ salaryData }: { salaryData: SalaryData }) {
  const oldRegime = calculateOldRegimeTax(salaryData);
  const newRegime = calculateNewRegimeTax(salaryData);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const savings = oldRegime.totalTax - newRegime.totalTax;
  const recommendedRegime = savings > 0 ? 'new' : 'old';

  const insights = [];

  // Insight 1: Regime recommendation
  if (recommendedRegime === 'new') {
    insights.push({
      type: 'success',
      icon: CheckCircle2,
      title: 'New Regime is Better for You',
      description: `You save ${formatCurrency(Math.abs(savings))} annually by choosing the New Tax Regime. Your monthly in-hand increases by ${formatCurrency(Math.abs(savings) / 12)}.`,
      color: 'accent',
    });
  } else {
    insights.push({
      type: 'success',
      icon: CheckCircle2,
      title: 'Old Regime Works Better for You',
      description: `With your current deductions, the Old Tax Regime saves you ${formatCurrency(Math.abs(savings))} annually. Your investments and exemptions are making a difference.`,
      color: 'accent',
    });
  }

  // Insight 2: Deduction impact
  if (salaryData.deduction80C > 100000 && recommendedRegime === 'old') {
    insights.push({
      type: 'tip',
      icon: Lightbulb,
      title: 'Your 80C Investments are Valuable',
      description: `You're claiming ${formatCurrency(salaryData.deduction80C)} under 80C. This significantly reduces your taxable income under the Old Regime. Consider maximizing this to ₹1,50,000.`,
      color: 'primary',
    });
  }

  // Insight 3: HRA impact
  const hraPercent = (salaryData.hra / salaryData.annualCTC) * 100;
  if (hraPercent > 30 && salaryData.rentPaid > 0) {
    insights.push({
      type: 'info',
      icon: TrendingUp,
      title: 'HRA Exemption is Significant',
      description: `Your HRA is ${hraPercent.toFixed(0)}% of CTC. With rent paid of ${formatCurrency(salaryData.rentPaid)}, you're benefiting from substantial HRA exemptions under the Old Regime.`,
      color: 'cyan',
    });
  }

  // Insight 4: Home loan benefit
  if (salaryData.homeLoanInterest > 0) {
    insights.push({
      type: 'tip',
      icon: Lightbulb,
      title: 'Home Loan Interest Deduction',
      description: `You're claiming ${formatCurrency(salaryData.homeLoanInterest)} as home loan interest. This is only available under the Old Regime and can save significant tax.`,
      color: 'primary',
    });
  }

  // Insight 5: Effective tax rate
  const effectiveTaxRate = ((recommendedRegime === 'new' ? newRegime.totalTax : oldRegime.totalTax) / salaryData.annualCTC) * 100;
  insights.push({
    type: 'info',
    icon: AlertCircle,
    title: 'Your Effective Tax Rate',
    description: `Your effective tax rate is ${effectiveTaxRate.toFixed(1)}% of your CTC. This is the actual percentage of your income going to taxes after all calculations.`,
    color: 'slate',
  });

  // Insight 6: Maximize deductions suggestion
  if (salaryData.deduction80C < 150000 && recommendedRegime === 'old') {
    const potentialSavings = (150000 - salaryData.deduction80C) * 0.2;
    insights.push({
      type: 'tip',
      icon: TrendingUp,
      title: 'Maximize Your 80C Deductions',
      description: `You're currently claiming ${formatCurrency(salaryData.deduction80C)} under 80C. By increasing it to ₹1,50,000, you could save an additional ${formatCurrency(potentialSavings)} in taxes.`,
      color: 'primary',
    });
  }

  // Insight 7: Health insurance suggestion
  if (salaryData.deduction80D < 25000 && recommendedRegime === 'old') {
    insights.push({
      type: 'info',
      icon: AlertCircle,
      title: 'Health Insurance Benefits',
      description: `You're claiming ${formatCurrency(salaryData.deduction80D)} under 80D. Consider maximizing health insurance coverage to ₹25,000 (₹50,000 if covering senior citizens) for additional tax benefits.`,
      color: 'slate',
    });
  }

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'accent':
        return 'bg-accent/10 border-accent text-accent';
      case 'primary':
        return 'bg-primary/10 border-primary text-primary';
      case 'cyan':
        return 'bg-cyan-500/10 border-cyan-500 text-cyan-600';
      case 'slate':
        return 'bg-slate-500/10 border-slate-500 text-slate-600';
      default:
        return 'bg-muted border-border text-foreground';
    }
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-primary mb-4">Smart Insights</h2>
          <p className="text-lg text-muted-foreground">
            Personalized recommendations based on your salary structure
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {insights.map((insight, index) => {
            const Icon = insight.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6 border border-border hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${getColorClasses(insight.color)} border`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-primary mb-2">
                      {insight.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {insight.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
