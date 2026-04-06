import React, { forwardRef } from 'react'

interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  error?: string
  helperText?: string
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  inputSize?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      error,
      helperText,
      icon,
      iconPosition = 'left',
      inputSize = 'md',
      fullWidth = false,
      disabled = false,
      placeholder,
      className = '',
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-4 py-3 text-lg',
    }

    const baseClasses =
      'border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500'

    const stateClasses = error
      ? 'border-red-500 bg-red-50 focus:ring-red-500'
      : disabled
        ? 'border-gray-200 bg-gray-100 text-gray-500 cursor-not-allowed'
        : 'border-gray-300 bg-white focus:border-purple-500'

    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {/* Label */}
        {label && (
          <label className="block text-sm font-medium text-gray-900 mb-1.5">
            {label}
          </label>
        )}

        {/* Input Container */}
        <div className="relative">
          {/* Left Icon */}
          {icon && iconPosition === 'left' && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 flex items-center justify-center pointer-events-none">
              {icon}
            </div>
          )}

          {/* Input */}
          <input
            ref={ref}
            disabled={disabled}
            placeholder={placeholder}
            className={`
              w-full ${sizeClasses[inputSize]} ${baseClasses} ${stateClasses}
              ${icon && iconPosition === 'left' ? 'pl-10' : ''}
              ${(icon && iconPosition === 'right') || error ? 'pr-10' : ''}
              ${className}
            `}
            {...props}
          />

          {/* Right Icon - only show if no error */}
          {icon && iconPosition === 'right' && !error && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 flex items-center justify-center pointer-events-none">
              {icon}
            </div>
          )}

          {/* Error Icon */}
          {error && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500 w-5 h-5">
              <svg fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Helper Text or Error */}
        {(error || helperText) && (
          <p className={`text-sm mt-1 ${error ? 'text-red-600' : 'text-gray-500'}`}>
            {error || helperText}
          </p>
        )}
      </div>
    )
  }
)

TextField.displayName = 'TextField'
