import { useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

export interface NavItem {
  label: string
  href: string
  icon?: React.ReactNode
  children?: NavItem[]
}

interface SidebarProps {
  items: NavItem[]
  onNavigate?: (href: string) => void
  collapsible?: boolean
  defaultCollapsed?: boolean
  title?: string
}

export function Sidebar({
  items,
  onNavigate,
  collapsible = true,
  defaultCollapsed = false,
  title = 'Menu',
}: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed)
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const location = useLocation()

  const isActive = (href: string) => {
    return location.pathname === href || location.pathname.startsWith(href + '/')
  }

  // Find all parent items that contain an active descendant
  const findActiveParents = (navItems: NavItem[]): string[] => {
    const activeParents: string[] = []

    const traverse = (item: NavItem): boolean => {
      if (isActive(item.href)) {
        return true
      }

      if (item.children) {
        for (const child of item.children) {
          if (traverse(child)) {
            activeParents.push(item.href)
            return true
          }
        }
      }

      return false
    }

    navItems.forEach((item) => {
      traverse(item)
    })

    return activeParents
  }

  // Auto-expand parent items when location changes
  useEffect(() => {
    setExpandedItems(findActiveParents(items))
  }, [location.pathname, items])

  const toggleSubmenu = (href: string) => {
    setExpandedItems((prev) =>
      prev.includes(href) ? prev.filter((h) => h !== href) : [...prev, href]
    )
  }

  const renderNavItem = (item: NavItem, level = 0) => {
    const hasChildren = item.children && item.children.length > 0
    const isExpanded = expandedItems.includes(item.href)

    return (
      <li key={item.href}>
        <div className="flex items-stretch">
          {/* Main item */}
          <a
            href={item.href}
            onClick={(e) => {
              e.preventDefault()
              if (hasChildren) {
                toggleSubmenu(item.href)
              } else {
                onNavigate?.(item.href)
              }
            }}
            className={`
              flex-1 flex items-center gap-3 px-4 py-2 rounded-lg transition-colors
              ${
                isActive(item.href)
                  ? 'bg-purple-50 text-purple-600 font-semibold'
                  : 'text-gray-700 hover:bg-gray-50'
              }
            `}
            title={isCollapsed ? item.label : undefined}
          >
            {item.icon && <span className="w-5 h-5 shrink-0">{item.icon}</span>}
            {!isCollapsed && <span>{item.label}</span>}
            {hasChildren && !isCollapsed && (
              <span className={`ml-auto transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </span>
            )}
          </a>
        </div>

        {/* Submenu */}
        {hasChildren && isExpanded && !isCollapsed && (
          <ul className="space-y-1 mt-1 ml-4 pl-4 border-l-2 border-gray-200">
            {item.children!.map((child) => renderNavItem(child, level + 1))}
          </ul>
        )}
      </li>
    )
  }

  return (
    <div
      className={`
        bg-white border-r border-gray-200 transition-all duration-300
        h-screen sticky top-0 flex flex-col
        ${isCollapsed ? 'w-16' : 'w-64'}
      `}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        {!isCollapsed && <h2 className="text-lg font-bold text-gray-900">{title}</h2>}
        {collapsible && (
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
            aria-label="Toggle sidebar"
          >
            <svg
              className={`w-5 h-5 text-gray-600 transition-transform ${isCollapsed ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-2 px-2">
          {items.map((item) => renderNavItem(item))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-gray-200 p-4 text-xs text-gray-500">
        {!isCollapsed && <p>© 2026 Symphonia</p>}
      </div>
    </div>
  )
}
