import { useState } from 'react'
import useAuthStore from '../store/useAuthStore'
import authService from '../services/authService'
import Button from '../components/Button'

interface TopBarProps {
  companyName?: string
  storeCode?: string
}

export function TopBar({ companyName = 'Symphonia', storeCode = 'STORE-001' }: TopBarProps) {
  const user = useAuthStore((s) => s.user)
  const logoutStore = useAuthStore((s) => s.logout)
  const [open, setOpen] = useState(false)

  const handleLogout = async () => {
    logoutStore()
    await authService.logout()
  }

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shadow-sm">
      
      {/* Left */}
      <div className="flex items-center gap-6">
        <div>
          <p className="text-sm font-semibold text-gray-900">{companyName}</p>
          <p className="text-xs text-gray-500">{storeCode}</p>
        </div>
      </div>

      {/* Right */}
      <div className="relative flex items-center gap-4">
        
        {/* Profile */}
        <div className="text-right">
          <p className="text-sm font-medium text-gray-900">
            {user?.name || 'User'}
          </p>
        </div>

        {/* Avatar + Menu */}
        <div className="relative">
          <div
            onClick={() => setOpen(!open)}
            className="w-10 h-10 cursor-pointer bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm"
          >
            {(user?.name?.charAt(0) || 'U').toUpperCase()}
          </div>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden animate-fade-in">
              
              {/* User Info */}
              <div className="px-4 py-3 border-b">
                <p className="text-sm font-medium text-gray-900">
                  {user?.name || 'User'}
                </p>
                <p className="text-xs text-gray-500">
                  Logged in
                </p>
                  {/* Logout */}
                        <Button
                          label="Logout"
                          onClick={handleLogout}
                          variant="primary" // atau buat "danger"
                          size="small"
                        /> 
              </div> 
            </div>
          )}
        </div>
      </div>
    </div>
  )
}