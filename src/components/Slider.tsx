import { forwardRef } from 'react'

interface SliderProps {
  label?: string
  value: number
  min?: number
  max?: number
  step?: number
  onChange: (value: number) => void
  disabled?: boolean
  error?: string
  helperText?: string
  showLabel?: boolean
  showValue?: boolean
  color?: 'blue' | 'green' | 'red' | 'purple' | 'indigo'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  range?: boolean
}

interface RangeSliderProps {
  label?: string
  minValue: number
  maxValue: number
  min?: number
  max?: number
  step?: number
  onChange: (min: number, max: number) => void
  disabled?: boolean
  error?: string
  helperText?: string
  showLabel?: boolean
  showValue?: boolean
  color?: 'blue' | 'green' | 'red' | 'purple' | 'indigo'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export const Slider = forwardRef<HTMLDivElement, SliderProps>(
  (
    {
      label,
      value,
      min = 0,
      max = 100,
      step = 1,
      onChange,
      disabled = false,
      error,
      helperText,
      showLabel = true,
      showValue = true,
      color = 'purple',
      size = 'md',
      className = '',
    },
    ref
  ) => {
    const colorClasses = {
      blue: 'accent-blue-500',
      green: 'accent-green-500',
      red: 'accent-red-500',
      purple: 'accent-purple-500',
      indigo: 'accent-indigo-500',
    }


    const sizeClasses = {
      sm: 'h-1.5',
      md: 'h-2',
      lg: 'h-3',
    }

    const stateClasses = error
      ? 'accent-red-500'
      : disabled
        ? 'accent-gray-400 cursor-not-allowed'
        : ''

    const percentage = ((value - min) / (max - min)) * 100

    return (
      <div ref={ref} className={className}>
        {/* Label and Value */}
        {(showLabel || showValue) && (
          <div className="flex items-center justify-between mb-2">
            {label && showLabel && (
              <label className="text-sm font-medium text-gray-900">
                {label}
              </label>
            )}
            {showValue && (
              <span
                className={`text-sm font-semibold ${
                  error ? 'text-red-600' : 'text-gray-700'
                }`}
              >
                {value}
              </span>
            )}
          </div>
        )}

        {/* Slider Track */}
        <div className="relative">
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={e => onChange(Number(e.target.value))}
            disabled={disabled}
            className={`
              w-full ${sizeClasses[size]} ${colorClasses[color]} ${stateClasses}
              appearance-none bg-transparent cursor-pointer
              rounded-full
              focus:outline-none focus:ring-2 focus:ring-offset-2
              ${error ? 'focus:ring-red-500' : `focus:ring-${color}-500`}
            `}
            style={{
              background: `linear-gradient(to right, 
                ${error ? '#ef4444' : color === 'blue' ? '#3b82f6' : color === 'green' ? '#22c55e' : color === 'red' ? '#ef4444' : color === 'indigo' ? '#4f46e5' : '#a855f7'} 0%, 
                ${error ? '#ef4444' : color === 'blue' ? '#3b82f6' : color === 'green' ? '#22c55e' : color === 'red' ? '#ef4444' : color === 'indigo' ? '#4f46e5' : '#a855f7'} ${percentage}%, 
                #e5e7eb ${percentage}%, 
                #e5e7eb 100%)`,
            }}
          />

          {/* Tooltip */}
          <div
            className="absolute -top-8 bg-gray-900 text-white text-xs rounded px-2 py-1 pointer-events-none transition-opacity"
            style={{
              left: `calc(${percentage}% - 16px)`,
              opacity: disabled ? 0 : 1,
            }}
          >
            {value}
          </div>
        </div>

        {/* Min/Max Labels */}
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>{min}</span>
          <span>{max}</span>
        </div>

        {/* Helper Text or Error */}
        {(error || helperText) && (
          <p
            className={`text-xs mt-1 ${
              error ? 'text-red-600' : 'text-gray-500'
            }`}
          >
            {error || helperText}
          </p>
        )}
      </div>
    )
  }
)

Slider.displayName = 'Slider'

export const RangeSlider = forwardRef<HTMLDivElement, RangeSliderProps>(
  (
    {
      label,
      minValue,
      maxValue,
      min = 0,
      max = 100,
      step = 1,
      onChange,
      disabled = false,
      error,
      helperText,
      showLabel = true,
      showValue = true,
      color = 'purple',
      size = 'md',
      className = '',
    },
    ref
  ) => {
    const minPercentage = ((minValue - min) / (max - min)) * 100
    const maxPercentage = ((maxValue - min) / (max - min)) * 100

    const colorClasses = {
      blue: 'accent-blue-500',
      green: 'accent-green-500',
      red: 'accent-red-500',
      purple: 'accent-purple-500',
      indigo: 'accent-indigo-500',
    }

    const sizeClasses = {
      sm: 'h-1.5',
      md: 'h-2',
      lg: 'h-3',
    }

    const stateClasses = error
      ? 'accent-red-500'
      : disabled
        ? 'accent-gray-400 cursor-not-allowed'
        : ''

    return (
      <div ref={ref} className={className}>
        {/* Label and Values */}
        {(showLabel || showValue) && (
          <div className="flex items-center justify-between mb-2">
            {label && showLabel && (
              <label className="text-sm font-medium text-gray-900">
                {label}
              </label>
            )}
            {showValue && (
              <span
                className={`text-sm font-semibold ${
                  error ? 'text-red-600' : 'text-gray-700'
                }`}
              >
                {minValue} - {maxValue}
              </span>
            )}
          </div>
        )}

        {/* Range Slider Container */}
        <div className="relative pt-2">
          {/* Track Background */}
          <div className={`${sizeClasses[size]} bg-gray-200 rounded-full absolute w-full`} />

          {/* Track Fill */}
          <div
            className={`${sizeClasses[size]} bg-purple-500 rounded-full absolute`}
            style={{
              left: `${minPercentage}%`,
              right: `${100 - maxPercentage}%`,
            }}
          />

          {/* Min Slider */}
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={minValue}
            onChange={e => {
              const newMin = Math.min(Number(e.target.value), maxValue)
              onChange(newMin, maxValue)
            }}
            disabled={disabled}
            className={`
              w-full ${sizeClasses[size]} ${colorClasses[color]} ${stateClasses}
              appearance-none bg-transparent cursor-pointer absolute
              pointer-events-none
              focus:outline-none
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:w-5
              [&::-webkit-slider-thumb]:h-5
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-white
              [&::-webkit-slider-thumb]:border-2
              [&::-webkit-slider-thumb]:pointer-events-auto
              [&::-webkit-slider-thumb]:cursor-pointer
              [&::-webkit-slider-thumb]:border-purple-500
              [&::-moz-range-thumb]:w-5
              [&::-moz-range-thumb]:h-5
              [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:bg-white
              [&::-moz-range-thumb]:border-2
              [&::-moz-range-thumb]:pointer-events-auto
              [&::-moz-range-thumb]:cursor-pointer
              [&::-moz-range-thumb]:border-purple-500
            `}
          />

          {/* Max Slider */}
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={maxValue}
            onChange={e => {
              const newMax = Math.max(Number(e.target.value), minValue)
              onChange(minValue, newMax)
            }}
            disabled={disabled}
            className={`
              w-full ${sizeClasses[size]} ${colorClasses[color]} ${stateClasses}
              appearance-none bg-transparent cursor-pointer absolute
              pointer-events-none
              focus:outline-none
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:w-5
              [&::-webkit-slider-thumb]:h-5
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-white
              [&::-webkit-slider-thumb]:border-2
              [&::-webkit-slider-thumb]:pointer-events-auto
              [&::-webkit-slider-thumb]:cursor-pointer
              [&::-webkit-slider-thumb]:border-purple-500
              [&::-moz-range-thumb]:w-5
              [&::-moz-range-thumb]:h-5
              [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:bg-white
              [&::-moz-range-thumb]:border-2
              [&::-moz-range-thumb]:pointer-events-auto
              [&::-moz-range-thumb]:cursor-pointer
              [&::-moz-range-thumb]:border-purple-500
            `}
          />
        </div>

        {/* Min/Max Labels */}
        <div className="flex justify-between text-xs text-gray-500 mt-3">
          <span>{min}</span>
          <span>{max}</span>
        </div>

        {/* Helper Text or Error */}
        {(error || helperText) && (
          <p
            className={`text-xs mt-1 ${
              error ? 'text-red-600' : 'text-gray-500'
            }`}
          >
            {error || helperText}
          </p>
        )}
      </div>
    )
  }
)

RangeSlider.displayName = 'RangeSlider'

