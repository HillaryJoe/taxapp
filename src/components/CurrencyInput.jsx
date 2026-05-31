import { useState, useEffect } from 'react'

export default function CurrencyInput({
  id,
  value,
  onChange,
  placeholder = '0',
  helperText,
  min,
  max,
  error,
  className = ''
}) {
  const [isFocused, setIsFocused] = useState(false)
  const [displayValue, setDisplayValue] = useState('')

  // Format helper for Indian Number System
  const formatIndianNumber = (numStr) => {
    if (!numStr) return ''
    const cleanNum = numStr.replace(/[^0-9]/g, '')
    if (!cleanNum) return ''
    
    const num = parseInt(cleanNum, 10)
    if (isNaN(num)) return ''
    
    return num.toLocaleString('en-IN')
  }

  // Sync internal display state with prop value
  useEffect(() => {
    if (!isFocused) {
      setDisplayValue(value !== null && value !== undefined && value !== '' ? formatIndianNumber(value.toString()) : '')
    } else {
      setDisplayValue(value !== null && value !== undefined && value !== '' ? value.toString() : '')
    }
  }, [value, isFocused])

  const handleInputChange = (e) => {
    const rawVal = e.target.value.replace(/[^0-9]/g, '')
    setDisplayValue(rawVal)
    
    if (rawVal === '') {
      onChange(null)
    } else {
      const parsed = parseInt(rawVal, 10)
      onChange(isNaN(parsed) ? null : parsed)
    }
  }

  const handleFocus = () => {
    setIsFocused(true)
  }

  const handleBlur = () => {
    setIsFocused(false)
    // Run optional bounds validations if requested, or parent can handle them
  }

  return (
    <div className={`w-full ${className}`}>
      <div className="relative rounded-md shadow-sm">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <span className="text-text-muted sm:text-sm">₹</span>
        </div>
        <input
          type={isFocused ? 'number' : 'text'}
          name={id}
          id={id}
          value={displayValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className={`block w-full rounded-md border-0 py-2.5 pl-8 pr-3 text-text-primary ring-1 ring-inset focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6 ${
            error
              ? 'ring-error focus:ring-error text-error'
              : 'ring-border focus:ring-brand focus:text-text-primary'
          }`}
          placeholder={placeholder}
          min={min}
          max={max}
        />
      </div>
      {error ? (
        <p className="mt-1 text-xs text-error" id={`${id}-error`}>
          {error}
        </p>
      ) : helperText ? (
        <p className="mt-1 text-xs text-text-secondary" id={`${id}-helper`}>
          {helperText}
        </p>
      ) : null}
    </div>
  )
}
