/**
 * FocusTax — India Tax Regime Calculator FY 2025-26
 * Standalone Tax Calculation Engine
 */

export function calculateGrossSalary(inputs) {
  const monthlyInhand = Number(inputs.monthlyInhand || 0);
  const monthlyPF = Number(inputs.monthlyPF || 0);
  const monthlyTDS = Number(inputs.monthlyTDS || 0);
  
  const grossMonthly = monthlyInhand + monthlyPF + monthlyTDS;
  const annualGross = grossMonthly * 12;
  
  return {
    grossMonthly,
    annualGross
  };
}

export function applyOldRegimeSlabs(taxableIncome, age = "below60") {
  let tax = 0;
  
  if (age === "below60") {
    // Basic Exemption: ₹2,50,000
    if (taxableIncome <= 250000) return 0;
    if (taxableIncome > 250000)  tax += Math.min(taxableIncome - 250000, 250000) * 0.05; // 2.5L to 5L = 5%
    if (taxableIncome > 500000)  tax += Math.min(taxableIncome - 500000, 500000) * 0.20; // 5L to 10L = 20%
    if (taxableIncome > 1000000) tax += (taxableIncome - 1000000) * 0.30;               // 10L+ = 30%
  }
  else if (age === "60to79") {
    // Senior Citizen: Basic Exemption ₹3,00,000
    if (taxableIncome <= 300000) return 0;
    if (taxableIncome > 300000)  tax += Math.min(taxableIncome - 300000, 200000) * 0.05; // 3L to 5L = 5%
    if (taxableIncome > 500000)  tax += Math.min(taxableIncome - 500000, 500000) * 0.20; // 5L to 10L = 20%
    if (taxableIncome > 1000000) tax += (taxableIncome - 1000000) * 0.30;               // 10L+ = 30%
  }
  else if (age === "80plus") {
    // Super Senior Citizen: Basic Exemption ₹5,00,000
    if (taxableIncome <= 500000) return 0;
    if (taxableIncome > 500000)  tax += Math.min(taxableIncome - 500000, 500000) * 0.20; // 5L to 10L = 20%
    if (taxableIncome > 1000000) tax += (taxableIncome - 1000000) * 0.30;               // 10L+ = 30%
  }
  
  return Math.round(tax);
}

export function applyNewRegimeSlabs(taxableIncome) {
  // Budget 2025 New Regime Slabs
  let tax = 0;
  if (taxableIncome <= 400000) return 0;                                                 // 0-4L = 0%
  if (taxableIncome > 400000)  tax += Math.min(taxableIncome - 400000, 400000) * 0.05;   // 4L-8L = 5%
  if (taxableIncome > 800000)  tax += Math.min(taxableIncome - 800000, 400000) * 0.10;   // 8L-12L = 10%
  if (taxableIncome > 1200000) tax += Math.min(taxableIncome - 1200000, 400000) * 0.15;  // 12L-16L = 15%
  if (taxableIncome > 1600000) tax += Math.min(taxableIncome - 1600000, 400000) * 0.20;  // 16L-20L = 20%
  if (taxableIncome > 2000000) tax += Math.min(taxableIncome - 2000000, 400000) * 0.25;  // 20L-24L = 25%
  if (taxableIncome > 2400000) tax += (taxableIncome - 2400000) * 0.30;                  // 24L+ = 30%
  return Math.round(tax);
}

export function calculateHRAExemption(hraReceived, basicSalaryAnnual, rentPaidAnnual, city) {
  // city: "metro" (Delhi/Mumbai/Kolkata/Chennai) or "nonmetro"
  if (rentPaidAnnual <= 0) return 0;
  
  const metroFactor = city === "metro" ? 0.50 : 0.40;
  
  const option1 = hraReceived;                                    // Actual HRA received
  const option2 = Math.max(0, rentPaidAnnual - 0.10 * basicSalaryAnnual); // Rent - 10% of basic
  const option3 = metroFactor * basicSalaryAnnual;                // 50% or 40% of basic
  
  return Math.floor(Math.min(option1, option2, option3));
}

