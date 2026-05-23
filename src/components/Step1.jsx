import { useContext } from 'react';
import { CalculatorContext } from '../context/CalculatorContext';

export default function Step1() {
  const { state, updateField } = useContext(CalculatorContext);

  const ageOptions = [
    { value: 'below60', label: 'Under 60', description: 'I\'m below 60 years old' },
    { value: '60to79', label: '60 to 79', description: 'I\'m a Senior Citizen' },
    { value: '80plus', label: '80 or above', description: 'I\'m a Super Senior Citizen' },
  ];

  const cities = [
    { value: 'metro', label: 'Delhi' },
    { value: 'metro', label: 'Mumbai' },
    { value: 'metro', label: 'Kolkata' },
    { value: 'metro', label: 'Chennai' },
    { value: 'nonmetro', label: 'Bangalore' },
    { value: 'nonmetro', label: 'Hyderabad' },
    { value: 'nonmetro', label: 'Pune' },
    { value: 'nonmetro', label: 'Ahmedabad' },
    { value: 'nonmetro', label: 'Jaipur' },
    { value: 'nonmetro', label: 'Lucknow' },
    { value: 'nonmetro', label: 'Indore' },
    { value: 'nonmetro', label: 'Surat' },
    { value: 'nonmetro', label: 'Chandigarh' },
    { value: 'nonmetro', label: 'Gurgaon' },
    { value: 'nonmetro', label: 'Noida' },
    { value: 'nonmetro', label: 'Thane' },
    { value: 'nonmetro', label: 'Other' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">First, a couple of basics</h3>
        <p className="text-slate-600">Let's understand your profile to calculate your tax accurately.</p>
      </div>

      {/* Question 1: Age */}
      <div>
        <label className="block text-lg font-semibold text-slate-900 mb-4">How old are you?</label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ageOptions.map(option => (
            <button
              key={option.value}
              onClick={() => updateField('age', option.value)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                state.age === option.value
                  ? 'border-indigo-600 bg-indigo-50'
                  : 'border-slate-200 bg-white hover:border-indigo-300'
              }`}
            >
              <p className="font-semibold text-slate-900">{option.label}</p>
              <p className="text-sm text-slate-600">{option.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Question 2: City */}
      {state.age && (
        <div>
          <label className="block text-lg font-semibold text-slate-900 mb-4">Which city do you live in?</label>
          <div className="relative">
            <select
              value={state.city || ''}
              onChange={(e) => updateField('city', e.target.value)}
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-indigo-600 focus:outline-none bg-white text-slate-900"
            >
              <option value="">Select your city...</option>
              {cities.map(city => (
                <option key={city.label} value={city.value + '|' + city.label}>
                  {city.label} {city.value === 'metro' ? '(Metro - 50% HRA)' : '(Non-Metro - 40% HRA)'}
                </option>
              ))}
            </select>
          </div>
          {state.city && (
            <p className="mt-3 text-sm text-slate-600">
              ✓ Selected: {state.city.split('|')[1]}
            </p>
          )}
        </div>
      )}

      {/* FAQ Section */}
      <div className="mt-8 pt-8 border-t border-slate-200">
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            Why does my age matter?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            Under the old tax regime, the government gives seniors a higher tax-free income limit. If you're 60+, you pay zero tax on a larger amount. The new regime doesn't have this benefit — same slabs for everyone.
          </p>
        </details>
        <details className="group mt-4">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            Why does my city matter?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            If your company gives you House Rent Allowance (HRA), the tax-free portion depends on whether you live in a "metro" city. Delhi, Mumbai, Kolkata and Chennai get a higher 50% exemption. All other cities get 40%.
          </p>
        </details>
      </div>
    </div>
  );
}
