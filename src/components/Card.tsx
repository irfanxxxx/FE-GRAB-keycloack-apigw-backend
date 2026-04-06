import React from 'react'

interface CardProps {
  title?: string
  description?: string
  children?: React.ReactNode
  footer?: React.ReactNode
  icon?: React.ReactNode
  onClick?: () => void
  className?: string
  variant?: 'default' | 'elevated' | 'outlined'
  hover?: boolean
}

export function Card({
  title,
  description,
  children,
  footer,
  icon,
  onClick,
  className = '',
  variant = 'default',
  hover = true,
}: CardProps) {
  const variantClasses = {
    default: 'bg-white border border-gray-200',
    elevated: 'bg-white shadow-lg',
    outlined: 'bg-transparent border-2 border-purple-200',
  }

  return (
    <div
      onClick={onClick}
      className={`
        rounded-xl p-6 transition-all duration-200
        ${variantClasses[variant]}
        ${hover && onClick ? 'cursor-pointer hover:shadow-md hover:border-purple-300' : ''}
        ${hover && !onClick ? 'hover:shadow-md' : ''}
        ${className}
      `}
    >
      {/* Header */}
      {(icon || title) && (
        <div className="flex items-start gap-3 mb-3">
          {icon && <div className="w-6 h-6 flex-shrink-0 text-purple-600">{icon}</div>}
          {title && <h3 className="text-lg font-bold text-gray-900">{title}</h3>}
        </div>
      )}

      {/* Description */}
      {description && <p className="text-sm text-gray-600 mb-4">{description}</p>}

      {/* Content */}
      {children && <div className="text-gray-700">{children}</div>}

      {/* Footer */}
      {footer && <div className="mt-4 pt-4 border-t border-gray-100">{footer}</div>}
    </div>
  )
}

