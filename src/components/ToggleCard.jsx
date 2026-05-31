import React from 'react'

export default function ToggleCard({
  id,
  label,
  description,
  value, // boolean
  onChange,
  icon
}) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <button
        type="button"
        id={`${id}-yes`}
        onClick={() => onChange(true)}
        className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all min-h-[110px] ${
          value === true
            ? 'border-brand bg-brand/5 ring-1 ring-brand'
            : 'border-border bg-white hover:border-text-secondary'
        }`}
      >
        {icon && <span className="text-2xl mb-2">{icon}</span>}
        <span className="font-semibold text-text-primary text-sm">Yes</span>
        {description && <span className="text-xs text-text-secondary mt-1">Include {label}</span>}
      </button>

      <button
        type="button"
        id={`${id}-no`}
        onClick={() => onChange(false)}
        className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all min-h-[110px] ${
          value === false
            ? 'border-brand bg-brand/5 ring-1 ring-brand'
            : 'border-border bg-white hover:border-text-secondary'
        }`}
      >
        {icon && <span className="text-2xl mb-2 text-text-muted">{icon}</span>}
        <span className="font-semibold text-text-primary text-sm">No</span>
        {description && <span className="text-xs text-text-secondary mt-1">Skip / No benefit</span>}
      </button>
    </div>
  )
}
