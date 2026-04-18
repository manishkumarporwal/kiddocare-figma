import { motion } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { SalaryData } from '../App';
import { calculateNewRegimeTax, calculateOldRegimeTax } from '../utils/taxCalculations';

export default function SalaryBreakdown({ salaryData }: { salaryData: SalaryData }) {
  const oldRegime = calculateOldRegimeTax(salaryData);
  const newRegime = calculateNewRegimeTax(salaryData);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Pie chart data for salary breakdown
  const pieData = [
    { name: 'Basic Salary', value: salaryData.basicSalary, color: '#10b981' },
    { name: 'HRA', value: salaryData.hra, color: '#06b6d4' },
    { name: 'Special Allowance', value: salaryData.specialAllowance, color: '#8b5cf6' },
    { name: 'Bonus', value: salaryData.bonus, color: '#f59e0b' },
    { name: 'Other', value: salaryData.otherAllowances, color: '#64748b' },
  ].filter(item => item.value > 0);

  // Bar chart data for comparison
  const barData = [
    {
      name: 'Old Regime',
      'Take Home': oldRegime.netAnnualTakeHome,
      'Tax': oldRegime.totalTax,
      'PF': salaryData.employeePF,
    },
    {
      name: 'New Regime',
      'Take Home': newRegime.netAnnualTakeHome,
      'Tax': newRegime.totalTax,
      'PF': salaryData.employeePF,
    },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-border">
          <p className="font-semibold text-primary mb-2">{payload[0].payload.name}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-primary mb-4">Salary Breakdown</h2>
          <p className="text-lg text-muted-foreground">
            Visual breakdown of your compensation and deductions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* CTC Components Pie Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-border"
          >
            <h3 className="text-2xl font-bold text-primary mb-6">CTC Components</h3>

            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            <div className="mt-6 space-y-3">
              {pieData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="font-semibold">{formatCurrency(item.value)}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Monthly Breakdown */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-border"
          >
            <h3 className="text-2xl font-bold text-primary mb-6">Monthly Breakdown</h3>

            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-r from-accent/10 to-cyan-400/10 rounded-xl border border-accent/20">
                <div className="text-sm text-muted-foreground mb-1">Monthly Gross</div>
                <div className="text-3xl font-bold text-primary">
                  {formatCurrency(salaryData.annualCTC / 12)}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-border">
                  <span className="text-sm text-muted-foreground">Employee PF</span>
                  <span className="font-semibold text-destructive">
                    -{formatCurrency(salaryData.employeePF / 12)}
                  </span>
                </div>

                <div className="flex justify-between items-center pb-3 border-b border-border">
                  <span className="text-sm text-muted-foreground">Professional Tax</span>
                  <span className="font-semibold text-destructive">
                    -{formatCurrency(salaryData.professionalTax / 12)}
                  </span>
                </div>

                <div className="flex justify-between items-center pb-3 border-b border-border">
                  <span className="text-sm text-muted-foreground">Income Tax (New Regime)</span>
                  <span className="font-semibold text-destructive">
                    -{formatCurrency(newRegime.totalTax / 12)}
                  </span>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t-2 border-primary">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-foreground">Monthly In-Hand</span>
                  <span className="text-3xl font-bold text-accent">
                    {formatCurrency(newRegime.monthlyInHand)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Regime Comparison Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-white rounded-2xl shadow-lg p-8 border border-border"
        >
          <h3 className="text-2xl font-bold text-primary mb-6">Annual Comparison</h3>

          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis
                tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="Take Home" fill="#10b981" radius={[8, 8, 0, 0]} />
              <Bar dataKey="Tax" fill="#ef4444" radius={[8, 8, 0, 0]} />
              <Bar dataKey="PF" fill="#64748b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-accent/10 rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">Annual CTC</div>
              <div className="text-2xl font-bold text-primary">
                {formatCurrency(salaryData.annualCTC)}
              </div>
            </div>

            <div className="p-4 bg-destructive/10 rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">Total Deductions</div>
              <div className="text-2xl font-bold text-destructive">
                {formatCurrency(salaryData.annualCTC - newRegime.netAnnualTakeHome)}
              </div>
            </div>

            <div className="p-4 bg-accent/10 rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">Net Take-Home</div>
              <div className="text-2xl font-bold text-accent">
                {formatCurrency(newRegime.netAnnualTakeHome)}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
