import type { Meta, StoryObj } from '@storybook/react'
import { DragDropFile } from '../components/DragDropFile'

const meta = {
  title: 'Components/DragDropFile',
  component: DragDropFile,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DragDropFile>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onFileSelect: (file) => alert(`Selected: ${file.name}`),
  },
}

export const WithAccept: Story = {
  args: {
    onFileSelect: (file) => alert(`Selected: ${file.name}`),
    accept: '.pdf,.doc,.docx',
  },
}

export const Disabled: Story = {
  args: {
    onFileSelect: (file) => alert(`Selected: ${file.name}`),
    disabled: true,
  },
}

export const Loading: Story = {
  args: {
    onFileSelect: (file) => alert(`Selected: ${file.name}`),
    loading: true,
  },
}
