import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { useState } from 'react'
import { DatePicker } from '../components/DatePicker'

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'date changed' },
  },
} satisfies Meta<typeof DatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: (args) => {
    const [date, setDate] = useState<Date | null>(null)
    return (
      <DatePicker
        {...args}
        selected={date}
        onChange={(d) => {
          setDate(d)
          args.onChange(d)
        }}
      />
    )
  },
  args: {
    label: 'Select Date',
    placeholder: 'Pick a date',
    onChange: fn(),
  },
}

export const WithDateTime: Story = {
  render: (args) => {
    const [date, setDate] = useState<Date | null>(null)
    return (
      <DatePicker
        {...args}
        selected={date}
        onChange={(d) => {
          setDate(d)
          args.onChange(d)
        }}
        showTimeSelect
      />
    )
  },
  args: {
    label: 'Select Date & Time',
    placeholder: 'Pick a date and time',
    onChange: fn(),
  },
}

export const WithHelper: Story = {
  render: (args) => {
    const [date, setDate] = useState<Date | null>(null)
    return (
      <DatePicker
        {...args}
        selected={date}
        onChange={(d) => {
          setDate(d)
          args.onChange(d)
        }}
      />
    )
  },
  args: {
    label: 'Appointment Date',
    placeholder: 'Pick a date',
    helperText: 'Select a date for your appointment',
    onChange: fn(),
  },
}

export const WithError: Story = {
  render: (args) => {
    const [date, setDate] = useState<Date | null>(null)
    return (
      <DatePicker
        {...args}
        selected={date}
        onChange={(d) => {
          setDate(d)
          args.onChange(d)
        }}
      />
    )
  },
  args: {
    label: 'Event Date',
    placeholder: 'Pick a date',
    error: 'Date cannot be in the past',
    onChange: fn(),
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled Date Picker',
    placeholder: 'Cannot select',
    selected: new Date(),
    onChange: fn(),
    disabled: true,
  },
}

export const WithDateRange: Story = {
  render: (args) => {
    const [date, setDate] = useState<Date | null>(null)
    const today = new Date()
    const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate())

    return (
      <DatePicker
        {...args}
        selected={date}
        onChange={(d) => {
          setDate(d)
          args.onChange(d)
        }}
        minDate={today}
        maxDate={nextMonth}
      />
    )
  },
  args: {
    label: 'Select Date (Next 30 Days)',
    placeholder: 'Pick a date',
    helperText: 'You can only select dates within the next 30 days',
    onChange: fn(),
  },
}

export const SmallSize: Story = {
  render: (args) => {
    const [date, setDate] = useState<Date | null>(null)
    return (
      <DatePicker
        {...args}
        selected={date}
        onChange={(d) => {
          setDate(d)
          args.onChange(d)
        }}
      />
    )
  },
  args: {
    label: 'Small Date Picker',
    placeholder: 'Pick a date',
    inputSize: 'sm',
    onChange: fn(),
  },
}

export const MediumSize: Story = {
  render: (args) => {
    const [date, setDate] = useState<Date | null>(null)
    return (
      <DatePicker
        {...args}
        selected={date}
        onChange={(d) => {
          setDate(d)
          args.onChange(d)
        }}
      />
    )
  },
  args: {
    label: 'Medium Date Picker',
    placeholder: 'Pick a date',
    inputSize: 'md',
    onChange: fn(),
  },
}

export const LargeSize: Story = {
  render: (args) => {
    const [date, setDate] = useState<Date | null>(null)
    return (
      <DatePicker
        {...args}
        selected={date}
        onChange={(d) => {
          setDate(d)
          args.onChange(d)
        }}
      />
    )
  },
  args: {
    label: 'Large Date Picker',
    placeholder: 'Pick a date',
    inputSize: 'lg',
    onChange: fn(),
  },
}

export const FullWidth: Story = {
  render: (args) => {
    const [date, setDate] = useState<Date | null>(null)
    return (
      <DatePicker
        {...args}
        selected={date}
        onChange={(d) => {
          setDate(d)
          args.onChange(d)
        }}
      />
    )
  },
  args: {
    label: 'Full Width Date Picker',
    placeholder: 'Pick a date',
    fullWidth: true,
    onChange: fn(),
  },
}

