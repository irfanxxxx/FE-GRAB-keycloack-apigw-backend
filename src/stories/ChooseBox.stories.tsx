import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { useState } from 'react'
import { ChooseBox } from '../components/ChooseBox'

const meta = {
  title: 'Components/ChooseBox',
  component: ChooseBox,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'option selected' },
  },
} satisfies Meta<typeof ChooseBox>

export default meta
type Story = StoryObj<typeof meta>

const defaultOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'orange', label: 'Orange' },
  { value: 'grape', label: 'Grape' },
  { value: 'mango', label: 'Mango' },
]

export const Basic: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <ChooseBox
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
    label: 'Select a Fruit',
    placeholder: 'Choose an option',
    options: defaultOptions,
    onChange: fn(),
  },
}

export const WithHelper: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <ChooseBox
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
    label: 'Select a Fruit',
    placeholder: 'Choose a fruit',
    options: defaultOptions,
    helperText: 'Pick your favorite fruit from the list',
    onChange: fn(),
  },
}

export const WithError: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <ChooseBox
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
    label: 'Select a Fruit',
    placeholder: 'Choose an option',
    options: defaultOptions,
    error: 'This field is required',
    onChange: fn(),
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled ChooseBox',
    placeholder: 'Cannot select',
    options: defaultOptions,
    disabled: true,
    value: 'apple',
    onChange: fn(),
  },
}

export const Searchable: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <ChooseBox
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
    label: 'Searchable Fruit',
    placeholder: 'Search and select',
    options: defaultOptions,
    searchable: true,
    onChange: fn(),
  },
}

export const Clearable: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>('apple')
    return (
      <ChooseBox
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
    label: 'Clearable ChooseBox',
    placeholder: 'Choose an option',
    options: defaultOptions,
    clearable: true,
    value: 'apple',
    onChange: fn(),
  },
}

export const WithDisabledOptions: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    const optionsWithDisabled = [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana', disabled: true },
      { value: 'orange', label: 'Orange' },
      { value: 'grape', label: 'Grape', disabled: true },
      { value: 'mango', label: 'Mango' },
    ]
    return (
      <ChooseBox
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
    label: 'Fruits (Some Disabled)',
    placeholder: 'Choose an option',
    options: defaultOptions,
    onChange: fn(),
  },
}

export const SmallSize: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <ChooseBox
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
    label: 'Small ChooseBox',
    placeholder: 'Small size',
    options: defaultOptions,
    inputSize: 'sm',
    onChange: fn(),
  },
}

export const MediumSize: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <ChooseBox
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
    label: 'Medium ChooseBox',
    placeholder: 'Medium size',
    options: defaultOptions,
    inputSize: 'md',
    onChange: fn(),
  },
}

export const LargeSize: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <ChooseBox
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
    label: 'Large ChooseBox',
    placeholder: 'Large size',
    options: defaultOptions,
    inputSize: 'lg',
    onChange: fn(),
  },
}

export const FullWidth: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>(null)
    return (
      <ChooseBox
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
    label: 'Full Width ChooseBox',
    placeholder: 'Full width',
    options: defaultOptions,
    fullWidth: true,
    onChange: fn(),
  },
}

export const SearchableAndClearable: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | number | null>('apple')
    return (
      <ChooseBox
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
    label: 'Searchable and Clearable',
    placeholder: 'Search or clear',
    options: defaultOptions,
    searchable: true,
    clearable: true,
    value: 'apple',
    onChange: fn(),
  },
}

