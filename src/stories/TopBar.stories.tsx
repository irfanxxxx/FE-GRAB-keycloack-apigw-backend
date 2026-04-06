import type { Meta, StoryObj } from '@storybook/react'
import { TopBar } from '../components/TopBar'

const meta = {
  title: 'Components/TopBar',
  component: TopBar,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof TopBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    companyName: 'Symphonia',
    storeCode: 'STORE-001',
  },
}

export const DifferentStore: Story = {
  args: {
    companyName: 'Acme Corp',
    storeCode: 'NYC-MAIN-42',
  },
}

export const LongNames: Story = {
  args: {
    companyName: 'My Very Long Company Name Inc.',
    storeCode: 'STORE-CHICAGO-DOWNTOWN-001',
  },
}
