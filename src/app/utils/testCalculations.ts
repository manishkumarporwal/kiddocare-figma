import { SalaryData, TaxCalculation } from '../App';
import { calculateOldRegimeTax, calculateNewRegimeTax } from '../utils/taxCalculations';

export function testCalculations() {
  const testData: SalaryData = {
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
    cityType: 'metro' as const,
  };

  const oldRegime = calculateOldRegimeTax(testData);
  const newRegime = calculateNewRegimeTax(testData);

  return {
    testData,
    oldRegime,
    newRegime,
    savings: oldRegime.totalTax - newRegime.totalTax
  };
}
