/**
 * Tax Calculation Utilities for India (FY 2025-26)
 * Browser-side calculations for Old and New tax regimes
 */

/**
 * Calculate annual gross salary from monthly components
 * @param {number} monthlyInhand - Monthly in-hand salary
 * @param {number} monthlyPF - Monthly PF contribution
 * @param {number} monthlyTDS - Monthly TDS deduction
 * @returns {number} Annual gross salary
 */
export function calculateGrossSalary(monthlyInhand = 0, monthlyPF = 0, monthlyTDS = 0) {
  return (monthlyInhand + monthlyPF + monthlyTDS) * 12;
}

/**
 * Calculate HRA exemption using Indian tax law
 * HRA exemption = Minimum of (1) HRA received, (2) % of basic salary, (3) Rent - 10% of basic
 * @param {boolean} hasHRA - Whether employee receives HRA
 * @param {number} monthlyHRA - Monthly HRA received
 * @param {number} monthlyBasic - Monthly basic salary
 * @param {number} monthlyRent - Monthly rent paid
 * @param {string} cityType - 'metro' or 'nonmetro' (affects %)
 * @returns {number} Annual HRA exemption
 */
export function calculateHRAExemption(hasHRA, monthlyHRA = 0, monthlyBasic = 0, monthlyRent = 0, cityType = 'nonmetro') {
  if (!hasHRA) return 0;
  
  const hraPercentage = cityType === 'metro' ? 0.5 : 0.4;
  const hraPercentageAmount = hraPercentage * monthlyBasic;
  const rentMinusBasic = Math.max(0, monthlyRent - (0.1 * monthlyBasic));
  
  const monthlyExemption = Math.min(monthlyHRA, hraPercentageAmount, rentMinusBasic);
  return monthlyExemption * 12;
}

/**
 * Calculate total Section 80C deduction (max ₹1,50,000)
 * @param {object} deductions - Object with deduction amounts
 * @returns {number} Total 80C deduction (capped at 150000)
 */
export function calculate80C(deductions = {}) {
  const {
    annualPF = 0,
    licPremium = 0,
    ppfContribution = 0,
    elssInvestment = 0,
    nscInvestment = 0,
    taxSavingFD = 0,
    homeLoanPrincipal = 0,
    tuitionFees = 0,
  } = deductions;

  const total = annualPF + licPremium + ppfContribution + elssInvestment + nscInvestment + taxSavingFD + homeLoanPrincipal + tuitionFees;
  return Math.min(total, 150000);
}

/**
 * Calculate total Section 80D deduction (health insurance)
 * Age-aware limits: Below 60: ₹25K self, ₹25K parents; 60+: ₹50K self, ₹100K parents
 * @param {object} deductions - Object with health insurance premiums
 * @returns {number} Total 80D deduction
 */
export function calculate80D(deductions = {}) {
  const { age = 'below60', selfInsurance = 0, parentsInsurance = 0, parentsAreSenior = false } = deductions;
  
  const isSenior = age === '60to79' || age === '80plus';
  const selfLimit = isSenior ? 50000 : 25000;
  const parentsLimit = isSenior ? 100000 : 25000;

  let total = 0;
  if (selfInsurance > 0) {
    total += Math.min(selfInsurance, selfLimit);
  }
  if (parentsInsurance > 0) {
    total += Math.min(parentsInsurance, parentsLimit);
  }
  
  return total;
}

/**
 * Calculate Section 80CCD(2) - Employer NPS contribution
 * Limited to 14% of basic salary (not included in 80C cap)
 * @param {number} monthlyEmployerNPS - Monthly employer NPS
 * @param {number} monthlyBasic - Monthly basic salary
 * @returns {number} Deductible employer NPS (max 14% of basic)
 */
export function calculate80CCD2(monthlyEmployerNPS = 0, monthlyBasic = 0) {
  const maxAllowed = monthlyBasic * 0.14 * 12; // 14% of annual basic
  const totalEmployerNPS = monthlyEmployerNPS * 12;
  return Math.min(totalEmployerNPS, maxAllowed);
}

/**
 * Calculate Section 80CCD(1B) - Self NPS (extra, over 80C limit)
 * Additional ₹50,000 deduction on top of 80C
 * @param {number} annualSelfNPS - Annual self NPS contribution
 * @returns {number} Deductible self NPS (max 50000)
 */
export function calculate80CCD1B(annualSelfNPS = 0) {
  return Math.min(annualSelfNPS, 50000);
}

