import type { Meta, StoryObj } from '@storybook/react'
import { Sidebar, type NavItem } from '../components/Sidebar'
import { BrowserRouter } from 'react-router-dom'

const mockNavItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h2m14-5v5a1 1 0 01-1 1h-2m0-7V9a1 1 0 00-1-1h-2m0 0H9m0 0H7a1 1 0 00-1 1v10a1 1 0 001 1h10a1 1 0 001-1V9a1 1 0 00-1-1h-2m0 0H9" />
      </svg>
    ),
  },
  {
    label: 'Users',
    href: '/users',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 12H9m6 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    children: [
      { label: 'All Users', href: '/users/all' },
      { label: 'Active Users', href: '/users/active' },
      { label: 'Inactive Users', href: '/users/inactive' },
      { label: 'Permissions', href: '/users/permissions' },
    ],
  },
  {
    label: 'Products',
    href: '/products',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m0 0v10l8 4" />
      </svg>
    ),
    children: [
      { label: 'All Products', href: '/products/all' },
      { label: 'Categories', href: '/products/categories' },
      { label: 'Inventory', href: '/products/inventory' },
      { label: 'Pricing', href: '/products/pricing' },
    ],
  },
  {
    label: 'Settings',
    href: '/settings',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    children: [
      { label: 'General', href: '/settings/general' },
      { label: 'Security', href: '/settings/security' },
      { label: 'Notifications', href: '/settings/notifications' },
      { label: 'API Keys', href: '/settings/api-keys' },
    ],
  },
]

const meta = {
  title: 'Components/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <BrowserRouter>
        <Story />
      </BrowserRouter>
    ),
  ],
} satisfies Meta<typeof Sidebar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    items: mockNavItems,
    title: 'Symphonia',
    collapsible: true,
    defaultCollapsed: false,
  },
}

export const Collapsed: Story = {
  args: {
    items: mockNavItems,
    title: 'Symphonia',
    collapsible: true,
    defaultCollapsed: true,
  },
}

export const NoCollapse: Story = {
  args: {
    items: mockNavItems,
    title: 'Symphonia',
    collapsible: false,
    defaultCollapsed: false,
  },
}

export const WithoutIcons: Story = {
  args: {
    items: mockNavItems.map(({ icon, ...item }) => item),
    title: 'Symphonia',
    collapsible: true,
    defaultCollapsed: false,
  },
}

export const ShortTitle: Story = {
  args: {
    items: mockNavItems,
    title: 'App',
    collapsible: true,
    defaultCollapsed: false,
  },
}

export const ThreeLayerNesting: Story = {
  args: {
    items: [
      {
        label: 'Dashboard',
        href: '/dashboard',
        icon: (
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h2m14-5v5a1 1 0 01-1 1h-2m0-7V9a1 1 0 00-1-1h-2m0 0H9m0 0H7a1 1 0 00-1 1v10a1 1 0 001 1h10a1 1 0 001-1V9a1 1 0 00-1-1h-2m0 0H9" />
          </svg>
        ),
      },
      {
        label: 'Ecom',
        href: '/ecom',
        icon: (
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        ),
        children: [
          {
            label: 'Product',
            href: '/ecom/product',
            children: [
              { label: 'List', href: '/product/list' },
              { label: 'Create', href: '/product/create' },
              { label: 'Edit', href: '/product/edit' },
            ],
          },
          {
            label: 'Orders',
            href: '/ecom/orders',
            children: [
              { label: 'Pending', href: '/orders/pending' },
              { label: 'Completed', href: '/orders/completed' },
            ],
          },
        ],
      },
    ],
    title: 'Symphonia',
    collapsible: true,
    defaultCollapsed: false,
  },
}

