import {useCallback} from 'react'
import {useNavigate} from 'react-router-dom'
import type {NavItem} from '../components/Sidebar'

interface UseSidebarPresenterResult {
    navItems: NavItem[]
    handleNavigate: (href: string) => void
}

const navItems: NavItem[] = [
    {label: 'Dashboard', href: '/dashboard'},
    {
        label: 'Ecom', href: '/ecom', children: [
            {
                label: 'Product',
                href: '/ecom/product',
                children: [
                    {label: 'Create', href: '/product/list'},
                ]
            }
        ]
    },
    {
        label: 'Settings', href: '/setting', children: [
            {
                label: 'General',
                href:'/setting/general'
            }
        ]
    }
]

export function useSidebarPresenter(): UseSidebarPresenterResult {
    const navigate = useNavigate()

    const handleNavigate = useCallback(
        (href: string) => {
            navigate(href)
        },
        [navigate]
    )

    return {navItems, handleNavigate}
}

