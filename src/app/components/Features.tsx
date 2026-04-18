import { motion } from 'motion/react';
import { Calculator, TrendingUp, PieChart, FileText, Lightbulb, BarChart3 } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Calculator,
      title: 'Salary Calculator',
      description: 'Calculate your in-hand salary with precision using comprehensive salary components and tax rules.',
      color: 'accent',
    },
    {
      icon: TrendingUp,
      title: 'Tax Regime Comparison',
      description: 'Compare Old vs New Tax Regime side-by-side to make informed decisions about your tax filing.',
      color: 'cyan',
    },
    {
      icon: PieChart,
      title: 'Salary Breakdown',
      description: 'Visualize your CTC components, deductions, and take-home pay with interactive charts.',
      color: 'purple',
    },
    {
      icon: Lightbulb,
      title: 'Smart Insights',
      description: 'Get personalized recommendations on tax savings and deduction optimization.',
      color: 'amber',
    },
    {
      icon: BarChart3,
      title: 'Deduction Planning',
      description: 'Understand which deductions benefit you most and plan your investments strategically.',
      color: 'emerald',
    },
    {
      icon: FileText,
      title: 'Detailed Reports',
      description: 'Access comprehensive breakdowns of your salary structure and tax calculations.',
      color: 'blue',
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'accent':
        return 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white';
      case 'cyan':
        return 'bg-cyan-500/10 text-cyan-600 group-hover:bg-cyan-500 group-hover:text-white';
      case 'purple':
        return 'bg-purple-500/10 text-purple-600 group-hover:bg-purple-500 group-hover:text-white';
      case 'amber':
        return 'bg-amber-500/10 text-amber-600 group-hover:bg-amber-500 group-hover:text-white';
      case 'emerald':
        return 'bg-emerald-500/10 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white';
      case 'blue':
        return 'bg-blue-500/10 text-blue-600 group-hover:bg-blue-500 group-hover:text-white';
      default:
        return 'bg-muted text-foreground';
    }
  };

  return (
    <section id="features" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-primary mb-4">
            Everything You Need
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to give you complete clarity on your salary and taxes
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-2xl p-8 border border-border hover:border-accent hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 ${getColorClasses(feature.color)}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-br from-primary to-primary/90 rounded-3xl p-12 text-white text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Why SalaryIQ?</h3>
          <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
            Built specifically for Indian IT professionals who want fast, accurate salary and tax insights without the complexity of traditional calculators.
          </p>
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-accent mb-2">100%</div>
              <div className="text-sm text-white/70">Accurate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">2 Min</div>
              <div className="text-sm text-white/70">Quick Results</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">2026</div>
              <div className="text-sm text-white/70">Updated Rules</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">Free</div>
              <div className="text-sm text-white/70">Always</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