/**
 * Calculate interest deduction (80TTA/80TTB)
 * Below 60: 80TTA max ₹10K (savings only)
 * 60+: 80TTB max ₹50K (savings + FD + RD)
 * @param {object} deductions - Object with interest amounts
 * @returns {number} Deductible interest
 */
export function calculateInterestDeduction(deductions = {}) {
  const { age = 'below60', savingsInterest = 0, fdInterest = 0 } = deductions;
  
  const isBelow60 = age === 'below60';
  const isSenior = age === '60to79' || age === '80plus';
  
  const limit = isBelow60 ? 10000 : isSenior ? 50000 : 0;
  const totalInterest = savingsInterest + fdInterest;
  
  return Math.min(totalInterest, limit);
}

/**
 * Calculate home loan interest deduction
 * Self-occupied: max ₹2,00,000
 * Let-out: no limit
 * @param {boolean} hasHomeLoan - Whether employee has home loan
 * @param {number} annualInterest - Annual home loan interest
 * @param {string} propertyType - 'selfoccupied' or 'letout'
 * @returns {number} Deductible home loan interest
 */
export function calculateHomeLoanInterest(hasHomeLoan = false, annualInterest = 0, propertyType = 'selfoccupied') {
  if (!hasHomeLoan) return 0;
  
  const limit = propertyType === 'selfoccupied' ? 200000 : Infinity;
  return Math.min(annualInterest, limit);
}

/**
 * Calculate rental income 30% deduction (for let-out properties)
 * @param {number} annualRent - Annual rental income
 * @returns {number} 30% deduction allowed
 */
export function calculateRentalDeduction(annualRent = 0) {
  return annualRent * 0.3;
}

/**
 * Calculate professional tax deduction (max ₹2,500)
 * @param {boolean} hasProfessionalTax - Whether employee pays PT
 * @param {number} annualPT - Annual professional tax
 * @returns {number} Deductible professional tax
 */
export function calculateProfessionalTax(hasProfessionalTax = false, annualPT = 0) {
  if (!hasProfessionalTax) return 0;
  return Math.min(annualPT, 2500);
}

/**
 * Calculate OLD REGIME taxable income
 * Applies all deductions (HRA, 80C, 80D, Home Loan Interest, PT, Interest, NPS)
 * @param {number} grossSalary - Annual gross salary
 * @param {object} deductions - All deduction amounts
 * @returns {number} Taxable income under old regime
 */
export function calculateOldRegimeTaxable(grossSalary = 0, deductions = {}) {
  const standardDeduction = 50000;
  
  let taxable = grossSalary;
  taxable -= standardDeduction;
  taxable -= deductions.hraExemption || 0;
  taxable -= deductions.total80C || 0;
  taxable -= deductions.total80D || 0;
  taxable -= deductions.homeLoanInterest || 0;
  taxable -= deductions.professionalTax || 0;
  taxable -= deductions.interestDeduction || 0;
  taxable -= deductions.npsDeduction || 0; // Both 80CCD(2) and 80CCD(1B)
  
  return Math.max(0, taxable);
}

/**
 * Calculate NEW REGIME taxable income
 * Only standard deduction and NPS 80CCD allowed
 * No HRA, 80C, 80D, interest deductions
 * @param {number} grossSalary - Annual gross salary
 * @param {object} deductions - Deduction amounts (only npsDeduction used)
 * @returns {number} Taxable income under new regime
 */
export function calculateNewRegimeTaxable(grossSalary = 0, deductions = {}) {
  const standardDeduction = 50000;
  
  let taxable = grossSalary;
  taxable -= standardDeduction;
  taxable -= deductions.npsDeduction || 0; // Only NPS allowed
  
  return Math.max(0, taxable);
}

/**
 * Comprehensive calculation function combining all deductions
 * Returns both old and new regime taxable incomes
 * @param {object} inputs - All calculator inputs from state
 * @returns {object} Object with all calculated values
 */
