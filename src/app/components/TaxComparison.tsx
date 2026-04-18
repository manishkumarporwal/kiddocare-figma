import { motion } from 'motion/react';
import { TrendingDown, TrendingUp, Award, ArrowRight } from 'lucide-react';
import { SalaryData } from '../App';
import { calculateOldRegimeTax, calculateNewRegimeTax } from '../utils/taxCalculations';

export default function TaxComparison({ salaryData }: { salaryData: SalaryData }) {
  console.log('TaxComparison received salaryData:', salaryData);

  const oldRegime = calculateOldRegimeTax(salaryData);
  const newRegime = calculateNewRegimeTax(salaryData);

  console.log('Old Regime calculation:', oldRegime);
  console.log('New Regime calculation:', newRegime);

  const savings = oldRegime.totalTax - newRegime.totalTax;
  const recommendedRegime = savings > 0 ? 'new' : 'old';
  const savingsAmount = Math.abs(savings);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-primary mb-4">Tax Regime Comparison</h2>
          <p className="text-lg text-muted-foreground">
            See which regime saves you more money
          </p>
        </motion.div>

        {/* Recommendation Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8 p-6 bg-gradient-to-r from-accent to-cyan-500 rounded-2xl text-white"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm font-medium opacity-90">Recommended for You</div>
                <div className="text-2xl font-bold">
                  {recommendedRegime === 'new' ? 'New Tax Regime' : 'Old Tax Regime'}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium opacity-90">Annual Savings</div>
              <div className="text-3xl font-bold">{formatCurrency(savingsAmount)}</div>
            </div>
          </div>
        </motion.div>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Old Regime */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className={`relative bg-white rounded-2xl shadow-xl p-8 border-2 ${
              recommendedRegime === 'old'
                ? 'border-accent shadow-accent/20'
                : 'border-border'
            }`}
          >
            {recommendedRegime === 'old' && (
              <div className="absolute -top-3 left-6 px-4 py-1 bg-accent text-white rounded-full text-sm font-semibold">
                Best for You
              </div>
            )}

            <div className="mb-6">
              <h3 className="text-2xl font-bold text-primary mb-2">Old Tax Regime</h3>
              <p className="text-sm text-muted-foreground">
                With deductions & exemptions
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-border">
                <span className="text-sm text-muted-foreground">Taxable Income</span>
                <span className="font-semibold">{formatCurrency(oldRegime.taxableIncome)}</span>
              </div>

              <div className="flex justify-between items-center pb-3 border-b border-border">
                <span className="text-sm text-muted-foreground">Total Deductions</span>
                <span className="font-semibold text-accent">
                  -{formatCurrency(oldRegime.totalDeductions)}
                </span>
              </div>

              <div className="flex justify-between items-center pb-3 border-b border-border">
                <span className="text-sm text-muted-foreground">Income Tax</span>
                <span className="font-semibold">{formatCurrency(oldRegime.totalTax)}</span>
              </div>

              <div className="pt-4 mt-4 border-t-2 border-border">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-foreground">Annual Take-Home</span>
                  <span className="text-2xl font-bold text-primary">
                    {formatCurrency(oldRegime.netAnnualTakeHome)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Monthly In-Hand</span>
                  <span className="text-lg font-bold text-accent">
                    {formatCurrency(oldRegime.monthlyInHand)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* New Regime */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className={`relative bg-white rounded-2xl shadow-xl p-8 border-2 ${
              recommendedRegime === 'new'
                ? 'border-accent shadow-accent/20'
                : 'border-border'
            }`}
          >
            {recommendedRegime === 'new' && (
              <div className="absolute -top-3 left-6 px-4 py-1 bg-accent text-white rounded-full text-sm font-semibold">
                Best for You
              </div>
            )}

            <div className="mb-6">
              <h3 className="text-2xl font-bold text-primary mb-2">New Tax Regime</h3>
              <p className="text-sm text-muted-foreground">
                Lower rates, no deductions
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-border">
                <span className="text-sm text-muted-foreground">Taxable Income</span>
                <span className="font-semibold">{formatCurrency(newRegime.taxableIncome)}</span>
              </div>

              <div className="flex justify-between items-center pb-3 border-b border-border">
                <span className="text-sm text-muted-foreground">Total Deductions</span>
                <span className="font-semibold text-accent">
                  -{formatCurrency(newRegime.totalDeductions)}
                </span>
              </div>

              <div className="flex justify-between items-center pb-3 border-b border-border">
                <span className="text-sm text-muted-foreground">Income Tax</span>
                <span className="font-semibold">{formatCurrency(newRegime.totalTax)}</span>
              </div>

              <div className="pt-4 mt-4 border-t-2 border-border">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-foreground">Annual Take-Home</span>
                  <span className="text-2xl font-bold text-primary">
                    {formatCurrency(newRegime.netAnnualTakeHome)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Monthly In-Hand</span>
                  <span className="text-lg font-bold text-accent">
                    {formatCurrency(newRegime.monthlyInHand)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-white rounded-xl p-6 border border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Tax Difference</span>
              {savings > 0 ? (
                <TrendingDown className="w-5 h-5 text-accent" />
              ) : (
                <TrendingUp className="w-5 h-5 text-destructive" />
              )}
            </div>
            <div className="text-2xl font-bold text-primary">
              {formatCurrency(savingsAmount)}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {savings > 0 ? 'Save with New Regime' : 'Save with Old Regime'}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-border">
            <div className="text-sm text-muted-foreground mb-2">Monthly Difference</div>
            <div className="text-2xl font-bold text-primary">
              {formatCurrency(Math.abs(newRegime.monthlyInHand - oldRegime.monthlyInHand))}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Per month in-hand
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-border">
            <div className="text-sm text-muted-foreground mb-2">Effective Tax Rate</div>
            <div className="text-2xl font-bold text-primary">
              {((recommendedRegime === 'new' ? newRegime.totalTax : oldRegime.totalTax) /
                salaryData.annualCTC * 100).toFixed(1)}%
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Of your CTC
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
