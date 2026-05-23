import { useContext, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Share2, CheckCircle } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CalculatorContext } from '../context/CalculatorContext';
import { calculateCompleteTax } from '../utils/taxCalculations';
import ScenarioComparison from '../components/ScenarioComparison';

export default function ResultsPage() {
  const navigate = useNavigate();
  const { state } = useContext(CalculatorContext);

  // Calculate everything
  const calculations = useMemo(() => {
    return calculateCompleteTax(state);
  }, [state]);

  // Check if we have complete data
  const hasCompleteData = state.age && state.city && state.monthlyInhand;

  if (!hasCompleteData) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -24 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-900"
      >
        <div className="max-w-4xl mx-auto px-4 py-12">
          <button
            onClick={() => navigate('/calculator')}
            className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 mb-8 font-medium"
          >
            <ArrowLeft size={20} />
            Back to Calculator
          </button>

          <div className="bg-slate-900 bg-opacity-50 rounded-lg p-12 text-center border border-slate-700">
            <h1 className="text-3xl font-bold text-slate-100 mb-4">No Results Yet</h1>
            <p className="text-slate-400 text-lg mb-8">
              Please complete the calculator first to see your tax calculation results.
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  const {
    grossSalary,
    hraExemption,
    total80C,
    total80D,
    homeLoanInterest,
    professionalTax,
    interestDeduction,
    npsDeduction,
    oldRegimeTaxable,
    newRegimeTaxable,
    oldRegimeTax,
    oldRegimeTotalTax,
    oldRegimeRebate,
    oldRegimeCess,
    newRegimeTax,
    newRegimeTotalTax,
    newRegimeRebate,
    newRegimeCess,
    savings,
    savingsMonthly,
    winnerRegime,
    oldRegimeBreakup,
    newRegimeBreakup,
  } = calculations;

  const formatCurrency = (num) => {
    return `₹${Math.round(num).toLocaleString('en-IN')}`;
  };

  const formatPercentage = (num) => {
    return `${(num * 100).toFixed(2)}%`;
  };

  const handleShare = async () => {
    const summary = `Tax Summary:\nOld Regime: ${formatCurrency(oldRegimeTotalTax)}\nNew Regime: ${formatCurrency(newRegimeTotalTax)}\nSavings: ${formatCurrency(savings)}\nOld Taxable Income: ${formatCurrency(oldRegimeTaxable)}\nNew Taxable Income: ${formatCurrency(newRegimeTaxable)}`;

    if (navigator.share) {
      await navigator.share({
        title: 'My Tax Summary',
        text: summary,
      });
      return;
    }

    if (navigator.clipboard) {
      await navigator.clipboard.writeText(summary);
      alert('Summary copied to clipboard.');
    } else {
      alert(summary);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-900"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-slate-900 border-b border-slate-700 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <button
            onClick={() => navigate('/calculator')}
            className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 mb-6 font-medium"
          >
            <ArrowLeft size={20} />
            Back to Calculator
          </button>
          <h1 className="text-4xl font-bold text-slate-100 mb-2">Your Tax Results</h1>
          <p className="text-slate-400">FY 2025-26 Tax Regime Comparison</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Main Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Old Regime */}
          <div className="bg-slate-900 border border-blue-700 border-opacity-50 rounded-lg p-6">
            <p className="text-slate-400 text-sm uppercase tracking-wide mb-2">Old Regime</p>
            <p className="text-4xl font-bold text-blue-400 mb-2">{formatCurrency(oldRegimeTotalTax)}</p>
            <p className="text-slate-400 text-xs">Annual Tax + Cess</p>
            <p className="text-slate-500 text-xs mt-2">({formatCurrency(oldRegimeTotalTax / 12)}/month)</p>
          </div>

          {/* New Regime */}
          <div className="bg-slate-900 border border-green-700 border-opacity-50 rounded-lg p-6">
            <p className="text-slate-400 text-sm uppercase tracking-wide mb-2">New Regime</p>
            <p className="text-4xl font-bold text-green-400 mb-2">{formatCurrency(newRegimeTotalTax)}</p>
            <p className="text-slate-400 text-xs">Annual Tax + Cess</p>
            <p className="text-slate-500 text-xs mt-2">({formatCurrency(newRegimeTotalTax / 12)}/month)</p>
          </div>

          {/* Winner/Savings */}
          <div className={`bg-slate-900 border rounded-lg p-6 ${
            savings > 0 ? 'border-green-700 border-opacity-50' : 'border-slate-700'
          }`}>
            <p className="text-slate-400 text-sm uppercase tracking-wide mb-2">
              {savings > 0 ? '✓ Recommended' : savings < 0 ? '✓ Recommended' : 'Equal'}
            </p>
            <p className={`text-4xl font-bold mb-2 ${savings > 0 ? 'text-green-400' : 'text-blue-400'}`}>
              {formatCurrency(Math.abs(savings))}
            </p>
            <p className="text-slate-400 text-xs">
              {savings > 0 ? 'Save with Old Regime' : savings < 0 ? 'Save with New Regime' : 'Both Equal'}
            </p>
            <p className="text-slate-500 text-xs mt-2">({formatCurrency(Math.abs(savingsMonthly))}/month)</p>
          </div>
        </div>

        {/* Gross Salary Summary */}
        <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-slate-100 mb-4">Income Summary</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-slate-400 text-sm">Gross Salary</p>
              <p className="text-xl font-bold text-slate-100">{formatCurrency(grossSalary)}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Monthly Average</p>
              <p className="text-xl font-bold text-slate-100">{formatCurrency(grossSalary / 12)}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Old Regime Tax Rate</p>
              <p className="text-xl font-bold text-blue-400">{formatPercentage(oldRegimeTotalTax / grossSalary)}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">New Regime Tax Rate</p>
              <p className="text-xl font-bold text-green-400">{formatPercentage(newRegimeTotalTax / grossSalary)}</p>
            </div>
          </div>
        </div>

        {/* Deductions Summary */}
        {(hraExemption > 0 || total80C > 0 || total80D > 0 || homeLoanInterest > 0 || interestDeduction > 0 || npsDeduction > 0) && (
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-slate-100 mb-4">Deductions Claimed (Old Regime Only)</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {hraExemption > 0 && (
                <div>
                  <p className="text-slate-400 text-sm">HRA Exemption</p>
                  <p className="text-lg font-bold text-slate-100">{formatCurrency(hraExemption)}</p>
                </div>
              )}
              {total80C > 0 && (
                <div>
                  <p className="text-slate-400 text-sm">Section 80C</p>
                  <p className="text-lg font-bold text-slate-100">{formatCurrency(total80C)}</p>
                </div>
              )}
              {total80D > 0 && (
                <div>
                  <p className="text-slate-400 text-sm">Section 80D (Insurance)</p>
                  <p className="text-lg font-bold text-slate-100">{formatCurrency(total80D)}</p>
                </div>
              )}
              {npsDeduction > 0 && (
                <div>
                  <p className="text-slate-400 text-sm">NPS Contribution</p>
                  <p className="text-lg font-bold text-slate-100">{formatCurrency(npsDeduction)}</p>
                </div>
              )}
              {homeLoanInterest > 0 && (
                <div>
                  <p className="text-slate-400 text-sm">Home Loan Interest</p>
                  <p className="text-lg font-bold text-slate-100">{formatCurrency(homeLoanInterest)}</p>
                </div>
              )}
              {interestDeduction > 0 && (
                <div>
                  <p className="text-slate-400 text-sm">Interest Income Deduction</p>
                  <p className="text-lg font-bold text-slate-100">{formatCurrency(interestDeduction)}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Detailed Income and Deduction Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-blue-700 border-opacity-30 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-300 mb-4">Old Regime: Income & Deductions</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Gross Salary</span>
                <span className="text-slate-100">{formatCurrency(grossSalary)}</span>
              </div>
              {hraExemption > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-400">HRA Exemption</span>
                  <span className="text-slate-100">{formatCurrency(hraExemption)}</span>
                </div>
              )}
              {total80C > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Section 80C</span>
                  <span className="text-slate-100">{formatCurrency(total80C)}</span>
                </div>
              )}
              {total80D > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Section 80D</span>
                  <span className="text-slate-100">{formatCurrency(total80D)}</span>
                </div>
              )}
              {homeLoanInterest > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Home Loan Interest</span>
                  <span className="text-slate-100">{formatCurrency(homeLoanInterest)}</span>
                </div>
              )}
              {interestDeduction > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Interest Income Deduction</span>
                  <span className="text-slate-100">{formatCurrency(interestDeduction)}</span>
                </div>
              )}
              {npsDeduction > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-400">NPS Deduction</span>
                  <span className="text-slate-100">{formatCurrency(npsDeduction)}</span>
                </div>
              )}
              <div className="h-px bg-slate-700"></div>
              <div className="flex justify-between font-bold">
                <span>Total Deductions</span>
                <span>{formatCurrency(grossSalary - oldRegimeTaxable)}</span>
              </div>
              <div className="flex justify-between font-bold text-blue-300">
                <span>Taxable Income</span>
                <span>{formatCurrency(oldRegimeTaxable)}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-green-700 border-opacity-30 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-300 mb-4">New Regime: Income & Deductions</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Gross Salary</span>
                <span className="text-slate-100">{formatCurrency(grossSalary)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Standard Deduction</span>
                <span className="text-slate-100">₹50,000</span>
              </div>
              <div className="h-px bg-slate-700"></div>
              <div className="flex justify-between font-bold">
                <span>Total Deductions</span>
                <span>{formatCurrency(50000)}</span>
              </div>
              <div className="flex justify-between font-bold text-green-300">
                <span>Taxable Income</span>
                <span>{formatCurrency(newRegimeTaxable)}</span>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-4">New regime uses the standard deduction only and does not allow most old-regime exemptions.</p>
          </div>
        </div>

        {/* Tax Calculation Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Old Regime Breakdown */}
          <div className="bg-slate-900 border border-blue-700 border-opacity-30 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-300 mb-4">Old Regime Tax Calculation</h3>
            <div className="space-y-2 mb-4 text-sm">
              {oldRegimeBreakup.map((slab, idx) => (
                <div key={idx} className="flex justify-between">
                  <span className="text-slate-400">{slab.range} @ {slab.rate}%</span>
                  <span className="text-slate-100">{formatCurrency(slab.income)} → {formatCurrency(slab.tax)}</span>
                </div>
              ))}
              <div className="h-px bg-slate-700 my-2"></div>
              <div className="flex justify-between font-bold text-blue-300">
                <span>Tax from Slabs</span>
                <span>{formatCurrency(oldRegimeTax + oldRegimeRebate)}</span>
              </div>
              {oldRegimeRebate > 0 && (
                <>
                  <div className="flex justify-between text-sm text-green-400">
                    <span>Sec 87A Rebate</span>
                    <span>-{formatCurrency(oldRegimeRebate)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-blue-300">
                    <span>Tax After Rebate</span>
                    <span>{formatCurrency(oldRegimeTax)}</span>
                  </div>
                </>
              )}
              {oldRegimeCess > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Cess (4%)</span>
                  <span className="text-slate-100">{formatCurrency(oldRegimeCess)}</span>
                </div>
              )}
              <div className="h-px bg-slate-700 my-2"></div>
              <div className="flex justify-between text-lg font-bold text-blue-300">
                <span>Total Tax</span>
                <span>{formatCurrency(oldRegimeTotalTax)}</span>
              </div>
            </div>
          </div>

          {/* New Regime Breakdown */}
          <div className="bg-slate-900 border border-green-700 border-opacity-30 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-300 mb-4">New Regime Tax Calculation</h3>
            <div className="space-y-2 mb-4 text-sm">
              {newRegimeBreakup.map((slab, idx) => (
                <div key={idx} className="flex justify-between">
                  <span className="text-slate-400">{slab.range} @ {slab.rate}%</span>
                  <span className="text-slate-100">{formatCurrency(slab.income)} → {formatCurrency(slab.tax)}</span>
                </div>
              ))}
              <div className="h-px bg-slate-700 my-2"></div>
              <div className="flex justify-between font-bold text-green-300">
                <span>Tax from Slabs</span>
                <span>{formatCurrency(newRegimeTax + newRegimeRebate)}</span>
              </div>
              {newRegimeRebate > 0 && (
                <>
                  <div className="flex justify-between text-sm text-green-400">
                    <span>Sec 87A Rebate</span>
                    <span>-{formatCurrency(newRegimeRebate)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-green-300">
                    <span>Tax After Rebate</span>
                    <span>{formatCurrency(newRegimeTax)}</span>
                  </div>
                </>
              )}
              {newRegimeCess > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Cess (4%)</span>
                  <span className="text-slate-100">{formatCurrency(newRegimeCess)}</span>
                </div>
              )}
              <div className="h-px bg-slate-700 my-2"></div>
              <div className="flex justify-between text-lg font-bold text-green-300">
                <span>Total Tax</span>
                <span>{formatCurrency(newRegimeTotalTax)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Monthly vs Annual Breakdown */}
        <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-slate-100 mb-4">Monthly vs Annual Breakdown</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-800 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-3">Old Regime</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Monthly Tax</span>
                  <span className="text-slate-100 font-medium">{formatCurrency(oldRegimeTotalTax / 12)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Annual Tax</span>
                  <span className="text-blue-300 font-bold">{formatCurrency(oldRegimeTotalTax)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Tax Rate</span>
                  <span className="text-slate-100 font-medium">{formatPercentage(oldRegimeTotalTax / grossSalary)}</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-3">New Regime</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Monthly Tax</span>
                  <span className="text-slate-100 font-medium">{formatCurrency(newRegimeTotalTax / 12)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Annual Tax</span>
                  <span className="text-green-300 font-bold">{formatCurrency(newRegimeTotalTax)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Tax Rate</span>
                  <span className="text-slate-100 font-medium">{formatPercentage(newRegimeTotalTax / grossSalary)}</span>
                </div>
              </div>
            </div>

            <div className={`rounded-lg p-4 ${savings > 0 ? 'bg-green-900 bg-opacity-30 border border-green-700 border-opacity-50' : 'bg-slate-800'}`}>
              <p className={`text-sm mb-3 ${savings > 0 ? 'text-green-300' : 'text-slate-400'}`}>Savings (Old Regime)</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className={savings > 0 ? 'text-green-300' : 'text-slate-400'}>Monthly Savings</span>
                  <span className={`font-medium ${savings > 0 ? 'text-green-400' : 'text-slate-100'}`}>{formatCurrency(savingsMonthly)}</span>
                </div>
                <div className="flex justify-between">
                  <span className={savings > 0 ? 'text-green-300' : 'text-slate-400'}>Annual Savings</span>
                  <span className={`font-bold ${savings > 0 ? 'text-green-300' : 'text-slate-100'}`}>{formatCurrency(savings)}</span>
                </div>
                <div className="flex justify-between">
                  <span className={savings > 0 ? 'text-green-300' : 'text-slate-400'}>Savings %</span>
                  <span className={`font-medium ${savings > 0 ? 'text-green-400' : 'text-slate-100'}`}>{formatPercentage(savings / oldRegimeTotalTax || 0)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="space-y-6">
          {/* Tax Slab Breakdown Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Old Regime Slab Chart */}
            <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-300 mb-4">Old Regime: Tax by Slab</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={oldRegimeBreakup}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="range" stroke="#94a3b8" style={{ fontSize: 12 }} />
                  <YAxis stroke="#94a3b8" style={{ fontSize: 12 }} />
                  <Tooltip 
                    formatter={(value) => `₹${value.toLocaleString('en-IN')}`}
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                    labelStyle={{ color: '#e2e8f0' }}
                  />
                  <Bar dataKey="tax" fill="#60a5fa" />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-xs text-slate-400 mt-3 text-center">Income brackets showing applicable tax rate</p>
            </div>

            {/* New Regime Slab Chart */}
            <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-green-300 mb-4">New Regime: Tax by Slab</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={newRegimeBreakup}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="range" stroke="#94a3b8" style={{ fontSize: 12 }} />
                  <YAxis stroke="#94a3b8" style={{ fontSize: 12 }} />
                  <Tooltip 
                    formatter={(value) => `₹${value.toLocaleString('en-IN')}`}
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                    labelStyle={{ color: '#e2e8f0' }}
                  />
                  <Bar dataKey="tax" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-xs text-slate-400 mt-3 text-center">Income brackets showing applicable tax rate</p>
            </div>
          </div>

          {/* Regime Comparison Chart */}
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-slate-100 mb-4">Regime Comparison: Tax Impact</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[
                  {
                    name: 'Comparison',
                    'Old Regime': oldRegimeTotalTax,
                    'New Regime': newRegimeTotalTax,
                    'Savings': Math.abs(savings),
                  },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  formatter={(value) => `₹${value.toLocaleString('en-IN')}`}
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Legend />
                <Bar dataKey="Old Regime" fill="#60a5fa" />
                <Bar dataKey="New Regime" fill="#10b981" />
                {savings > 0 && <Bar dataKey="Savings" fill="#34d399" />}
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-slate-400 mt-3 text-center">Annual tax comparison showing which regime saves more</p>
          </div>

          {/* Income Distribution Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Old Regime Income Breakdown */}
            <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-300 mb-4">Old Regime: Income Breakdown</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Tax', value: oldRegimeTotalTax },
                      { name: 'Take Home', value: grossSalary - oldRegimeTotalTax },
                    ]}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    <Cell fill="#ef4444" />
                    <Cell fill="#3b82f6" />
                  </Pie>
                  <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="text-xs text-slate-400 mt-3 space-y-1">
                <p>Take Home: {formatCurrency(grossSalary - oldRegimeTotalTax)}</p>
                <p>Tax Paid: {formatCurrency(oldRegimeTotalTax)}</p>
              </div>
            </div>

            {/* New Regime Income Breakdown */}
            <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-green-300 mb-4">New Regime: Income Breakdown</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Tax', value: newRegimeTotalTax },
                      { name: 'Take Home', value: grossSalary - newRegimeTotalTax },
                    ]}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    <Cell fill="#ef4444" />
                    <Cell fill="#10b981" />
                  </Pie>
                  <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="text-xs text-slate-400 mt-3 space-y-1">
                <p>Take Home: {formatCurrency(grossSalary - newRegimeTotalTax)}</p>
                <p>Tax Paid: {formatCurrency(newRegimeTotalTax)}</p>
              </div>
            </div>
          </div>

          {/* Effective Tax Rate Comparison */}
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-slate-100 mb-4">Effective Tax Rate Over Income Levels</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={[
                  { income: 'At ₹0', oldRegime: 0, newRegime: 0 },
                  { income: 'At ₹2.5L', oldRegime: 0, newRegime: 0 },
                  { income: 'At ₹5L', oldRegime: (oldRegimeTotalTax * 0.5 / grossSalary) * 100, newRegime: (newRegimeTotalTax * 0.5 / grossSalary) * 100 },
                  { income: 'At ₹8L', oldRegime: (oldRegimeTotalTax * 0.8 / grossSalary) * 100, newRegime: (newRegimeTotalTax * 0.8 / grossSalary) * 100 },
                  { income: 'At Current', oldRegime: (oldRegimeTotalTax / grossSalary) * 100, newRegime: (newRegimeTotalTax / grossSalary) * 100 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="income" stroke="#94a3b8" style={{ fontSize: 12 }} />
                <YAxis stroke="#94a3b8" style={{ fontSize: 12 }} label={{ value: 'Rate (%)', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  formatter={(value) => `${value.toFixed(2)}%`}
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Legend />
                <Line type="monotone" dataKey="oldRegime" stroke="#60a5fa" strokeWidth={2} name="Old Regime" dot={{ fill: '#60a5fa' }} />
                <Line type="monotone" dataKey="newRegime" stroke="#10b981" strokeWidth={2} name="New Regime" dot={{ fill: '#10b981' }} />
              </LineChart>
            </ResponsiveContainer>
            <p className="text-xs text-slate-400 mt-3 text-center">How effective tax rate changes across different income levels</p>
          </div>
        </div>

        {/* Scenario Comparison */}
        <ScenarioComparison baseState={state} />

        {/* Tax Filing Tips */}
        <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
            <CheckCircle size={20} className="text-green-400" />
            Tax Filing Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="bg-slate-800 bg-opacity-50 rounded-lg p-4 border-l-2 border-green-500">
              <p className="font-semibold text-slate-100 mb-2">📋 Documents to Keep</p>
              <ul className="text-slate-400 space-y-1 list-disc list-inside">
                <li>Form 16/16A from employer</li>
                <li>Investment proofs (80C items)</li>
                <li>Insurance premium receipts</li>
                <li>NPS contribution statements</li>
                <li>Home loan documents</li>
                <li>Interest certificates (banks/FDs)</li>
              </ul>
            </div>

            <div className="bg-slate-800 bg-opacity-50 rounded-lg p-4 border-l-2 border-indigo-500">
              <p className="font-semibold text-slate-100 mb-2">⏰ Important Deadlines</p>
              <ul className="text-slate-400 space-y-1 list-disc list-inside">
                <li>ITR Filing: July 31, 2025 (individuals)</li>
                <li>Investment proof submission: March 31, 2025</li>
                <li>Advance Tax: As per quarterly schedule</li>
                <li>TDS Certificate by June 30, 2025</li>
              </ul>
            </div>

            <div className="bg-slate-800 bg-opacity-50 rounded-lg p-4 border-l-2 border-blue-500">
              <p className="font-semibold text-slate-100 mb-2">💡 Regime Tips</p>
              <ul className="text-slate-400 space-y-1 list-disc list-inside">
                <li>Review annually (regimes can be switched)</li>
                <li>Maximize 80C deductions (₹1.5L limit)</li>
                <li>File ITR even if income {'<'} exemption</li>
                <li>Consider investment in NPS for extra deduction</li>
              </ul>
            </div>

            <div className="bg-slate-800 bg-opacity-50 rounded-lg p-4 border-l-2 border-purple-500">
              <p className="font-semibold text-slate-100 mb-2">✅ Common Mistakes to Avoid</p>
              <ul className="text-slate-400 space-y-1 list-disc list-inside">
                <li>Not claiming HRA exemption</li>
                <li>Forgetting to claim NPS deduction</li>
                <li>Missing mediclaim premium deduction</li>
                <li>Incorrect rental income calculation</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pb-8">
          <button
            onClick={() => navigate('/calculator')}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition"
          >
            <ArrowLeft size={20} />
            Modify Calculation
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition"
          >
            <Download size={20} />
            Download PDF
          </button>
          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium transition"
          >
            <Share2 size={20} />
            Share Summary
          </button>
        </div>
      </div>
      </motion.div>
  );
}
