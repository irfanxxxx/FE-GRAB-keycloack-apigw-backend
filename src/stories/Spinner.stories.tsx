import type { Meta, StoryObj } from '@storybook/react'
import { Spinner } from '../components/Spinner'

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    color: {
      control: 'select',
      options: ['blue', 'green', 'red', 'purple', 'indigo', 'gray', 'current'],
    },
    variant: {
      control: 'select',
      options: ['spinner', 'dots', 'bars'],
    },
  },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

// ============================================
// Basic Spinners
// ============================================

export const Basic: Story = {
  args: {
    size: 'md',
    color: 'purple',
    variant: 'spinner',
  },
}

export const WithLabel: Story = {
  args: {
    size: 'md',
    color: 'purple',
    variant: 'spinner',
    label: 'Loading...',
  },
}

// ============================================
// Size Variants
// ============================================

export const ExtraSmall: Story = {
  args: {
    size: 'xs',
    color: 'purple',
    label: 'Extra Small',
  },
}

export const Small: Story = {
  args: {
    size: 'sm',
    color: 'purple',
    label: 'Small',
  },
}

export const Medium: Story = {
  args: {
    size: 'md',
    color: 'purple',
    label: 'Medium',
  },
}

export const Large: Story = {
  args: {
    size: 'lg',
    color: 'purple',
    label: 'Large',
  },
}

export const ExtraLarge: Story = {
  args: {
    size: 'xl',
    color: 'purple',
    label: 'Extra Large',
  },
}

// ============================================
// Color Variants
// ============================================

export const Blue: Story = {
  args: {
    size: 'lg',
    color: 'blue',
    label: 'Loading (Blue)',
  },
}

export const Green: Story = {
  args: {
    size: 'lg',
    color: 'green',
    label: 'Loading (Green)',
  },
}

export const Red: Story = {
  args: {
    size: 'lg',
    color: 'red',
    label: 'Loading (Red)',
  },
}

export const Purple: Story = {
  args: {
    size: 'lg',
    color: 'purple',
    label: 'Loading (Purple)',
  },
}

export const Indigo: Story = {
  args: {
    size: 'lg',
    color: 'indigo',
    label: 'Loading (Indigo)',
  },
}

export const Gray: Story = {
  args: {
    size: 'lg',
    color: 'gray',
    label: 'Loading (Gray)',
  },
}

// ============================================
// Spinner Variants
// ============================================

export const SpinnerVariant: Story = {
  args: {
    size: 'lg',
    color: 'purple',
    variant: 'spinner',
    label: 'Spinner Variant',
  },
}

export const DotsVariant: Story = {
  args: {
    size: 'lg',
    color: 'purple',
    variant: 'dots',
    label: 'Dots Variant',
  },
}

export const BarsVariant: Story = {
  args: {
    size: 'lg',
    color: 'purple',
    variant: 'bars',
    label: 'Bars Variant',
  },
}

// ============================================
// All Variants Grid
// ============================================

export const AllVariants: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-8">
      <div className="flex flex-col items-center">
        <Spinner size="lg" color="purple" variant="spinner" label="Spinner" />
      </div>
      <div className="flex flex-col items-center">
        <Spinner size="lg" color="purple" variant="dots" label="Dots" />
      </div>
      <div className="flex flex-col items-center">
        <Spinner size="lg" color="purple" variant="bars" label="Bars" />
      </div>
    </div>
  ),
}

// ============================================
// All Sizes Grid
// ============================================

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <Spinner size="xs" color="purple" label="XS - Extra Small" />
      <Spinner size="sm" color="purple" label="SM - Small" />
      <Spinner size="md" color="purple" label="MD - Medium" />
      <Spinner size="lg" color="purple" label="LG - Large" />
      <Spinner size="xl" color="purple" label="XL - Extra Large" />
    </div>
  ),
}

// ============================================
// All Colors Grid
// ============================================

export const AllColors: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-8">
      <Spinner size="lg" color="blue" label="Blue" />
      <Spinner size="lg" color="green" label="Green" />
      <Spinner size="lg" color="red" label="Red" />
      <Spinner size="lg" color="purple" label="Purple" />
      <Spinner size="lg" color="indigo" label="Indigo" />
      <Spinner size="lg" color="gray" label="Gray" />
    </div>
  ),
}

// ============================================
// Use Cases
// ============================================

export const LoadingOverlay: Story = {
  render: () => (
    <div className="relative w-full h-64 bg-gray-100 rounded-lg border border-gray-300 flex items-center justify-center">
      <div className="text-center">
        <Spinner size="lg" color="purple" label="Loading page..." />
        <p className="text-gray-500 text-sm mt-4">Please wait while we load your data</p>
      </div>
    </div>
  ),
}

export const InlineSpinner: Story = {
  render: () => (
    <button className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600">
      <Spinner size="sm" color="current" variant="spinner" />
      <span>Submitting...</span>
    </button>
  ),
}

export const MultipleSpinners: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 flex items-center gap-3">
        <Spinner size="sm" color="blue" variant="spinner" />
        <div>
          <p className="font-semibold text-blue-900">Uploading file...</p>
          <p className="text-sm text-blue-700">3 of 10 files</p>
        </div>
      </div>

      <div className="p-4 bg-green-50 rounded-lg border border-green-200 flex items-center gap-3">
        <Spinner size="sm" color="green" variant="dots" />
        <div>
          <p className="font-semibold text-green-900">Processing...</p>
          <p className="text-sm text-green-700">This may take a few minutes</p>
        </div>
      </div>

      <div className="p-4 bg-purple-50 rounded-lg border border-purple-200 flex items-center gap-3">
        <Spinner size="sm" color="purple" variant="bars" />
        <div>
          <p className="font-semibold text-purple-900">Saving changes...</p>
          <p className="text-sm text-purple-700">Syncing with server</p>
        </div>
      </div>
    </div>
  ),
}

export const FullPageLoader: Story = {
  render: () => (
    <div className="w-full h-96 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border border-purple-200 flex flex-col items-center justify-center gap-4">
      <Spinner size="xl" color="purple" variant="spinner" />
      <h2 className="text-xl font-semibold text-gray-900">Loading</h2>
      <p className="text-gray-600">Preparing your dashboard...</p>
      <div className="mt-4 w-64 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"
          style={{ width: '65%', animation: 'pulse 1s infinite' }}
        />
      </div>
    </div>
  ),
}

export const CardSkeleton: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[1, 2].map(i => (
        <div key={i} className="p-6 bg-white rounded-lg border border-gray-200 shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-32 h-4 bg-gray-200 rounded" />
            <Spinner size="sm" color="gray" variant="spinner" />
          </div>
          <div className="space-y-2">
            <div className="w-full h-3 bg-gray-200 rounded" />
            <div className="w-4/5 h-3 bg-gray-200 rounded" />
          </div>
        </div>
      ))}
    </div>
  ),
}

export const NoLabel: Story = {
  args: {
    size: 'md',
    color: 'purple',
  },
}

export const SmallWithLabel: Story = {
  args: {
    size: 'sm',
    color: 'indigo',
    label: 'Loading...',
  },
}

export const LargeNoLabel: Story = {
  args: {
    size: 'lg',
    color: 'green',
  },
}

