import { useMemo, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { calculateCompleteTax } from '../utils/taxCalculations';

export default function ScenarioComparison({ baseState }) {
  const [selectedScenarios, setSelectedScenarios] = useState(['base', '80c-max', 'nps-max']);

  // Calculate scenarios
  const scenarios = useMemo(() => {
    const base = calculateCompleteTax(baseState);

    // Scenario 1: Base (current)
    const scenario1 = {
      name: 'Current (Base)',
      tax: base.oldRegimeTotalTax,
      savings: 0,
      description: 'Your current tax situation',
      details: base,
    };

    // Scenario 2: Max 80C investment
    const with80CMax = {
      ...baseState,
      pf80C: 150000 - (baseState.licPremium || 0) - (baseState.ppfContribution || 0) - (baseState.elssInvestment || 0) - (baseState.nscInvestment || 0) - (baseState.taxSavingFD || 0) - (baseState.homeLoanPrincipal || 0) - (baseState.tuitionFees || 0),
    };
    const scenario2Calc = calculateCompleteTax(with80CMax);
    const scenario2 = {
      name: 'Max 80C',
      tax: scenario2Calc.oldRegimeTotalTax,
      savings: base.oldRegimeTotalTax - scenario2Calc.oldRegimeTotalTax,
      description: 'Maximize Section 80C (₹1.5L limit)',
      details: scenario2Calc,
    };

    // Scenario 3: Max NPS contribution
    const withNPSMax = {
      ...baseState,
      selfNPSAnnual: 50000, // 80CCD(1B) limit
      employerNPSMonthly: Math.min(
        (baseState.monthlyBasicSalary || 0) * 0.14 / 12,
        Math.max(0, 150000 - (baseState.pf80C || 0) - (baseState.licPremium || 0) - (baseState.ppfContribution || 0) - (baseState.elssInvestment || 0) - (baseState.nscInvestment || 0) - (baseState.taxSavingFD || 0) - (baseState.homeLoanPrincipal || 0) - (baseState.tuitionFees || 0) - 50000) / 12
      ),
    };
    const scenario3Calc = calculateCompleteTax(withNPSMax);
    const scenario3 = {
      name: 'Max NPS',
      tax: scenario3Calc.oldRegimeTotalTax,
      savings: base.oldRegimeTotalTax - scenario3Calc.oldRegimeTotalTax,
      description: 'Maximize NPS contribution (₹50K self + employer)',
      details: scenario3Calc,
    };

    // Scenario 4: Optimal combination (80C + NPS)
    const optimal = {
      ...baseState,
      pf80C: Math.max(0, 150000 - 50000 - (baseState.licPremium || 0) - (baseState.ppfContribution || 0) - (baseState.elssInvestment || 0) - (baseState.nscInvestment || 0) - (baseState.taxSavingFD || 0) - (baseState.homeLoanPrincipal || 0) - (baseState.tuitionFees || 0)),
      selfNPSAnnual: 50000,
      employerNPSMonthly: Math.min(
        (baseState.monthlyBasicSalary || 0) * 0.14 / 12,
        Math.max(0, 150000 - (baseState.pf80C || 0) - (baseState.licPremium || 0) - (baseState.ppfContribution || 0) - (baseState.elssInvestment || 0) - (baseState.nscInvestment || 0) - (baseState.taxSavingFD || 0) - (baseState.homeLoanPrincipal || 0) - (baseState.tuitionFees || 0) - 50000) / 12
      ),
    };
    const scenario4Calc = calculateCompleteTax(optimal);
    const scenario4 = {
      name: 'Optimal (80C + NPS)',
      tax: scenario4Calc.oldRegimeTotalTax,
      savings: base.oldRegimeTotalTax - scenario4Calc.oldRegimeTotalTax,
      description: 'Utilize both 80C and NPS limits fully',
      details: scenario4Calc,
    };

    return {
      base: scenario1,
      '80c-max': scenario2,
      'nps-max': scenario3,
      'optimal': scenario4,
    };
  }, [baseState]);

  const selectedData = selectedScenarios
    .map((key) => scenarios[key])
    .filter(Boolean);

  const chartData = selectedData.map((s) => ({
    name: s.name,
    'Tax Payable': s.tax,
    'Tax Savings': s.savings,
  }));

  const formatCurrency = (num) => {
    return `₹${Math.round(num).toLocaleString('en-IN')}`;
  };

  return (
    <div className="space-y-6">
      {/* Scenario Selector */}
      <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-slate-100 mb-4">What-If Scenarios</h2>
        <p className="text-slate-400 text-sm mb-4">
          Compare different investment strategies to see tax savings potential
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { key: 'base', label: 'Current (Base)', icon: '📊' },
            { key: '80c-max', label: 'Max 80C', icon: '💼' },
            { key: 'nps-max', label: 'Max NPS', icon: '🏦' },
            { key: 'optimal', label: 'Optimal Mix', icon: '⭐' },
          ].map((scenario) => (
            <button
              key={scenario.key}
              onClick={() =>
                setSelectedScenarios((prev) =>
                  prev.includes(scenario.key)
                    ? prev.filter((s) => s !== scenario.key)
                    : [...prev, scenario.key]
                )
              }
              className={`p-3 rounded-lg border transition-all ${
                selectedScenarios.includes(scenario.key)
                  ? 'bg-indigo-900 bg-opacity-50 border-indigo-600'
                  : 'bg-slate-800 border-slate-600 hover:border-slate-500'
              }`}
            >
              <div className="text-2xl mb-1">{scenario.icon}</div>
              <p className="text-xs font-medium text-slate-100">{scenario.label}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Chart */}
      {selectedData.length > 0 && (
        <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-slate-100 mb-4">Tax Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" style={{ fontSize: 12 }} />
              <YAxis stroke="#94a3b8" style={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value) => formatCurrency(value)}
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Legend />
              <Bar dataKey="Tax Payable" fill="#ef4444" />
              <Bar dataKey="Tax Savings" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Scenario Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {selectedData.map((scenario) => (
          <div key={scenario.name} className="bg-slate-900 border border-slate-700 rounded-lg p-4">
            <h4 className="font-semibold text-slate-100 mb-2">{scenario.name}</h4>
            <p className="text-xs text-slate-400 mb-3">{scenario.description}</p>
            
            <div className="space-y-2 mb-3 border-t border-slate-700 pt-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Old Regime Tax</span>
                <span className="text-slate-100 font-medium">{formatCurrency(scenario.tax)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">New Regime Tax</span>
                <span className="text-slate-100 font-medium">{formatCurrency(scenario.details.newRegimeTotalTax)}</span>
              </div>
              {scenario.savings > 0 && (
                <div className="flex justify-between text-sm bg-green-900 bg-opacity-30 rounded p-2">
                  <span className="text-green-300">Savings vs Current</span>
                  <span className="text-green-400 font-bold">{formatCurrency(scenario.savings)}</span>
                </div>
              )}
            </div>

            {/* Key deductions */}
            {scenario.details && (
              <div className="text-xs text-slate-500 space-y-1 border-t border-slate-700 pt-3">
                <p>80C: {formatCurrency(scenario.details.total80C)}</p>
                <p>NPS: {formatCurrency(scenario.details.npsDeduction)}</p>
                <p>80D: {formatCurrency(scenario.details.total80D)}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Investment Recommendations */}
      <div className="bg-slate-900 border border-indigo-700 border-opacity-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-indigo-300 mb-4">💡 Smart Recommendations</h3>
        <div className="space-y-3">
          {scenarios.optimal.savings > scenarios['80c-max'].savings && scenarios.optimal.savings > scenarios['nps-max'].savings ? (
            <div className="bg-indigo-900 bg-opacity-30 rounded p-3 text-sm">
              <p className="text-indigo-200 font-medium mb-1">✓ Optimal Strategy Identified</p>
              <p className="text-indigo-300">
                Combine 80C ({formatCurrency(Math.max(0, 150000 - 50000))}) + NPS ({formatCurrency(50000)}) to save {formatCurrency(scenarios.optimal.savings)} annually
              </p>
            </div>
          ) : null}
          
          {scenarios['80c-max'].savings > 0 && (
            <div className="bg-blue-900 bg-opacity-30 rounded p-3 text-sm">
              <p className="text-blue-200 font-medium mb-1">✓ Maximize 80C Investments</p>
              <p className="text-blue-300">
                You have untapped 80C deduction potential. Invest up to ₹1.5L in ELSS, PPF, or life insurance to save {formatCurrency(scenarios['80c-max'].savings)}
              </p>
            </div>
          )}

          {scenarios['nps-max'].savings > 0 && (
            <div className="bg-green-900 bg-opacity-30 rounded p-3 text-sm">
              <p className="text-green-200 font-medium mb-1">✓ Increase NPS Contribution</p>
              <p className="text-green-300">
                Consider increasing NPS contribution to ₹50,000/year (80CCD-1B) to save an additional {formatCurrency(scenarios['nps-max'].savings)}
              </p>
            </div>
          )}

          {scenarios.optimal.savings === 0 && (
            <div className="bg-amber-900 bg-opacity-30 rounded p-3 text-sm">
              <p className="text-amber-200 font-medium mb-1">ℹ Information</p>
              <p className="text-amber-300">
                Your current tax situation is well optimized. Focus on building long-term investments rather than tax optimization.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
