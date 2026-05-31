import React from 'react'

export default function AgeCard({
  value, // "below60" | "60to79" | "80plus"
  onChange
}) {
  const options = [
    {
      id: 'below60',
      label: 'Under 60 Years',
      subtitle: 'General / Salaried',
      icon: '👤',
      desc: 'Standard tax exemption limits apply.'
    },
    {
      id: '60to79',
      label: '60 – 79 Years',
      subtitle: 'Senior Citizen',
      icon: '👴',
      desc: 'Enhanced ₹3L basic exemption in Old Regime.'
    },
    {
      id: '80plus',
      label: '80+ Years',
      subtitle: 'Super Senior Citizen',
      icon: '👵',
      desc: 'Enhanced ₹5L basic exemption in Old Regime.'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          id={`age-${opt.id}`}
          onClick={() => onChange(opt.id)}
          className={`flex flex-col items-center justify-center p-5 rounded-2xl border text-center transition-all min-h-[140px] ${
            value === opt.id
              ? 'border-brand bg-brand/5 ring-1 ring-brand'
              : 'border-border bg-white hover:border-text-secondary shadow-sm hover:shadow-md'
          }`}
        >
          <span className="text-3xl mb-2">{opt.icon}</span>
          <span className="font-semibold text-text-primary text-sm">{opt.label}</span>
          <span className="text-xs font-medium text-brand mt-0.5">{opt.subtitle}</span>
          <p className="text-[11px] text-text-secondary mt-2 max-w-[150px] leading-normal">{opt.desc}</p>
        </button>
      ))}
    </div>
  )
}
