import { SalaryData, TaxCalculation } from '../App';

export function calculateOldRegimeTax(salaryData: SalaryData): TaxCalculation {
  const {
    annualCTC,
    basicSalary,
    hra,
    employeePF,
    professionalTax,
    standardDeduction,
    deduction80C,
    deduction80D,
    homeLoanInterest,
    rentPaid,
    cityType,
  } = salaryData;

  // Calculate HRA exemption
  const hraReceived = hra;
  const rentPaidAmount = rentPaid;
  const excessRent = Math.max(0, rentPaidAmount - (basicSalary * 0.1));
  const hraLimit = cityType === 'metro' ? basicSalary * 0.5 : basicSalary * 0.4;
  const hraExemption = Math.min(hraReceived, excessRent, hraLimit);

  // Gross total income
  const grossIncome = annualCTC - employeePF;

  // Deductions under old regime
  const totalDeductions =
    standardDeduction +
    Math.min(deduction80C + employeePF, 150000) +
    deduction80D +
    homeLoanInterest +
    hraExemption +
    professionalTax;

  // Taxable income
  const taxableIncome = Math.max(0, grossIncome - totalDeductions);

  // Tax calculation (Old Regime)
  let tax = 0;
  if (taxableIncome <= 250000) {
    tax = 0;
  } else if (taxableIncome <= 500000) {
    tax = (taxableIncome - 250000) * 0.05;
  } else if (taxableIncome <= 1000000) {
    tax = 12500 + (taxableIncome - 500000) * 0.2;
  } else {
    tax = 12500 + 100000 + (taxableIncome - 1000000) * 0.3;
  }

  // Rebate under 87A (if applicable)
  if (taxableIncome <= 500000) {
    tax = Math.max(0, tax - 12500);
  }

  // Surcharge (if applicable)
  const surcharge = taxableIncome > 5000000 ? tax * 0.1 : 0;

  // Health and Education Cess
  const cess = (tax + surcharge) * 0.04;

  const totalTax = tax + surcharge + cess;
  const netAnnualTakeHome = annualCTC - employeePF - totalTax - professionalTax;
  const monthlyInHand = netAnnualTakeHome / 12;

  return {
    regime: 'old',
    taxableIncome,
    totalDeductions,
    totalTax,
    surcharge,
    cess,
    netAnnualTakeHome,
    monthlyInHand,
  };
}

export function calculateNewRegimeTax(salaryData: SalaryData): TaxCalculation {
  const {
    annualCTC,
    employeePF,
    professionalTax,
    standardDeduction,
  } = salaryData;

  // Gross total income
  const grossIncome = annualCTC - employeePF;

  // Under new regime, only standard deduction is allowed
  const totalDeductions = standardDeduction;

  // Taxable income
  const taxableIncome = Math.max(0, grossIncome - totalDeductions);

  // Tax calculation (New Regime - 2024 onwards)
  let tax = 0;
  if (taxableIncome <= 300000) {
    tax = 0;
  } else if (taxableIncome <= 600000) {
    tax = (taxableIncome - 300000) * 0.05;
  } else if (taxableIncome <= 900000) {
    tax = 15000 + (taxableIncome - 600000) * 0.1;
  } else if (taxableIncome <= 1200000) {
    tax = 15000 + 30000 + (taxableIncome - 900000) * 0.15;
  } else if (taxableIncome <= 1500000) {
    tax = 15000 + 30000 + 45000 + (taxableIncome - 1200000) * 0.2;
  } else {
    tax = 15000 + 30000 + 45000 + 60000 + (taxableIncome - 1500000) * 0.3;
  }

  // Rebate under 87A (if applicable)
  if (taxableIncome <= 700000) {
    tax = Math.max(0, tax - 25000);
  }

  // Surcharge (if applicable)
  const surcharge = taxableIncome > 5000000 ? tax * 0.1 : 0;

  // Health and Education Cess
  const cess = (tax + surcharge) * 0.04;

  const totalTax = tax + surcharge + cess;
  const netAnnualTakeHome = annualCTC - employeePF - totalTax - professionalTax;
  const monthlyInHand = netAnnualTakeHome / 12;

  return {
    regime: 'new',
    taxableIncome,
    totalDeductions,
    totalTax,
    surcharge,
    cess,
    netAnnualTakeHome,
    monthlyInHand,
  };
}
