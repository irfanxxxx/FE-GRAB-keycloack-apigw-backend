import { forwardRef, useState, useRef, useEffect } from 'react'

interface ComboboxOption {
  value: string | number
  label: string
  disabled?: boolean
}

interface ComboboxProps {
  label?: string
  error?: string
  helperText?: string
  placeholder?: string
  options: ComboboxOption[]
  value?: string | number | null
  onChange: (value: string | number | null) => void
  onSearch?: (searchTerm: string) => void
  disabled?: boolean
  clearable?: boolean
  creatable?: boolean
  fullWidth?: boolean
  inputSize?: 'sm' | 'md' | 'lg'
  className?: string
  isLoading?: boolean
}

export const Combobox = forwardRef<HTMLDivElement, ComboboxProps>(
  (
    {
      label,
      error,
      helperText,
      placeholder = 'Search or select...',
      options,
      value,
      onChange,
      onSearch,
      disabled = false,
      clearable = false,
      creatable = false,
      fullWidth = false,
      inputSize = 'md',
      className = '',
      isLoading = false,
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [highlightedIndex, setHighlightedIndex] = useState(0)
    const inputRef = useRef<HTMLInputElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)

    const sizeClasses = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-4 py-3 text-lg',
    }

    const baseClasses =
      'w-full border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500'

    const stateClasses = error
      ? 'border-red-500 bg-red-50 focus:ring-red-500'
      : disabled
        ? 'border-gray-200 bg-gray-100 text-gray-500 cursor-not-allowed'
        : 'border-gray-300 bg-white focus:border-purple-500'

    const selectedOption = options.find(opt => opt.value === value)
    const filteredOptions = options.filter(opt =>
      opt.label.toLowerCase().includes(searchTerm.toLowerCase())
    )

    // Add creatable option if enabled and not already in list
    const displayOptions =
      creatable &&
      searchTerm &&
      !filteredOptions.some(
        opt => opt.label.toLowerCase() === searchTerm.toLowerCase()
      )
        ? [...filteredOptions, { value: searchTerm, label: `Create "${searchTerm}"` }]
        : filteredOptions

    // Close dropdown when clicking outside
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false)
          setSearchTerm(selectedOption?.label || '')
        }
      }

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
          document.removeEventListener('mousedown', handleClickOutside)
        }
      }
    }, [isOpen, selectedOption])

    // Trigger search callback
    useEffect(() => {
      onSearch?.(searchTerm)
    }, [searchTerm, onSearch])

    const handleSelect = (optionValue: string | number, optionLabel: string) => {
      onChange(optionValue)
      setSearchTerm(optionLabel)
      setIsOpen(false)
    }

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation()
      onChange(null)
      setSearchTerm('')
      inputRef.current?.focus()
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(e.target.value)
      setIsOpen(true)
      setHighlightedIndex(0)
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (!isOpen) return

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault()
          setHighlightedIndex(prev =>
            prev < displayOptions.length - 1 ? prev + 1 : prev
          )
          break
        case 'ArrowUp':
          e.preventDefault()
          setHighlightedIndex(prev => (prev > 0 ? prev - 1 : 0))
          break
        case 'Enter':
          e.preventDefault()
          if (displayOptions[highlightedIndex]) {
            const option = displayOptions[highlightedIndex]
            handleSelect(option.value, option.label)
          }
          break
        case 'Escape':
          e.preventDefault()
          setIsOpen(false)
          break
      }
    }

    const handleFocus = () => {
      if (!disabled) {
        setIsOpen(true)
      }
    }

    return (
      <div ref={ref} className={fullWidth ? 'w-full' : ''}>
        {/* Label */}
        {label && (
          <label className="block text-sm font-medium text-gray-900 mb-1.5">
            {label}
          </label>
        )}

        {/* Combobox Container */}
        <div ref={containerRef} className="relative">
          {/* Input Field */}
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              placeholder={placeholder}
              disabled={disabled}
              value={searchTerm}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onFocus={handleFocus}
              className={`
                ${sizeClasses[inputSize]} ${baseClasses} ${stateClasses}
                ${className}
              `}
            />

            {/* Loading Spinner */}
            {isLoading && (
              <div className="absolute right-10 top-1/2 -translate-y-1/2">
                <svg
                  className="w-5 h-5 text-purple-500 animate-spin"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
            )}

            {/* Clear Button */}
            {clearable && value !== null && !disabled && !isLoading && (
              <button
                onClick={handleClear}
                className="absolute right-10 top-1/2 -translate-y-1/2 hover:bg-gray-200 rounded px-1 py-0.5"
              >
                <svg
                  className="w-4 h-4 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}

            {/* Error Icon */}
            {error && !isLoading && !clearable && (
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

            {/* Dropdown Indicator */}
            {!isLoading && !error && (
              <svg
                className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 pointer-events-none transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            )}
          </div>

          {/* Dropdown Menu */}
          {isOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
              {/* Options List */}
              {displayOptions.length === 0 ? (
                <div className="px-4 py-3 text-sm text-gray-500 text-center">
                  {searchTerm ? 'No options found' : 'Type to search'}
                </div>
              ) : (
                <div className="py-1">
                  {displayOptions.map((option, index) => (
                    <button
                      key={`${option.value}-${index}`}
                      onClick={() => handleSelect(option.value, option.label)}
                      disabled={option.disabled}
                      className={`
                        w-full text-left px-4 py-2 text-sm transition-colors
                        ${
                          index === highlightedIndex
                            ? 'bg-purple-100 text-purple-900'
                            : value === option.value
                              ? 'bg-purple-50 text-purple-900 font-medium'
                              : 'text-gray-900 hover:bg-gray-100'
                        }
                        ${option.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                      `}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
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

Combobox.displayName = 'Combobox'

