import React, { useState } from 'react'
import AgeCard from '../AgeCard'
import FAQAccordion from '../FAQAccordion'

export default function Step1Profile({ state, onChange, onNext }) {
  const [search, setSearch] = useState(state.cityName || '')
  const [showDropdown, setShowDropdown] = useState(false)

  const popularCities = [
    { name: 'Mumbai', type: 'metro' },
    { name: 'Delhi (NCR)', type: 'metro' },
    { name: 'Kolkata', type: 'metro' },
    { name: 'Chennai', type: 'metro' },
    { name: 'Bangalore', type: 'nonmetro' },
    { name: 'Hyderabad', type: 'nonmetro' },
    { name: 'Pune', type: 'nonmetro' },
    { name: 'Ahmedabad', type: 'nonmetro' },
    { name: 'Other City (Metro)', type: 'metro' },
    { name: 'Other City (Non-Metro)', type: 'nonmetro' }
  ]

  const filteredCities = popularCities.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleCitySelect = (city) => {
    onChange({
      cityName: city.name,
      city: city.type
    })
    setSearch(city.name)
    setShowDropdown(false)
  }

  const faqItems = [
    {
      question: 'Why does my age matter?',
      answer: 'Your age determines your basic tax exemption limit under the Old Regime. Senior citizens (60-79) get a higher limit of ₹3,00,000, and super senior citizens (80+) get ₹5,00,000. In the New Regime, the limit is a uniform ₹4,00,000 for everyone.'
    },
    {
      question: 'Which cities are classified as "Metro" for HRA?',
      answer: 'For tax purposes in India, only Delhi, Mumbai, Kolkata, and Chennai qualify as metros. This allows a 50% basic salary exemption for HRA. All other major cities (like Bangalore, Pune, and Hyderabad) are Non-Metros, allowing a 40% exemption.'
    }
  ]

  const isFormValid = state.age && state.city

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary mb-1">Tell us about yourself</h2>
        <p className="text-xs text-text-secondary">We use this to apply correct tax exemption slabs and HRA limits.</p>
      </div>

      {/* Age Selector */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-text-primary uppercase tracking-wider">Select your Age Bracket</label>
        <AgeCard 
          value={state.age} 
          onChange={(ageVal) => onChange({ age: ageVal })} 
        />
      </div>

      {/* City Dropdown */}
      <div className="space-y-3 relative">
        <label className="text-xs font-bold text-text-primary uppercase tracking-wider block">Where do you live?</label>
        <div className="relative">
          <input
            type="text"
            id="city-search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setShowDropdown(true)
            }}
            onFocus={() => setShowDropdown(true)}
            placeholder="Search or select your city..."
            className="block w-full rounded-md border-0 py-2.5 px-3 text-text-primary ring-1 ring-inset ring-border focus:ring-2 focus:ring-inset focus:ring-brand sm:text-sm"
          />
          {showDropdown && (
            <div className="absolute z-10 mt-1 w-full bg-white border border-border rounded-md shadow-lg max-h-60 overflow-auto">
              {filteredCities.map((city) => (
                <button
                  key={city.name}
                  type="button"
                  onClick={() => handleCitySelect(city)}
                  className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-brand/5 hover:text-brand transition-colors flex justify-between"
                >
                  <span>{city.name}</span>
                  <span className="text-xs font-semibold uppercase text-text-muted px-2 py-0.5 rounded bg-bg-subtle">
                    {city.type === 'metro' ? 'Metro (50% HRA)' : 'Non-Metro (40% HRA)'}
                  </span>
                </button>
              ))}
              {filteredCities.length === 0 && (
                <div className="px-4 py-3 text-xs text-text-muted">
                  No matching cities. Choose "Other City (Metro)" or "Other City (Non-Metro)".
                </div>
              )}
            </div>
          )}
        </div>
        {state.city && (
          <p className="text-xs text-text-secondary">
            Selected: <strong className="text-brand">{state.cityName}</strong> — treated as a{' '}
            <strong className="text-brand uppercase">{state.city}</strong> for tax exemption purposes.
          </p>
        )}
      </div>

      <FAQAccordion items={faqItems} />

      <div className="pt-4 flex justify-end">
        <button
          type="button"
          disabled={!isFormValid}
          onClick={onNext}
          className={`px-6 py-2.5 rounded-lg text-white font-semibold transition-all ${
            isFormValid 
              ? 'bg-brand hover:bg-brand-hover shadow-md hover:shadow-lg' 
              : 'bg-text-muted cursor-not-allowed opacity-50'
          }`}
        >
          Next Step →
        </button>
      </div>
    </div>
  )
}