export function getOldRegimeSlabBreakdown(taxableIncome, age = "below60") {
  const breakdown = [];
  
  if (age === "below60") {
    breakdown.push({ slab: "₹0 – ₹2,50,000", rate: 0, tax: 0 });
    breakdown.push({
      slab: "₹2,50,001 – ₹5,00,000",
      rate: 0.05,
      tax: Math.round(Math.max(0, Math.min(taxableIncome - 250000, 250000)) * 0.05)
    });
    breakdown.push({
      slab: "₹5,00,001 – ₹10,00,000",
      rate: 0.20,
      tax: Math.round(Math.max(0, Math.min(taxableIncome - 500000, 500000)) * 0.20)
    });
    breakdown.push({
      slab: "Above ₹10,00,000",
      rate: 0.30,
      tax: Math.round(Math.max(0, taxableIncome - 1000000) * 0.30)
    });
  } else if (age === "60to79") {
    breakdown.push({ slab: "₹0 – ₹3,00,000", rate: 0, tax: 0 });
    breakdown.push({
      slab: "₹3,00,001 – ₹5,00,000",
      rate: 0.05,
      tax: Math.round(Math.max(0, Math.min(taxableIncome - 300000, 200000)) * 0.05)
    });
    breakdown.push({
      slab: "₹5,00,001 – ₹10,00,000",
      rate: 0.20,
      tax: Math.round(Math.max(0, Math.min(taxableIncome - 500000, 500000)) * 0.20)
    });
    breakdown.push({
      slab: "Above ₹10,00,000",
      rate: 0.30,
      tax: Math.round(Math.max(0, taxableIncome - 1000000) * 0.30)
    });
  } else if (age === "80plus") {
    breakdown.push({ slab: "₹0 – ₹5,00,000", rate: 0, tax: 0 });
    breakdown.push({
      slab: "₹5,00,001 – ₹10,00,000",
      rate: 0.20,
      tax: Math.round(Math.max(0, Math.min(taxableIncome - 500000, 500000)) * 0.20)
    });
    breakdown.push({
      slab: "Above ₹10,00,000",
      rate: 0.30,
      tax: Math.round(Math.max(0, taxableIncome - 1000000) * 0.30)
    });
  }
  
  return breakdown;
}

export function getNewRegimeSlabBreakdown(taxableIncome) {
  return [
    { slab: "₹0 – ₹4,00,000", rate: 0, tax: 0 },
    {
      slab: "₹4,00,001 – ₹8,00,000",
      rate: 0.05,
      tax: Math.round(Math.max(0, Math.min(taxableIncome - 400000, 400000)) * 0.05)
    },
    {
      slab: "₹8,00,001 – ₹12,00,000",
      rate: 0.10,
      tax: Math.round(Math.max(0, Math.min(taxableIncome - 800000, 400000)) * 0.10)
    },
    {
      slab: "₹12,00,001 – ₹16,00,000",
      rate: 0.15,
      tax: Math.round(Math.max(0, Math.min(taxableIncome - 1200000, 400000)) * 0.15)
    },
    {
      slab: "₹16,00,001 – ₹20,00,000",
      rate: 0.20,
      tax: Math.round(Math.max(0, Math.min(taxableIncome - 1600000, 400000)) * 0.20)
    },
    {
      slab: "₹20,00,001 – ₹24,00,000",
      rate: 0.25,
      tax: Math.round(Math.max(0, Math.min(taxableIncome - 2000000, 400000)) * 0.25)
    },
    {
      slab: "Above ₹24,00,000",
      rate: 0.30,
      tax: Math.round(Math.max(0, taxableIncome - 2400000) * 0.30)
    }
  ];
}

