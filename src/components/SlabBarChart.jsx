import React from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import { fmt } from '../engine/insightsEngine'

export default function SlabBarChart({ oldSlabs = [], newSlabs = [] }) {
  // We want to combine the slab breakdowns into a comparable chart
  // Since slabs sizes and ranges differ, let's compare the individual components:
  // Bracket 1, 2, 3, etc. or total tax at brackets.
  // A clean comparison is comparing tax paid at different tiers of income:
  const chartData = [
    {
      name: 'Tier 1 (Up to 4L)',
      'Old Regime': oldSlabs[0]?.tax || 0,
      'New Regime': newSlabs[0]?.tax || 0
    },
    {
      name: 'Tier 2 (4L – 8L)',
      'Old Regime': (oldSlabs[1]?.tax || 0), // 2.5L to 5L is here
      'New Regime': newSlabs[1]?.tax || 0
    },
    {
      name: 'Tier 3 (8L – 12L)',
      'Old Regime': Math.round((oldSlabs[2]?.tax || 0) * 0.40), // portion of 5L-10L
      'New Regime': newSlabs[2]?.tax || 0
    },
    {
      name: 'Tier 4 (12L – 16L)',
      'Old Regime': Math.round((oldSlabs[2]?.tax || 0) * 0.60), // remainder of 5L-10L
      'New Regime': newSlabs[3]?.tax || 0
    },
    {
      name: 'Tier 5 (16L – 20L)',
      'Old Regime': Math.round((oldSlabs[3]?.tax || 0) * 0.33), // portion of 10L+
      'New Regime': newSlabs[4]?.tax || 0
    },
    {
      name: 'Tier 6 (20L – 24L)',
      'Old Regime': Math.round((oldSlabs[3]?.tax || 0) * 0.33),
      'New Regime': newSlabs[5]?.tax || 0
    },
    {
      name: 'Tier 7 (Above 24L)',
      'Old Regime': Math.round((oldSlabs[3]?.tax || 0) * 0.33),
      'New Regime': newSlabs[6]?.tax || 0
    }
  ].filter(row => row['Old Regime'] > 0 || row['New Regime'] > 0) // only show tiers with tax

  // Custom tooltips
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-text-primary border border-white/10 p-3 rounded-xl text-white shadow text-xs space-y-1 font-sans">
          <p className="font-bold border-b border-white/10 pb-1 mb-1">{label}</p>
          {payload.map((item, index) => (
            <div key={index} className="flex justify-between items-center space-x-6">
              <span className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: item.color }} />
                <span>{item.name}:</span>
              </span>
              <span className="font-bold text-white font-mono">₹{fmt(item.value)}</span>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="bg-white border border-border p-5 rounded-3xl shadow-sm space-y-4">
      <div>
        <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider">Tax Paid per Income Tier</h3>
        <p className="text-xs text-text-secondary">Visually compares how much tax each regime charges at different income brackets.</p>
      </div>

      <div className="h-72 w-full">
        {chartData.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-text-muted italic">
            Tax is ₹0 under both regimes — no tax brackets charged!
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis 
                dataKey="name" 
                stroke="#94A3B8" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
              />
              <YAxis 
                stroke="#94A3B8" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(v) => `₹${fmt(v)}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="top" 
                height={36} 
                iconType="circle" 
                iconSize={8}
                wrapperStyle={{ fontSize: '11px', fontWeight: 'semibold', paddingBottom: '10px' }}
              />
              <Bar 
                dataKey="Old Regime" 
                fill="#3B82F6" 
                radius={[4, 4, 0, 0]} 
                maxBarSize={40}
              />
              <Bar 
                dataKey="New Regime" 
                fill="#10B981" 
                radius={[4, 4, 0, 0]} 
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
}
