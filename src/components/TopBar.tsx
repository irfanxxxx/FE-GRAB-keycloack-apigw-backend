import useAuthStore from '../store/useAuthStore'

interface TopBarProps {
  companyName?: string
  storeCode?: string
}

export function TopBar({ companyName = 'Symphonia', storeCode = 'STORE-001' }: TopBarProps) {
  const user = useAuthStore((s) => s.user)

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shadow-sm">
      {/* Left: Company & Store Code */}
      <div className="flex items-center gap-6">
        <div>
          <p className="text-sm font-semibold text-gray-900">{companyName}</p>
          <p className="text-xs text-gray-500">{storeCode}</p>
        </div>
      </div>

      {/* Right: Profile Info */}
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-medium text-gray-900">{user?.name || 'User'}</p>
        </div>

        {/* Avatar */}
        <div className="w-10 h-10 bg-linear-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
          {(user?.name?.charAt(0) || 'U').toUpperCase()}
        </div>
      </div>
    </div>
  )
}