export function calculateOldRegime(inputs) {
  // Support both context state format and direct engine format
  const age = inputs.age || "below60";
  const city = inputs.city || "nonmetro";
  
  const monthlyInhand = Number(inputs.monthlyInhand || 0);
  const monthlyPF = Number(inputs.monthlyPF || 0);
  const monthlyTDS = Number(inputs.monthlyTDS || 0);
  const annualGross = inputs.annualGross || (monthlyInhand + monthlyPF + monthlyTDS) * 12;
  
  const hasHRA = inputs.hasHRA ?? (inputs.monthlyHRAReceived > 0);
  const hraReceived = inputs.hraReceived || Number(inputs.monthlyHRAReceived || 0) * 12;
  const basicSalaryAnnual = inputs.basicSalaryAnnual || Number(inputs.monthlyBasicSalary || 0) * 12;
  const rentPaidAnnual = inputs.rentPaidAnnual || Number(inputs.monthlyRent || 0) * 12;
  
  const pf80C = inputs.pf80C || (monthlyPF * 12);
  const otherInvestments80C = inputs.otherInvestments80C || (
    Number(inputs.licPremium || 0) +
    Number(inputs.ppfContribution || 0) +
    Number(inputs.elssInvestment || 0) +
    Number(inputs.nscInvestment || 0) +
    Number(inputs.taxSavingFD || 0) +
    Number(inputs.tuitionFees || 0)
  );
  const homeLoanPrincipal = Number(inputs.homeLoanPrincipal || 0);
  
  const section80D_self = Number(inputs.section80D_self ?? inputs.selfInsurancePremium ?? 0);
  const section80D_parents = Number(inputs.section80D_parents ?? inputs.parentsInsurancePremium ?? 0);
  const parentsAreSenior = !!(inputs.parentsAreSenior);
  
  const homeLoanInterest = Number(inputs.homeLoanInterest ?? inputs.homeLoanInterestAnnual ?? 0);
  const homePropertyType = inputs.homePropertyType || "none";
  const rentalIncome = Number(inputs.rentalIncome ?? inputs.rentalIncomeAnnual ?? 0);
  
  const nps80CCD1B = Number(inputs.nps80CCD1B ?? inputs.selfNPSAnnual ?? 0);
  const npsEmployer80CCD2 = Number(inputs.npsEmployer80CCD2 || Number(inputs.employerNPSMonthly || 0) * 12);
  
  const savingsInterest = Number(inputs.savingsInterest ?? inputs.savingsInterestAnnual ?? 0);
  const fdInterest = Number(inputs.fdInterest ?? inputs.fdInterestAnnual ?? 0);
  const annualProfessionalTax = Number(inputs.annualProfessionalTax ?? inputs.professionalTaxAnnual ?? 0);

  // STEP 1: Salary Income
  let salaryIncome = annualGross;

  // STEP 2: Deduct Standard Deduction (Old Regime: ₹50,000)
  const standardDeduction = 50000;
  salaryIncome -= standardDeduction;

  // STEP 3: HRA Exemption (Section 10(13A))
  let hraExemption = 0;
  if (hasHRA && rentPaidAnnual > 0) {
    hraExemption = calculateHRAExemption(hraReceived, basicSalaryAnnual, rentPaidAnnual, city);
  }
  
  // Section 80GG (no HRA from employer but pays rent):
  let deduction80GG = 0;
  if (!hasHRA && rentPaidAnnual > 0) {
    const ggg_a = 60000;
    const ggg_b = Math.max(0, rentPaidAnnual - (0.10 * annualGross));
    const approxGTI = annualGross - standardDeduction;
    const ggg_c = 0.25 * approxGTI;
    deduction80GG = Math.max(0, Math.min(ggg_a, ggg_b, ggg_c));
  }

  // STEP 4: Deduct HRA Exemption from salary
  salaryIncome -= hraExemption;

  // STEP 5: Deduct Professional Tax (from salary)
  salaryIncome -= Math.min(annualProfessionalTax, 2500);

  // STEP 6: House Property Income
  let housePropertyIncome = 0;
  if (homePropertyType === "self_occupied") {
    // Interest deduction capped at ₹2,00,000 (creates a loss which offsets salary)
    const interestDeduction = Math.min(homeLoanInterest, 200000);
    housePropertyIncome = -interestDeduction; // negative = loss
  } else if (homePropertyType === "let_out") {
    // Net Annual Value = Rental Income
    const nav = rentalIncome;
    const standardDeductionHP = nav * 0.30; // 30% standard deduction on rental
    const netRentalIncome = nav - standardDeductionHP - homeLoanInterest;
    housePropertyIncome = netRentalIncome;
    // If negative, can set off against salary up to ₹2,00,000
    if (housePropertyIncome < 0) {
      housePropertyIncome = Math.max(housePropertyIncome, -200000);
    }
  }

  // STEP 7: Other Income (Interest)
  const totalInterestIncome = savingsInterest + fdInterest;

  // STEP 8: Gross Total Income (GTI)
  let gti = salaryIncome + housePropertyIncome + totalInterestIncome;

  // STEP 9: Chapter VI-A Deductions
  // 80C (max ₹1,50,000)
  const total80C = Math.min(pf80C + otherInvestments80C + homeLoanPrincipal, 150000);

  // 80D: Health Insurance
  const selfLimit = age === "below60" ? 25000 : 50000; // Senior citizen higher limit
  const parentsLimit = parentsAreSenior ? 50000 : 25000;
  const deduction80D = Math.min(section80D_self, selfLimit) + Math.min(section80D_parents, parentsLimit);

  // 80CCD(1B): Voluntary NPS (max ₹50,000, only old regime, in addition to 80C)
  const deduction80CCD1B = Math.min(nps80CCD1B, 50000);

  // 80CCD(2): Employer NPS (max 14% of basic, available in BOTH regimes)
  const deduction80CCD2 = Math.min(npsEmployer80CCD2, basicSalaryAnnual * 0.14);

  // 80TTA / 80TTB: Interest Income Deduction
  let interestDeduction = 0;
  if (age === "below60") {
    // 80TTA: only savings account interest, max ₹10,000
    interestDeduction = Math.min(savingsInterest, 10000);
  } else {
    // 80TTB (senior/super-senior): savings + FD + RD, max ₹1,00,000
    interestDeduction = Math.min(totalInterestIncome, 100000);
  }

  // Total Chapter VI-A Deductions
  const totalDeductions = total80C + deduction80D + deduction80CCD1B + 
                          deduction80CCD2 + interestDeduction + deduction80GG;

  // STEP 10: Net Taxable Income
  let taxableIncome = Math.max(0, gti - totalDeductions);

  // STEP 11: Apply Tax Slabs
  const taxBeforeRebate = applyOldRegimeSlabs(taxableIncome, age);

  // STEP 12: Section 87A Rebate (Old Regime: max ₹12,500 if taxable income ≤ ₹5,00,000)
  let rebate87A = 0;
  if (taxableIncome <= 500000) {
    rebate87A = Math.min(taxBeforeRebate, 12500);
  }

  // STEP 13: Cess (4% on tax after rebate)
  const taxAfterRebate = taxBeforeRebate - rebate87A;
  const cess = taxAfterRebate * 0.04;
  const totalTax = Math.round(taxAfterRebate + cess);

  return {
    totalTax,
    taxableIncome,
    gti,
    deductions: { 
      total80C, 
      deduction80D, 
      deduction80CCD1B, 
      deduction80CCD2,
      hraExemption, 
      standardDeduction, 
      interestDeduction, 
      professionalTax: Math.min(annualProfessionalTax, 2500), 
      deduction80GG 
    },
    taxBeforeRebate,
    rebate87A,
    cess,
    slabBreakdown: getOldRegimeSlabBreakdown(taxableIncome, age)
  };
}

