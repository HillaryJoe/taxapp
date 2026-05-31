/**
 * FocusTax — India Tax Regime Calculator FY 2025-26
 * Actionable Tax-Saving Suggestions Engine
 */

import { getMarginalRate, fmt } from "./insightsEngine.js";

export function generateSuggestions(inputs, oldResult, newResult) {
  const suggestions = [];
  const age = inputs.age || "below60";
  const oldRecommended = oldResult.totalTax <= newResult.totalTax;
  
  // Retrieve values from inputs or result
  const total80C = oldResult.deductions.total80C || 0;
  const deduction80CCD1B = oldResult.deductions.deduction80CCD1B || 0;
  const deduction80D = oldResult.deductions.deduction80D || 0;
  const hasHRA = inputs.hasHRA ?? (inputs.monthlyHRAReceived > 0);
  const homeLoanInterest = Number(inputs.homeLoanInterest ?? inputs.homeLoanInterestAnnual ?? 0);
  const interestIncome = Number(inputs.savingsInterest ?? inputs.savingsInterestAnnual ?? 0) + 
                         Number(inputs.fdInterest ?? inputs.fdInterestAnnual ?? 0);

  // S1: 80C not maxed (old regime recommended)
  if (total80C < 150000 && oldRecommended) {
    const gap = 150000 - total80C;
    const rate = getMarginalRate(oldResult.taxableIncome, age, "old");
    const saving = Math.round(gap * rate * 1.04);
    if (saving > 0) {
      const monthlyPPF = Math.round(gap / 12);
      suggestions.push({
        id: "S1",
        icon: "💰",
        title: "Max out your Section 80C limit",
        body: `You have used ₹${fmt(total80C)} of your ₹1,50,000 Section 80C limit. Investing another ₹${fmt(gap)} in PPF, ELSS (tax-saving mutual funds), or NPS could save you an extra ₹${fmt(saving)} in tax this year. A monthly deposit of roughly ₹${fmt(monthlyPPF)} would close this gap.`,
        potentialSaving: saving
      });
    }
  }

  // S2: NPS 80CCD(1B) not used (old regime recommended)
  if (deduction80CCD1B === 0 && oldRecommended && oldResult.taxableIncome > 500000) {
    const rate = getMarginalRate(oldResult.taxableIncome, age, "old");
    const saving = Math.round(50000 * rate * 1.04);
    if (saving > 0) {
      suggestions.push({
        id: "S2",
        icon: "🧾",
        title: "Invest in Voluntary NPS (Section 80CCD 1B)",
        body: `You haven't declared any voluntary NPS contributions. Under the old regime, you get an EXTRA tax deduction of up to ₹50,000 for NPS investments, which is over and above the ₹1.5L limit of 80C. Doing this would save you ₹${fmt(saving)} in tax. That's about ₹4,167/month.`,
        potentialSaving: saving
      });
    }
  }

  // S3: No health insurance (old regime recommended)
  if (deduction80D === 0 && oldRecommended) {
    const rate = getMarginalRate(oldResult.taxableIncome, age, "old");
    // Assume a premium of ₹15,000 as a standard baseline suggestion
    const typicalPremium = 15000;
    const saving = Math.round(typicalPremium * rate * 1.04);
    if (saving > 0) {
      suggestions.push({
        id: "S3",
        icon: "🏥",
        title: "Get Health Insurance for tax benefits (Section 80D)",
        body: `You currently claim ₹0 for health insurance. A standard health policy (approx. ₹15,000 annual premium) would be fully deductible under Section 80D under the old regime, saving you up to ₹${fmt(saving)} in tax while providing essential health coverage for your family.`,
        potentialSaving: saving
      });
    }
  }

  // S4: Close to 12L threshold (new regime)
  // Taxable income is just above 12 lakh (where Section 87A rebate is lost)
  if (newResult.taxableIncome > 1200000 && newResult.taxableIncome <= 1275000) {
    const excess = newResult.taxableIncome - 1200000;
    // Suggest restructuring via Employer NPS to bring it under 12L
    const basicSalaryAnnual = inputs.basicSalaryAnnual || Number(inputs.monthlyBasicSalary || 0) * 12;
    const currentEmployerNps = Number(inputs.npsEmployer80CCD2 || Number(inputs.employerNPSMonthly || 0) * 12);
    const npsCap = basicSalaryAnnual * 0.14;
    const remainingNpsRoom = npsCap - currentEmployerNps;
    
    if (remainingNpsRoom > 0) {
      const neededNpsIncrease = Math.min(excess, remainingNpsRoom);
      const rate = getMarginalRate(newResult.taxableIncome, age, "new");
      const currentTax = newResult.totalTax;
      
      // If they bring income below 12L, tax drops to 0!
      // Therefore, potential savings is the ENTIRE tax!
      suggestions.push({
        id: "S4",
        icon: "⚡",
        title: "Restructure salary to get zero tax (Budget 2025)",
        body: `Your taxable income of ₹${fmt(newResult.taxableIncome)} is just slightly above the ₹12,00,000 threshold for the New Regime's Section 87A rebate. If you ask your employer to contribute ₹${fmt(neededNpsIncrease)} more to NPS (Section 80CCD(2)) on your behalf, you would drop your taxable income below ₹12 lakh and pay ₹0 tax!`,
        potentialSaving: currentTax
      });
    }
  }

  // S5: No rent deduction (old regime recommended)
  if (!hasHRA && oldRecommended && oldResult.taxableIncome > 500000) {
    suggestions.push({
      id: "S5",
      icon: "🔑",
      title: "Claim rent under Section 80GG next year",
      body: `Since your employer does not provide HRA, but if you live in a rented house (or pay rent to parents), you are eligible to claim a deduction under Section 80GG of up to ₹60,000/year. Make sure to claim this in your tax return next year to lower your old regime tax.`,
      potentialSaving: 0 // Information only, or estimate based on 80GG formula
    });
  }

  // S6: High home loan interest close to ₹2L cap (old regime)
  if (homeLoanInterest > 200000 && oldRecommended) {
    const excessInterest = homeLoanInterest - 200000;
    suggestions.push({
      id: "S6",
      icon: "🏡",
      title: "Split Home Loan interest with a co-borrower",
      body: `Your home loan interest of ₹${fmt(homeLoanInterest)} exceeds the ₹2,00,000 deduction cap for self-occupied properties in the old regime. The excess ₹${fmt(excessInterest)} gets zero tax benefit. If you co-own and co-borrow with a spouse, you both can claim up to ₹2,00,000 each separately, doubling the benefit.`,
      potentialSaving: 0 // Strategic planning suggestion
    });
  }

  // S7: Senior citizen with no 80TTB claimed (old regime)
  const isSenior = age === "60to79" || age === "80plus";
  if (isSenior && interestIncome === 0 && oldRecommended) {
    suggestions.push({
      id: "S7",
      icon: "👴",
      title: "Declare interest to claim Section 80TTB",
      body: `As a senior citizen, you have an enhanced deduction of up to ₹1,00,000 under Section 80TTB for interest earned on bank accounts, fixed deposits (FD), and post office deposits. Make sure to declare any interest income you have — the first ₹1,00,000 is completely tax-free under the old regime!`,
      potentialSaving: 0
    });
  }

  // Filter out suggestions that have 0 saving if they are purely saving-dependent,
  // but keep strategic ones like S5, S6, S7 as informational tips.
  return suggestions;
}
