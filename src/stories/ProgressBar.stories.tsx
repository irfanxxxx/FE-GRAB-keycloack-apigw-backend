import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { ProgressBar } from '../components/ProgressBar'

const meta = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProgressBar>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    label: 'Download Progress',
    value: 65,
    showLabel: true,
    showPercentage: true,
  },
}

export const WithoutLabels: Story = {
  args: {
    value: 45,
    showLabel: false,
    showPercentage: false,
  },
}

export const WithPercentageOnly: Story = {
  args: {
    value: 75,
    showLabel: false,
    showPercentage: true,
  },
}

export const Complete: Story = {
  args: {
    label: 'Task Complete',
    value: 100,
    color: 'green',
  },
}

export const Empty: Story = {
  args: {
    label: 'Not Started',
    value: 0,
  },
}

export const ColorBlue: Story = {
  args: {
    label: 'Blue Progress',
    value: 60,
    color: 'blue',
  },
}

export const ColorGreen: Story = {
  args: {
    label: 'Green Progress',
    value: 80,
    color: 'green',
  },
}

export const ColorRed: Story = {
  args: {
    label: 'Red Progress',
    value: 40,
    color: 'red',
  },
}

export const ColorYellow: Story = {
  args: {
    label: 'Yellow Progress',
    value: 50,
    color: 'yellow',
  },
}

export const ColorPurple: Story = {
  args: {
    label: 'Purple Progress',
    value: 70,
    color: 'purple',
  },
}

export const ColorIndigo: Story = {
  args: {
    label: 'Indigo Progress',
    value: 55,
    color: 'indigo',
  },
}

export const SmallSize: Story = {
  args: {
    label: 'Small Progress',
    value: 60,
    size: 'sm',
  },
}

export const MediumSize: Story = {
  args: {
    label: 'Medium Progress',
    value: 60,
    size: 'md',
  },
}

export const LargeSize: Story = {
  args: {
    label: 'Large Progress',
    value: 60,
    size: 'lg',
  },
}

export const Striped: Story = {
  args: {
    label: 'Striped Progress',
    value: 65,
    striped: true,
    size: 'lg',
  },
}

export const Animated: Story = {
  args: {
    label: 'Animated Progress',
    value: 50,
    animated: true,
    size: 'lg',
  },
}

export const StripedAndAnimated: Story = {
  args: {
    label: 'Striped & Animated',
    value: 70,
    striped: true,
    animated: true,
    size: 'lg',
  },
}

export const WithHelperText: Story = {
  args: {
    label: 'Upload Progress',
    value: 65,
    helperText: 'Uploading file... 65 of 100 MB',
  },
}

export const MultipleProgresses: Story = {
  render: () => (
    <div className="space-y-4">
      <ProgressBar label="Task 1" value={100} color="green" />
      <ProgressBar label="Task 2" value={75} color="blue" />
      <ProgressBar label="Task 3" value={50} color="yellow" />
      <ProgressBar label="Task 4" value={25} color="red" />
    </div>
  ),
  args: {
    value: 0,
  },
}

export const ProgressAnimation: Story = {
  render: () => {
    const [progress, setProgress] = useState(0)

    const handleStart = () => {
      let value = 0
      const interval = setInterval(() => {
        value += Math.random() * 30
        if (value >= 100) {
          setProgress(100)
          clearInterval(interval)
        } else {
          setProgress(value)
        }
      }, 500)
    }

    return (
      <div className="space-y-4">
        <ProgressBar
          label="Simulated Download"
          value={progress}
          animated={progress < 100}
          striped={progress < 100}
          color={progress === 100 ? 'green' : 'blue'}
          size="lg"
        />
        <button
          onClick={handleStart}
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
        >
          Start
        </button>
        <button
          onClick={() => setProgress(0)}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Reset
        </button>
      </div>
    )
  },
  args: {
    value: 0,
  },
}

export const StepProgress: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold mb-2">Step 1: Personal Info</h3>
        <ProgressBar value={100} color="green" size="md" />
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Step 2: Address</h3>
        <ProgressBar value={100} color="green" size="md" />
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Step 3: Payment</h3>
        <ProgressBar value={60} color="blue" size="md" />
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Step 4: Confirmation</h3>
        <ProgressBar value={0} color="indigo" size="md" />
      </div>
    </div>
  ),
  args: {
    value: 0,
  },
}

