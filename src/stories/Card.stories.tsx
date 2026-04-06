import type { Meta, StoryObj } from '@storybook/react'
import { Card } from '../components/Card'

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    title: 'Basic Card',
    description: 'This is a simple card component',
    children: <p>Card content goes here. It can contain any React elements.</p>,
  },
}

export const WithIcon: Story = {
  args: {
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    title: 'Feature Card',
    description: 'Cards can have icons for visual appeal',
    children: <p>Use icons to highlight the card purpose or content.</p>,
  },
}

export const WithFooter: Story = {
  args: {
    title: 'Card with Footer',
    description: 'This card has a footer section',
    children: <p>Perfect for actions like buttons or metadata.</p>,
    footer: (
      <div className="flex gap-2">
        <button className="text-sm px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700">
          Action
        </button>
        <button className="text-sm px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">
          Cancel
        </button>
      </div>
    ),
  },
}

export const Clickable: Story = {
  args: {
    title: 'Clickable Card',
    description: 'Click me to see the interaction',
    children: <p>This card responds to clicks with hover effects.</p>,
    onClick: () => alert('Card clicked!'),
  },
}

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    title: 'Elevated Card',
    description: 'Using the elevated variant',
    children: <p>This card has more shadow and prominence.</p>,
  },
}

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    title: 'Outlined Card',
    description: 'Using the outlined variant',
    children: <p>This card uses a purple outline instead of shadow.</p>,
  },
}

export const NoHover: Story = {
  args: {
    title: 'Static Card',
    description: 'No hover effects',
    children: <p>This card does not have hover interactions.</p>,
    hover: false,
  },
}

export const StatCard: Story = {
  args: {
    title: 'Revenue',
    children: (
      <div className="space-y-2">
        <p className="text-4xl font-bold text-purple-600">$12,345</p>
        <p className="text-sm text-green-600">↑ 12% from last month</p>
      </div>
    ),
  },
}

export const UserCard: Story = {
  args: {
    icon: (
      <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
        JD
      </div>
    ),
    title: 'John Doe',
    description: 'Product Manager',
    children: <p className="text-sm text-gray-600">john.doe@example.com</p>,
  },
}

