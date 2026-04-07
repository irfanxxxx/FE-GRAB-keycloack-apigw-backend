import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { useState } from 'react'
import { Combobox } from '../components/Combobox'

const meta = {
  title: 'Components/Combobox',
  component: Combobox,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'option selected' },
    onSearch: { action: 'search term changed' },
  },
} satisfies Meta<typeof Combobox>

export default meta
type Story = StoryObj<typeof meta>

const defaultOptions = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'csharp', label: 'C#' },
  { value: 'php', label: 'PHP' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'go', label: 'Go' },
]

export const Basic: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <Combobox
        {...args}
        value={value}
        onChange={(v) => {
          setValue(v)
          args.onChange(v)
        }}
      />
    )
  },
  args: {
    label: 'Select a Programming Language',
    placeholder: 'Search or select...',
    options: defaultOptions,
    onChange: fn(),
    onSearch: fn(),
  },
}

export const WithHelper: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <Combobox
        {...args}
        value={value}
        onChange={(v) => {
          setValue(v)
          args.onChange(v)
        }}
      />
    )
  },
  args: {
    label: 'Choose Language',
    placeholder: 'Start typing to search...',
    options: defaultOptions,
    helperText: 'Select your preferred programming language',
    onChange: fn(),
    onSearch: fn(),
  },
}

export const WithError: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <Combobox
        {...args}
        value={value}
        onChange={(v) => {
          setValue(v)
          args.onChange(v)
        }}
      />
    )
  },
  args: {
    label: 'Select Language',
    placeholder: 'Search or select...',
    options: defaultOptions,
    error: 'Please select a language',
    onChange: fn(),
    onSearch: fn(),
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled Combobox',
    placeholder: 'Cannot type or select',
    options: defaultOptions,
    disabled: true,
    value: 'javascript',
    onChange: fn(),
    onSearch: fn(),
  },
}

export const Clearable: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>('javascript')
    return (
      <Combobox
        {...args}
        value={value}
        onChange={(v) => {
          setValue(v)
          args.onChange(v)
        }}
      />
    )
  },
  args: {
    label: 'Clearable Combobox',
    placeholder: 'Search or select...',
    options: defaultOptions,
    clearable: true,
    value: 'javascript',
    onChange: fn(),
    onSearch: fn(),
  },
}

export const Creatable: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <Combobox
        {...args}
        value={value}
        onChange={(v) => {
          setValue(v)
          args.onChange(v)
        }}
      />
    )
  },
  args: {
    label: 'Create or Select Language',
    placeholder: 'Search, select, or create...',
    options: defaultOptions,
    creatable: true,
    onChange: fn(),
    onSearch: fn(),
  },
}

export const WithLoading: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <Combobox
        {...args}
        value={value}
        onChange={(v) => {
          setValue(v)
          args.onChange(v)
        }}
      />
    )
  },
  args: {
    label: 'Searching Languages...',
    placeholder: 'Loading...',
    options: defaultOptions,
    isLoading: true,
    onChange: fn(),
    onSearch: fn(),
  },
}

export const WithDisabledOptions: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    const optionsWithDisabled = [
      { value: 'javascript', label: 'JavaScript' },
      { value: 'typescript', label: 'TypeScript', disabled: true },
      { value: 'python', label: 'Python' },
      { value: 'java', label: 'Java', disabled: true },
      { value: 'csharp', label: 'C#' },
    ]
    return (
      <Combobox
        {...args}
        options={optionsWithDisabled}
        value={value}
        onChange={(v) => {
          setValue(v)
          args.onChange(v)
        }}
      />
    )
  },
  args: {
    label: 'Languages (Some Unavailable)',
    placeholder: 'Search or select...',
    options: defaultOptions,
    onChange: fn(),
    onSearch: fn(),
  },
}

export const SmallSize: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <Combobox
        {...args}
        value={value}
        onChange={(v) => {
          setValue(v)
          args.onChange(v)
        }}
      />
    )
  },
  args: {
    label: 'Small Combobox',
    placeholder: 'Search...',
    options: defaultOptions,
    inputSize: 'sm',
    onChange: fn(),
    onSearch: fn(),
  },
}

export const MediumSize: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <Combobox
        {...args}
        value={value}
        onChange={(v) => {
          setValue(v)
          args.onChange(v)
        }}
      />
    )
  },
  args: {
    label: 'Medium Combobox',
    placeholder: 'Search or select...',
    options: defaultOptions,
    inputSize: 'md',
    onChange: fn(),
    onSearch: fn(),
  },
}

export const LargeSize: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <Combobox
        {...args}
        value={value}
        onChange={(v) => {
          setValue(v)
          args.onChange(v)
        }}
      />
    )
  },
  args: {
    label: 'Large Combobox',
    placeholder: 'Search or select...',
    options: defaultOptions,
    inputSize: 'lg',
    onChange: fn(),
    onSearch: fn(),
  },
}

export const FullWidth: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <Combobox
        {...args}
        value={value}
        onChange={(v) => {
          setValue(v)
          args.onChange(v)
        }}
      />
    )
  },
  args: {
    label: 'Full Width Combobox',
    placeholder: 'Search or select...',
    options: defaultOptions,
    fullWidth: true,
    onChange: fn(),
    onSearch: fn(),
  },
}

export const CreatableAndClearable: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>('javascript')
    return (
      <Combobox
        {...args}
        value={value}
        onChange={(v) => {
          setValue(v)
          args.onChange(v)
        }}
      />
    )
  },
  args: {
    label: 'Advanced Combobox',
    placeholder: 'Search, create, or clear...',
    options: defaultOptions,
    clearable: true,
    creatable: true,
    value: 'javascript',
    onChange: fn(),
    onSearch: fn(),
  },
}