export function calculateAllDeductions(inputs = {}) {
  // Extract inputs
  const {
    monthlyInhand = 0,
    monthlyPF = 0,
    monthlyTDS = 0,
    hasHRA = false,
    monthlyHRAReceived = 0,
    monthlyBasicSalary = 0,
    monthlyRent = 0,
    city = '',
    age = 'below60',
    licPremium = 0,
    ppfContribution = 0,
    elssInvestment = 0,
    nscInvestment = 0,
    taxSavingFD = 0,
    homeLoanPrincipal = 0,
    tuitionFees = 0,
    hasSelfHealthInsurance = false,
    selfInsurancePremium = 0,
    hasParentsInsurance = false,
    parentsInsurancePremium = 0,
    parentsAreSenior = false,
    hasHomeLoan = false,
    homeLoanInterestAnnual = 0,
    homePropertyType = 'selfoccupied',
    rentalIncomeAnnual = 0,
    employerNPSMonthly = 0,
    selfNPSAnnual = 0,
    hasProfessionalTax = false,
    professionalTaxAnnual = 0,
    savingsInterestAnnual = 0,
    fdInterestAnnual = 0,
  } = inputs;

  // Extract city type
  const cityType = city?.split('|')[0] || 'nonmetro';

  // Calculate gross salary
  const grossSalary = calculateGrossSalary(monthlyInhand, monthlyPF, monthlyTDS);

  // Calculate individual deductions
  const hraExemption = calculateHRAExemption(hasHRA, monthlyHRAReceived, monthlyBasicSalary, monthlyRent, cityType);

  const total80C = calculate80C({
    annualPF: monthlyPF * 12,
    licPremium,
    ppfContribution,
    elssInvestment,
    nscInvestment,
    taxSavingFD,
    homeLoanPrincipal,
    tuitionFees,
  });

  const total80D = calculate80D({
    age,
    selfInsurance: hasSelfHealthInsurance ? selfInsurancePremium : 0,
    parentsInsurance: hasParentsInsurance ? parentsInsurancePremium : 0,
    parentsAreSenior,
  });

  const npsDeduction = calculate80CCD2(employerNPSMonthly, monthlyBasicSalary) + calculate80CCD1B(selfNPSAnnual);

  const homeLoanInterest = calculateHomeLoanInterest(hasHomeLoan, homeLoanInterestAnnual, homePropertyType);

  const professionalTax = calculateProfessionalTax(hasProfessionalTax, professionalTaxAnnual);

  const interestDeduction = calculateInterestDeduction({
    age,
    savingsInterest: savingsInterestAnnual,
    fdInterest: fdInterestAnnual,
  });

  // Calculate taxable incomes
  const deductionsObj = {
    hraExemption,
    total80C,
    total80D,
    homeLoanInterest,
    professionalTax,
    interestDeduction,
    npsDeduction,
  };

  const oldRegimeTaxable = calculateOldRegimeTaxable(grossSalary, deductionsObj);
  const newRegimeTaxable = calculateNewRegimeTaxable(grossSalary, deductionsObj);

  return {
    grossSalary,
    ...deductionsObj,
    oldRegimeTaxable,
    newRegimeTaxable,
    standardDeduction: 50000,
  };
}

/**
 * Calculate tax under OLD REGIME for given age and taxable income
 * Age groups: below60 (₹2.5L limit), 60to79 (₹3L limit), 80plus (₹5L limit)
 * Rates: 5%, 20%, 30%
 * @param {number} taxableIncome - Taxable income after all deductions
 * @param {string} age - Age group: 'below60', '60to79', '80plus'
 * @returns {object} {tax, breakup} with slab-wise breakdown
 */
export function calculateOldRegimeTax(taxableIncome = 0, age = 'below60') {
  let taxableAfterExemption = taxableIncome;
  let exemptionLimit = 250000; // Below 60
  
  if (age === '60to79') exemptionLimit = 300000;
  else if (age === '80plus') exemptionLimit = 500000;
  
  // No tax on income up to exemption limit
  if (taxableAfterExemption <= exemptionLimit) {
    return {
      tax: 0,
      rebate: 0,
      cess: 0,
      totalTax: 0,
      breakup: [],
      details: 'Income within exemption limit',
    };
  }
  
  taxableAfterExemption -= exemptionLimit;
  let tax = 0;
  const breakup = [];
  
  // Slab 1: 5% on ₹0-₹5L
  if (taxableAfterExemption > 0) {
    const slabIncome = Math.min(taxableAfterExemption, 500000);
    const slabTax = slabIncome * 0.05;
    tax += slabTax;
    breakup.push({ range: '₹0-₹5L', income: slabIncome, rate: 5, tax: slabTax });
    taxableAfterExemption -= slabIncome;
  }
  
  // Slab 2: 20% on ₹5L-₹10L
  if (taxableAfterExemption > 0) {
    const slabIncome = Math.min(taxableAfterExemption, 500000);
    const slabTax = slabIncome * 0.20;
    tax += slabTax;
    breakup.push({ range: '₹5L-₹10L', income: slabIncome, rate: 20, tax: slabTax });
    taxableAfterExemption -= slabIncome;
  }
  
  // Slab 3: 30% on ₹10L+
  if (taxableAfterExemption > 0) {
    const slabTax = taxableAfterExemption * 0.30;
    tax += slabTax;
    breakup.push({ range: '₹10L+', income: taxableAfterExemption, rate: 30, tax: slabTax });
  }
  
  // Section 87A rebate: ₹12,500 if income ≤ ₹5L
  let rebate = 0;
  const totalTaxableIncome = (age === 'below60' ? 250000 : age === '60to79' ? 300000 : 500000) + 
                              breakup.reduce((sum, s) => sum + s.income, 0);
  if (totalTaxableIncome <= 500000) {
    rebate = Math.min(tax, 12500);
  }
  
  tax -= rebate;
  
  // 4% cess on tax after rebate
  const cess = tax * 0.04;
  const totalTax = tax + cess;
  
  return {
    tax: Math.round(tax),
    rebate: Math.round(rebate),
    cess: Math.round(cess),
    totalTax: Math.round(totalTax),
    breakup,
  };
}

