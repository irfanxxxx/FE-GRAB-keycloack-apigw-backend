import {useCallback} from 'react'
import {useNavigate} from 'react-router-dom'
import type {NavItem} from '../components/Sidebar'

interface UseSidebarPresenterResult {
    navItems: NavItem[]
    handleNavigate: (href: string) => void
}

const navItems: NavItem[] = [
    {label: 'Dashboard', href: '/dashboard'},
    // {label: 'Upload', href: '/upload'},
    // {label: 'Mastercat Details', href: '/upload-mastercatdetails'},
    // {label: 'Mastercat2', href: '/upload-mastercat2'},
    // {label: 'Mastercat', href: '/upload-mastercat'},
    // {label: 'Mastercat weight', href: '/upload-mastercatweight'},
    // {label: 'Grab Mart Items', href: '/upload-grabmart-items'},
    {
        label: 'Upload Data', href: '/upload-file', children: [
            {
                label: 'Mastercat',
                href: '/upload-mastercat',
            },
            {
                label: 'Mastercat2',
                href: '/upload-mastercat2',
            },

            {
                label: 'Mastercat details',
                href: '/upload-mastercatdetails',
            },
            {
                label: 'Mastercat Weight',
                href: '/upload-mastercatweight',
            },
            {
                label: 'Grab Mart Items',
                href: '/upload-grabmart-items',
            },
              {
                label: 'Happy Fresh',
                href: '/upload-happyfresh',
            }
        ],
        
    },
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

