import { forwardRef } from 'react'

interface SpinnerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  color?: 'blue' | 'green' | 'red' | 'purple' | 'indigo' | 'gray' | 'current'
  variant?: 'spinner' | 'dots' | 'bars'
  label?: string
  className?: string
}

export const Spinner = forwardRef<HTMLDivElement, SpinnerProps>(
  (
    {
      size = 'md',
      color = 'purple',
      variant = 'spinner',
      label,
      className = '',
    },
    ref
  ) => {
    const sizeClasses = {
      xs: 'w-3 h-3',
      sm: 'w-4 h-4',
      md: 'w-6 h-6',
      lg: 'w-8 h-8',
      xl: 'w-12 h-12',
    }

    const colorClasses = {
      blue: 'text-blue-500',
      green: 'text-green-500',
      red: 'text-red-500',
      purple: 'text-purple-500',
      indigo: 'text-indigo-500',
      gray: 'text-gray-500',
      current: 'text-current',
    }

    const spinnerVariant = (
      <svg
        className={`${sizeClasses[size]} animate-spin`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    )

    const dotsVariant = (
      <div className={`flex gap-1 ${sizeClasses[size]}`}>
        <div
          className={`rounded-full bg-current animate-bounce`}
          style={{
            width: '33.333%',
            height: '100%',
            animationDelay: '0ms',
          }}
        />
        <div
          className={`rounded-full bg-current animate-bounce`}
          style={{
            width: '33.333%',
            height: '100%',
            animationDelay: '150ms',
          }}
        />
        <div
          className={`rounded-full bg-current animate-bounce`}
          style={{
            width: '33.333%',
            height: '100%',
            animationDelay: '300ms',
          }}
        />
      </div>
    )

    const barsVariant = (
      <div className={`flex gap-0.5 items-center ${sizeClasses[size]}`}>
        <div
          className="bg-current rounded-full"
          style={{
            width: '20%',
            height: '100%',
            animation: 'pulse 1s infinite',
            animationDelay: '0ms',
          }}
        />
        <div
          className="bg-current rounded-full"
          style={{
            width: '20%',
            height: '100%',
            animation: 'pulse 1s infinite',
            animationDelay: '100ms',
          }}
        />
        <div
          className="bg-current rounded-full"
          style={{
            width: '20%',
            height: '100%',
            animation: 'pulse 1s infinite',
            animationDelay: '200ms',
          }}
        />
        <div
          className="bg-current rounded-full"
          style={{
            width: '20%',
            height: '100%',
            animation: 'pulse 1s infinite',
            animationDelay: '300ms',
          }}
        />
      </div>
    )

    const variants = {
      spinner: spinnerVariant,
      dots: dotsVariant,
      bars: barsVariant,
    }

    return (
      <div
        ref={ref}
        className={`flex flex-col items-center justify-center gap-2 ${className}`}
      >
        <div className={`${colorClasses[color]}`}>
          {variants[variant]}
        </div>
        {label && (
          <p className="text-sm text-gray-600 font-medium">
            {label}
          </p>
        )}
      </div>
    )
  }
)

Spinner.displayName = 'Spinner'

