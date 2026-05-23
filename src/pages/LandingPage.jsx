import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Lock } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800"
    >
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Headline */}
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Find out which tax regime saves you more money
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            A 3-minute calculator built for salaried Indians. No CA needed. Starts from what lands in your bank account.
          </p>

          {/* CTA Button */}
          <button
            onClick={() => navigate('/calculator')}
            className="inline-flex items-center gap-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-lg px-8 py-4 rounded-lg transition-colors mb-8 shadow-lg"
          >
            Calculate My Tax
            <ArrowRight size={24} />
          </button>

          {/* Trust Badge */}
          <div className="flex items-center justify-center gap-2 text-slate-300 text-sm">
            <Lock size={16} />
            <span>Your data never leaves your browser. Nothing is stored or shared.</span>
          </div>

          {/* Hero Mockup (Placeholder) */}
          <div className="mt-16 hidden md:block">
            <div className="bg-gradient-to-br from-slate-700 to-slate-600 rounded-2xl p-8 shadow-2xl max-w-sm mx-auto opacity-40">
              <div className="bg-white rounded-lg p-6 space-y-4">
                <p className="text-sm text-slate-400">Results Preview</p>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <p className="text-xs text-slate-500 mb-2">Old Regime</p>
                    <p className="text-2xl font-bold text-slate-900">₹1,24,680</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-slate-500 mb-2">New Regime</p>
                    <p className="text-2xl font-bold text-green-600">₹89,200 ✓</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section B: Why Different */}
      <section className="py-20 px-4 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-16 text-center">Why this is different</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 hover:border-indigo-500 transition-colors">
              <h3 className="text-xl font-semibold text-white mb-3">Starts from your take-home</h3>
              <p className="text-slate-400">
                Tell us what lands in your bank. We handle the rest. No CTC or gross salary needed.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 hover:border-indigo-500 transition-colors">
              <h3 className="text-xl font-semibold text-white mb-3">Plain language, no jargon</h3>
              <p className="text-slate-400">
                We ask "How much rent do you pay?" not "Enter Section 10(13A) exemption."
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 hover:border-indigo-500 transition-colors">
              <h3 className="text-xl font-semibold text-white mb-3">Explains your result</h3>
              <p className="text-slate-400">
                We don't just give you a number. We show exactly why one regime is better for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section C: What We Cover */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">What we cover</h2>
          
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'HRA',
              'Provident Fund',
              '80C Investments',
              'Health Insurance',
              'Home Loan Interest',
              'NPS',
              'Professional Tax',
              'Savings Interest',
              'FD Interest',
              'Standard Deduction',
              'Section 87A Rebate'
            ].map((item, idx) => (
              <span
                key={idx}
                className="bg-indigo-600 bg-opacity-20 border border-indigo-500 text-indigo-300 px-4 py-2 rounded-full text-sm font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Section D: How It Works */}
      <section className="py-20 px-4 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-16 text-center">How it works</h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Answer 7 short questions</h3>
              <p className="text-slate-400">
                In plain English, one at a time.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Watch your tax update live</h3>
              <p className="text-slate-400">
                See both regimes update in real time.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Get your verdict</h3>
              <p className="text-slate-400">
                Clear recommendation with slab-by-slab breakdown.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section E: Example Result */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Example result</h2>
          
          <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl p-8 border border-slate-600">
            <p className="text-sm text-slate-400 mb-6 text-center">This is what your results will look like</p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Old Regime */}
              <div className="bg-slate-900 rounded-lg p-6 border border-slate-700">
                <h4 className="text-slate-400 text-sm font-medium mb-2">Old Regime</h4>
                <p className="text-4xl font-bold text-blue-400">₹1,24,680</p>
              </div>

              {/* New Regime */}
              <div className="bg-green-900 bg-opacity-30 rounded-lg p-6 border border-green-700">
                <h4 className="text-green-300 text-sm font-medium mb-2">New Regime</h4>
                <p className="text-4xl font-bold text-green-400">₹89,200 ✓</p>
              </div>
            </div>

            <div className="bg-green-900 bg-opacity-20 border border-green-700 rounded-lg p-4 text-center">
              <p className="text-green-300 font-semibold">New Regime saves ₹35,480 ✓</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section F: Footer */}
      <footer className="border-t border-slate-700 py-12 px-4 bg-slate-950">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400 text-sm mb-4">
            FY 2025-26 (AY 2026-27) • All calculations based on Finance Act 2025 • Built for salaried individuals
          </p>
          <p className="text-slate-500 text-xs mb-6">
            No data is stored. This tool runs entirely in your browser.
          </p>
          <p className="text-slate-600 text-xs">
            This tool is for educational purposes only. For personalized tax advice, consult a Chartered Accountant.
          </p>
        </div>
      </footer>
    </motion.div>
  );
}