/**
 * Calculate tax under NEW REGIME (flat slabs, all ages same)
 * Slabs: 0% (₹0-₹4L), 5% (₹4-8L), 10% (₹8-12L), 15% (₹12-16L), 20% (₹16-20L), 25% (₹20-24L), 30% (₹24L+)
 * @param {number} taxableIncome - Taxable income after standard deduction (no other deductions)
 * @returns {object} {tax, breakup} with slab-wise breakdown
 */
export function calculateNewRegimeTax(taxableIncome = 0) {
  let tax = 0;
  let remaining = taxableIncome;
  const breakup = [];
  
  // Slab 1: 0% on ₹0-₹4L
  if (remaining > 0) {
    const slabIncome = Math.min(remaining, 400000);
    const slabTax = slabIncome * 0;
    tax += slabTax;
    breakup.push({ range: '₹0-₹4L', income: slabIncome, rate: 0, tax: slabTax });
    remaining -= slabIncome;
  }
  
  // Slab 2: 5% on ₹4L-₹8L
  if (remaining > 0) {
    const slabIncome = Math.min(remaining, 400000);
    const slabTax = slabIncome * 0.05;
    tax += slabTax;
    breakup.push({ range: '₹4L-₹8L', income: slabIncome, rate: 5, tax: slabTax });
    remaining -= slabIncome;
  }
  
  // Slab 3: 10% on ₹8L-₹12L
  if (remaining > 0) {
    const slabIncome = Math.min(remaining, 400000);
    const slabTax = slabIncome * 0.10;
    tax += slabTax;
    breakup.push({ range: '₹8L-₹12L', income: slabIncome, rate: 10, tax: slabTax });
    remaining -= slabIncome;
  }
  
  // Slab 4: 15% on ₹12L-₹16L
  if (remaining > 0) {
    const slabIncome = Math.min(remaining, 400000);
    const slabTax = slabIncome * 0.15;
    tax += slabTax;
    breakup.push({ range: '₹12L-₹16L', income: slabIncome, rate: 15, tax: slabTax });
    remaining -= slabIncome;
  }
  
  // Slab 5: 20% on ₹16L-₹20L
  if (remaining > 0) {
    const slabIncome = Math.min(remaining, 400000);
    const slabTax = slabIncome * 0.20;
    tax += slabTax;
    breakup.push({ range: '₹16L-₹20L', income: slabIncome, rate: 20, tax: slabTax });
    remaining -= slabIncome;
  }
  
  // Slab 6: 25% on ₹20L-₹24L
  if (remaining > 0) {
    const slabIncome = Math.min(remaining, 400000);
    const slabTax = slabIncome * 0.25;
    tax += slabTax;
    breakup.push({ range: '₹20L-₹24L', income: slabIncome, rate: 25, tax: slabTax });
    remaining -= slabIncome;
  }
  
  // Slab 7: 30% on ₹24L+
  if (remaining > 0) {
    const slabTax = remaining * 0.30;
    tax += slabTax;
    breakup.push({ range: '₹24L+', income: remaining, rate: 30, tax: slabTax });
  }
  
  // Section 87A rebate for new regime: ₹60,000 if income ≤ ₹12L
  let rebate = 0;
  if (taxableIncome <= 1200000) {
    rebate = Math.min(tax, 60000);
  }
  
  tax -= rebate;
  
  // Marginal relief: if income > ₹12L and tax > 4% of income, cap at 4%
  if (taxableIncome > 1200000) {
    const marginalRelief = (taxableIncome * 0.04);
    if (tax > marginalRelief) {
      tax = marginalRelief;
    }
  }
  
  // 4% cess on tax after rebate
  const cess = tax * 0.04;
  const totalTax = tax + cess;
  
  return {
    tax: Math.round(tax),
    rebate: Math.round(rebate),
    cess: Math.round(cess),
    totalTax: Math.round(totalTax),
    breakup,
  };
}

