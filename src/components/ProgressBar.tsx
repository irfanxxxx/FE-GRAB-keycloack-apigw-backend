import { forwardRef } from 'react'

interface ProgressBarProps {
  label?: string
  value: number
  max?: number
  min?: number
  showLabel?: boolean
  showPercentage?: boolean
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'indigo'
  size?: 'sm' | 'md' | 'lg'
  animated?: boolean
  striped?: boolean
  className?: string
  helperText?: string
}

export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  (
    {
      label,
      value,
      max = 100,
      min = 0,
      showLabel = true,
      showPercentage = true,
      color = 'blue',
      size = 'md',
      animated = false,
      striped = false,
      className = '',
      helperText,
    },
    ref
  ) => {
    // Clamp value between min and max
    const clampedValue = Math.min(Math.max(value, min), max)
    const percentage = ((clampedValue - min) / (max - min)) * 100

    const sizeClasses = {
      sm: 'h-2',
      md: 'h-3',
      lg: 'h-4',
    }

    const colorClasses = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      red: 'bg-red-500',
      yellow: 'bg-yellow-500',
      purple: 'bg-purple-500',
      indigo: 'bg-indigo-500',
    }

    // ...existing code...

    return (
      <div ref={ref} className={className}>
        {/* Label and Percentage */}
        {(showLabel || showPercentage) && (
          <div className="flex items-center justify-between mb-2">
            {label && showLabel && (
              <label className="text-sm font-medium text-gray-900">
                {label}
              </label>
            )}
            {showPercentage && (
              <span className="text-sm font-semibold text-gray-700">
                {Math.round(percentage)}%
              </span>
            )}
          </div>
        )}

        {/* Progress Bar Container */}
        <div
          className={`
            ${sizeClasses[size]}
            rounded-full overflow-hidden bg-gray-200 relative
          `}
        >
          {/* Progress Fill */}
          <div
            className={`
              ${sizeClasses[size]}
              ${colorClasses[color]}
              rounded-full transition-all duration-300 ease-out
              ${animated ? 'animate-pulse' : ''}
              ${
                striped
                  ? 'bg-gradient-to-r from-transparent via-white to-transparent'
                  : ''
              }
            `}
            style={{
              width: `${percentage}%`,
              backgroundSize: striped ? '20px 20px' : 'auto',
              backgroundImage: striped
                ? `repeating-linear-gradient(
                    45deg,
                    transparent,
                    transparent 10px,
                    rgba(255, 255, 255, 0.3) 10px,
                    rgba(255, 255, 255, 0.3) 20px
                  )`
                : 'none',
              animation: animated ? 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' : 'none',
            }}
          />
        </div>

        {/* Helper Text */}
        {helperText && (
          <p className="text-xs text-gray-500 mt-1">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

ProgressBar.displayName = 'ProgressBar'

