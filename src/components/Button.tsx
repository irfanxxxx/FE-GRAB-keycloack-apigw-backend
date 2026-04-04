export interface ButtonProps {
  label: string
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  size?: 'small' | 'medium' | 'large'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

const Button = (props: ButtonProps) => {
  const {
    label,
    onClick,
    variant = 'primary',
    size = 'medium',
    type = 'button',
    disabled = false,
  } = props

  const baseClasses =
    'font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'

  const variantClasses: Record<'primary' | 'secondary', string> = {
    primary: 'bg-purple-600 text-white hover:bg-purple-700',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
  }

  const sizeClasses: Record<'small' | 'medium' | 'large', string> = {
    small: 'px-3 py-1 text-sm',
    medium: 'px-4 py-2 text-base',
    large: 'px-6 py-3 text-lg',
  }

  return (
    <button
      type={type as any}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  )
}

export default Button