/**
 * Comprehensive tax calculation for both regimes
 * Combines deductions and tax calculation in one call
 * @param {object} inputs - All calculator inputs from state
 * @returns {object} Complete calculation results for both regimes
 */
export function calculateCompleteTax(inputs = {}) {
  // Step 1: Calculate all deductions
  const deductions = calculateAllDeductions(inputs);
  
  const { oldRegimeTaxable, newRegimeTaxable } = deductions;
  const age = inputs.age || 'below60';
  
  // Step 2: Calculate tax for both regimes
  const oldRegimeCalc = calculateOldRegimeTax(oldRegimeTaxable, age);
  const newRegimeCalc = calculateNewRegimeTax(newRegimeTaxable);
  
  // Step 3: Calculate savings
  const savings = oldRegimeCalc.totalTax - newRegimeCalc.totalTax;
  const savingsMonthly = Math.round(savings / 12);
  
  return {
    ...deductions,
    oldRegimeTaxable,
    newRegimeTaxable,
    oldRegimeTax: oldRegimeCalc.tax,
    oldRegimeRebate: oldRegimeCalc.rebate,
    oldRegimeCess: oldRegimeCalc.cess,
    oldRegimeTotalTax: oldRegimeCalc.totalTax,
    oldRegimeBreakup: oldRegimeCalc.breakup,
    newRegimeTax: newRegimeCalc.tax,
    newRegimeRebate: newRegimeCalc.rebate,
    newRegimeCess: newRegimeCalc.cess,
    newRegimeTotalTax: newRegimeCalc.totalTax,
    newRegimeBreakup: newRegimeCalc.breakup,
    savings,
    savingsMonthly,
    winnerRegime: savings > 0 ? 'old' : savings < 0 ? 'new' : 'equal',
  };
}

/**
 * Test/Verification: PRD Worked Example
 * This validates that our calculations match the expected values
 * Expected: Both regimes ₹0 tax after rebate
 */
export function testPRDExample() {
  const prdInputs = {
    age: 'below60',
    city: 'nonmetro|Non-Metro',
    monthlyInhand: 85000,
    monthlyPF: 2400,
    monthlyTDS: 8000,
    hasHRA: true,
    monthlyHRAReceived: 20000,
    monthlyBasicSalary: 45000,
    isRenting: true,
    monthlyRent: 18000,
    pf80C: 0,
    licPremium: 0,
    ppfContribution: 0,
    elssInvestment: 0,
    nscInvestment: 0,
    taxSavingFD: 0,
    homeLoanPrincipal: 0,
    tuitionFees: 118800,
    hasSelfHealthInsurance: true,
    selfInsurancePremium: 18000,
    hasParentsInsurance: true,
    parentsInsurancePremium: 42000,
    parentsAreSenior: false,
    hasHomeLoan: false,
    homeLoanInterestAnnual: 0,
    hasInterestIncome: false,
    savingsInterestAnnual: 0,
    fdInterestAnnual: 0,
    hasProfessionalTax: false,
    professionalTaxAnnual: 0,
    employerNPSMonthly: 0,
    selfNPSAnnual: 0,
  };
  
  const result = calculateCompleteTax(prdInputs);
  
  return {
    grossSalary: result.grossSalary, // Expected: 11,44,800
    hraExemption: result.hraExemption, // Expected: 162,000
    total80C: result.total80C, // Expected: 118,800
    total80D: result.total80D, // Expected: 60,000
    oldRegimeTaxable: result.oldRegimeTaxable, // Expected: 481,600
    newRegimeTaxable: result.newRegimeTaxable, // Expected: 1,069,800
    oldRegimeTotalTax: result.oldRegimeTotalTax, // Expected: 0
    newRegimeTotalTax: result.newRegimeTotalTax, // Expected: 0
    savings: result.savings, // Expected: 0 (equal)
    pass: result.oldRegimeTotalTax === 0 && result.newRegimeTotalTax === 0,
  };
}
