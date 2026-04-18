import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import { SalaryData } from '../App';

export default function SalaryForm({ onCalculate }: { onCalculate: (data: SalaryData) => void }) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [formData, setFormData] = useState<SalaryData>({
    annualCTC: 1800000,
    basicSalary: 720000,
    hra: 360000,
    specialAllowance: 540000,
    bonus: 180000,
    employerPF: 21600,
    employeePF: 21600,
    otherAllowances: 0,
    professionalTax: 2400,
    standardDeduction: 50000,
    deduction80C: 150000,
    deduction80D: 25000,
    homeLoanInterest: 0,
    rentPaid: 180000,
    cityType: 'metro',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted with data:', formData);
    onCalculate(formData);
  };

  const updateField = (field: keyof SalaryData, value: number | string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-border">
        <h2 className="text-2xl font-bold text-primary mb-6">Basic Salary Information</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Annual CTC (₹)
            </label>
            <input
              type="number"
              value={formData.annualCTC}
              onChange={(e) => updateField('annualCTC', Number(e.target.value))}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Basic Salary (₹)
            </label>
            <input
              type="number"
              value={formData.basicSalary}
              onChange={(e) => updateField('basicSalary', Number(e.target.value))}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              HRA (₹)
            </label>
            <input
              type="number"
              value={formData.hra}
              onChange={(e) => updateField('hra', Number(e.target.value))}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Special Allowance (₹)
            </label>
            <input
              type="number"
              value={formData.specialAllowance}
              onChange={(e) => updateField('specialAllowance', Number(e.target.value))}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Annual Bonus (₹)
            </label>
            <input
              type="number"
              value={formData.bonus}
              onChange={(e) => updateField('bonus', Number(e.target.value))}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Employee PF (₹)
            </label>
            <input
              type="number"
              value={formData.employeePF}
              onChange={(e) => updateField('employeePF', Number(e.target.value))}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Advanced Options */}
      <div className="bg-white rounded-2xl shadow-lg border border-border overflow-hidden">
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full px-8 py-4 flex items-center justify-between hover:bg-muted transition-colors"
        >
          <span className="text-lg font-semibold text-primary">
            Deductions & Advanced Options
          </span>
          {showAdvanced ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </button>

        {showAdvanced && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="px-8 pb-8 border-t border-border"
          >
            <div className="grid md:grid-cols-2 gap-6 pt-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  80C Deductions (₹)
                </label>
                <input
                  type="number"
                  value={formData.deduction80C}
                  onChange={(e) => updateField('deduction80C', Number(e.target.value))}
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
                <p className="text-xs text-muted-foreground mt-1">Max ₹1,50,000</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  80D Deductions (₹)
                </label>
                <input
                  type="number"
                  value={formData.deduction80D}
                  onChange={(e) => updateField('deduction80D', Number(e.target.value))}
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
                <p className="text-xs text-muted-foreground mt-1">Health insurance</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Home Loan Interest (₹)
                </label>
                <input
                  type="number"
                  value={formData.homeLoanInterest}
                  onChange={(e) => updateField('homeLoanInterest', Number(e.target.value))}
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Annual Rent Paid (₹)
                </label>
                <input
                  type="number"
                  value={formData.rentPaid}
                  onChange={(e) => updateField('rentPaid', Number(e.target.value))}
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  City Type
                </label>
                <select
                  value={formData.cityType}
                  onChange={(e) => updateField('cityType', e.target.value)}
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                >
                  <option value="metro">Metro (50% of HRA)</option>
                  <option value="non-metro">Non-Metro (40% of HRA)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Professional Tax (₹)
                </label>
                <input
                  type="number"
                  value={formData.professionalTax}
                  onChange={(e) => updateField('professionalTax', Number(e.target.value))}
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Employer PF (₹)
                </label>
                <input
                  type="number"
                  value={formData.employerPF}
                  onChange={(e) => updateField('employerPF', Number(e.target.value))}
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Other Allowances (₹)
                </label>
                <input
                  type="number"
                  value={formData.otherAllowances}
                  onChange={(e) => updateField('otherAllowances', Number(e.target.value))}
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <div className="flex justify-center">
        <button
          type="submit"
          className="px-12 py-4 bg-accent text-white rounded-xl hover:bg-accent/90 transition-all hover:shadow-xl hover:shadow-accent/30 font-semibold text-lg"
        >
          Calculate Tax & Take-Home
        </button>
      </div>
    </form>
  );
}
