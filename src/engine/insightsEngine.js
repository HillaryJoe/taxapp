/**
 * FocusTax — India Tax Regime Calculator FY 2025-26
 * Standalone Insights Engine
 */

export function fmt(val) {
  if (val === undefined || val === null || isNaN(val)) return "0";
  return Math.round(val).toLocaleString("en-IN");
}

export function getMarginalRate(taxableIncome, age = "below60", regime = "old") {
  if (regime === "new") {
    if (taxableIncome <= 400000) return 0;
    if (taxableIncome <= 800000) return 0.05;
    if (taxableIncome <= 1200000) return 0.10;
    if (taxableIncome <= 1600000) return 0.15;
    if (taxableIncome <= 2000000) return 0.20;
    if (taxableIncome <= 2400000) return 0.25;
    return 0.30;
  } else {
    // old regime
    if (age === "60to79") {
      if (taxableIncome <= 300000) return 0;
      if (taxableIncome <= 500000) return 0.05;
      if (taxableIncome <= 1000000) return 0.20;
      return 0.30;
    } else if (age === "80plus") {
      if (taxableIncome <= 500000) return 0;
      if (taxableIncome <= 1000000) return 0.20;
      return 0.30;
    } else { // below60
      if (taxableIncome <= 250000) return 0;
      if (taxableIncome <= 500000) return 0.05;
      if (taxableIncome <= 1000000) return 0.20;
      return 0.30;
    }
  }
}

export function generateInsights(inputs, oldResult, newResult) {
  const insights = [];
  const age = inputs.age || "below60";

  // Insight 1: HRA impact
  const hraExemption = oldResult.deductions.hraExemption || 0;
  if (hraExemption > 0) {
    const rentPaidAnnual = inputs.rentPaidAnnual || Number(inputs.monthlyRent || 0) * 12;
    const taxSaved = Math.round(hraExemption * getMarginalRate(oldResult.taxableIncome, age, "old") * 1.04); // including 4% cess
    insights.push({
      type: "HRA",
      icon: "🏠",
      title: "Your HRA Exemption",
      body: `You pay ₹${fmt(rentPaidAnnual)} in rent per year. Under the old regime, ₹${fmt(hraExemption)} of this is tax-exempt. The new regime doesn't give any HRA benefit.`,
      impact: taxSaved,
      regime: "old"
    });
  }

  // Insight 2: 80C impact
  const total80C = oldResult.deductions.total80C || 0;
  if (total80C > 0) {
    const taxSaved = Math.round(total80C * getMarginalRate(oldResult.taxableIncome, age, "old") * 1.04);
    insights.push({
      type: "80C",
      icon: "💰",
      title: `₹${fmt(total80C)} in 80C Investments`,
      body: `Your investments in PF, LIC, ELSS etc. reduce your old regime taxable income by ₹${fmt(total80C)}. In the new regime, none of these count as deductions.`,
      impact: taxSaved,
      regime: "old"
    });
  }

  // Insight 3: 87A rebate new regime
  if (newResult.rebate87A > 0) {
    const totalRebateSaving = Math.round(newResult.rebate87A * 1.04);
    insights.push({
      type: "REBATE",
      icon: "🎁",
      title: "Section 87A Rebate (New Regime)",
      body: `Your taxable income of ₹${fmt(newResult.taxableIncome)} qualifies for the Section 87A rebate under the new regime — meaning you pay zero tax before cess. This is a major advantage of the new regime this year (offering zero tax up to ₹12 lakh taxable income).`,
      impact: totalRebateSaving,
      regime: "new"
    });
  }

  // Insight 4: Home loan interest
  const homeLoanInterest = Number(inputs.homeLoanInterest ?? inputs.homeLoanInterestAnnual ?? 0);
  const homePropertyType = inputs.homePropertyType || "none";
  if (homeLoanInterest > 0 && homePropertyType === "self_occupied") {
    const deductionAmount = Math.min(homeLoanInterest, 200000);
    const taxSaved = Math.round(deductionAmount * getMarginalRate(oldResult.taxableIncome, age, "old") * 1.04);
    insights.push({
      type: "HOME_LOAN",
      icon: "🏡",
      title: "Home Loan Interest Deduction",
      body: `You paid ₹${fmt(homeLoanInterest)} in home loan interest. The old regime allows up to ₹2,00,000 deduction on self-occupied property interest. The new regime offers nothing for self-occupied properties.`,
      impact: taxSaved,
      regime: "old"
    });
  }

  // Insight 5: NPS 80CCD(1B)
  const deduction80CCD1B = oldResult.deductions.deduction80CCD1B || 0;
  if (deduction80CCD1B > 0) {
    const taxSaved = Math.round(deduction80CCD1B * getMarginalRate(oldResult.taxableIncome, age, "old") * 1.04);
    insights.push({
      type: "NPS",
      icon: "🧾",
      title: "NPS Extra Deduction (80CCD 1B)",
      body: `Your voluntary NPS contribution of ₹${fmt(deduction80CCD1B)} gets you an extra deduction (on top of 80C) under the old regime. This deduction doesn't exist in the new regime.`,
      impact: taxSaved,
      regime: "old"
    });
  }

  // Insight 6: Standard Deduction Difference
  const oldStd = oldResult.deductions.standardDeduction || 50000;
  const newStd = newResult.standardDeduction || 75000;
  const stdDiff = newStd - oldStd;
  if (stdDiff > 0) {
    const taxSaved = Math.round(stdDiff * getMarginalRate(newResult.taxableIncome, age, "new") * 1.04);
    if (taxSaved > 0) {
      insights.push({
        type: "STANDARD_DEDUCTION",
        icon: "📄",
        title: "Standard Deduction Advantage",
        body: `Everyone who earns a salary gets a flat standard deduction. In the new regime, it's ₹75,000 — which is ₹25,000 more than the old regime's ₹50,000.`,
        impact: taxSaved,
        regime: "new"
      });
    }
  }

  // Sort by impact (highest first)
  return insights.sort((a, b) => b.impact - a.impact);
}
