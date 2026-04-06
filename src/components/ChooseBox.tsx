import { forwardRef, useState, useRef, useEffect } from 'react'

interface ChooseBoxOption {
  value: string | number
  label: string
  disabled?: boolean
}

interface ChooseBoxProps {
  label?: string
  error?: string
  helperText?: string
  placeholder?: string
  options: ChooseBoxOption[]
  value?: string | number | null
  onChange: (value: string | number | null) => void
  disabled?: boolean
  multiple?: boolean
  searchable?: boolean
  clearable?: boolean
  fullWidth?: boolean
  inputSize?: 'sm' | 'md' | 'lg'
  className?: string
}

export const ChooseBox = forwardRef<HTMLDivElement, ChooseBoxProps>(
  (
    {
      label,
      error,
      helperText,
      placeholder = 'Select an option',
      options,
      value,
      onChange,
      disabled = false,
      multiple = false,
      searchable = false,
      clearable = false,
      fullWidth = false,
      inputSize = 'md',
      className = '',
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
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
    const filteredOptions = searchable
      ? options.filter(opt =>
          opt.label.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : options

    // Close dropdown when clicking outside
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false)
        }
      }

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
          document.removeEventListener('mousedown', handleClickOutside)
        }
      }
    }, [isOpen])

    const handleSelect = (optionValue: string | number) => {
      onChange(optionValue)
      if (!multiple) {
        setIsOpen(false)
        setSearchTerm('')
      }
    }

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation()
      onChange(null)
      setSearchTerm('')
    }

    return (
      <div ref={ref} className={fullWidth ? 'w-full' : ''}>
        {/* Label */}
        {label && (
          <label className="block text-sm font-medium text-gray-900 mb-1.5">
            {label}
          </label>
        )}

        {/* Choose Box Container */}
        <div ref={containerRef} className="relative">
          {/* Trigger Button */}
          <button
            onClick={() => !disabled && setIsOpen(!isOpen)}
            disabled={disabled}
            className={`
              ${sizeClasses[inputSize]} ${baseClasses} ${stateClasses}
              flex items-center justify-between cursor-pointer
              ${className}
            `}
          >
            <span className={selectedOption ? 'text-gray-900' : 'text-gray-500'}>
              {selectedOption ? selectedOption.label : placeholder}
            </span>

            <div className="flex items-center gap-1.5">
              {/* Clear Button */}
              {clearable && value !== null && !disabled && (
                <button
                  onClick={handleClear}
                  className="hover:bg-gray-200 rounded px-1 py-0.5"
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

              {/* Dropdown Arrow */}
              <svg
                className={`w-5 h-5 text-gray-600 transition-transform ${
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
            </div>
          </button>

          {/* Error Icon */}
          {error && (
            <div className="absolute right-10 top-1/2 -translate-y-1/2 text-red-500 w-5 h-5">
              <svg fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          )}

          {/* Dropdown Menu */}
          {isOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
              {/* Search Input */}
              {searchable && (
                <div className="p-2 border-b border-gray-200 sticky top-0 bg-white">
                  <input
                    type="text"
                    placeholder="Search options..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              )}

              {/* Options List */}
              <div className="py-1">
                {filteredOptions.length === 0 ? (
                  <div className="px-4 py-2 text-sm text-gray-500">
                    No options available
                  </div>
                ) : (
                  filteredOptions.map(option => (
                    <button
                      key={option.value}
                      onClick={() => handleSelect(option.value)}
                      disabled={option.disabled}
                      className={`
                        w-full text-left px-4 py-2 text-sm transition-colors
                        ${
                          value === option.value
                            ? 'bg-purple-100 text-purple-900 font-medium'
                            : 'text-gray-900 hover:bg-gray-100'
                        }
                        ${option.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                      `}
                    >
                      {option.label}
                    </button>
                  ))
                )}
              </div>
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

ChooseBox.displayName = 'ChooseBox'