export function calculateNewRegime(inputs) {
  const monthlyInhand = Number(inputs.monthlyInhand || 0);
  const monthlyPF = Number(inputs.monthlyPF || 0);
  const monthlyTDS = Number(inputs.monthlyTDS || 0);
  const annualGross = inputs.annualGross || (monthlyInhand + monthlyPF + monthlyTDS) * 12;
  
  const basicSalaryAnnual = inputs.basicSalaryAnnual || Number(inputs.monthlyBasicSalary || 0) * 12;
  const npsEmployer80CCD2 = Number(inputs.npsEmployer80CCD2 || Number(inputs.employerNPSMonthly || 0) * 12);
  
  const homeLoanInterest = Number(inputs.homeLoanInterest ?? inputs.homeLoanInterestAnnual ?? 0);
  const homePropertyType = inputs.homePropertyType || "none";
  const rentalIncome = Number(inputs.rentalIncome ?? inputs.rentalIncomeAnnual ?? 0);

  // STEP 1: Start with Gross Salary
  let salaryIncome = annualGross;

  // STEP 2: Standard Deduction (New Regime: ₹75,000)
  const standardDeduction = 75000;
  salaryIncome -= standardDeduction;

  // STEP 3: Employer NPS Contribution 80CCD(2) — allowed in new regime
  const deduction80CCD2 = Math.min(npsEmployer80CCD2, basicSalaryAnnual * 0.14);
  salaryIncome -= deduction80CCD2;

  // STEP 4: House Property (only let-out interest allowed in new regime)
  let housePropertyIncome = 0;
  if (homePropertyType === "let_out") {
    const nav = rentalIncome;
    const standardDeductionHP = nav * 0.30;
    const netRentalIncome = nav - standardDeductionHP - homeLoanInterest;
    housePropertyIncome = netRentalIncome;
    // NOTE: Loss from let-out property CANNOT be set off against salary in new regime
    if (housePropertyIncome < 0) housePropertyIncome = 0;
  }

  // STEP 5: Other income
  const totalInterestIncome = Number(inputs.savingsInterest ?? inputs.savingsInterestAnnual ?? 0) + 
                              Number(inputs.fdInterest ?? inputs.fdInterestAnnual ?? 0);

  // STEP 6: Net Taxable Income
  let taxableIncome = Math.max(0, salaryIncome + housePropertyIncome + totalInterestIncome);

  // STEP 7: Apply New Regime Slabs
  const taxBeforeRebate = applyNewRegimeSlabs(taxableIncome);

  // STEP 8: Section 87A Rebate (New Regime: ₹60,000 if taxable income ≤ ₹12,00,000)
  let rebate87A = 0;
  if (taxableIncome <= 1200000) {
    rebate87A = Math.min(taxBeforeRebate, 60000);
  }

  // STEP 9: Marginal Relief (for income just above ₹12,00,000)
  const taxAfterRebateBeforeMarginalRelief = taxBeforeRebate - rebate87A;
  let marginalRelief = 0;
  if (taxableIncome > 1200000 && taxableIncome < 1275000) {
    const excessIncome = taxableIncome - 1200000;
    if (taxAfterRebateBeforeMarginalRelief > excessIncome) {
      marginalRelief = taxAfterRebateBeforeMarginalRelief - excessIncome;
    }
  }

  // STEP 10: Cess
  const taxAfterRebate = Math.max(0, taxBeforeRebate - rebate87A - marginalRelief);
  const cess = taxAfterRebate * 0.04;
  const totalTax = Math.round(taxAfterRebate + cess);

  return {
    totalTax,
    taxableIncome,
    standardDeduction,
    deduction80CCD2,
    taxBeforeRebate,
    rebate87A,
    marginalRelief,
    cess,
    slabBreakdown: getNewRegimeSlabBreakdown(taxableIncome)
  };
}
