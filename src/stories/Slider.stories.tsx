import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { useState } from 'react'
import { Slider, RangeSlider } from '../components/Slider'

const meta = {
  title: 'Components/Slider',
  component: Slider,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'value changed' },
  },
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: (args) => {
    const [value, setValue] = useState(50)
    return (
      <Slider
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
    label: 'Volume',
    value: 50,
    min: 0,
    max: 100,
    step: 1,
    showLabel: true,
    showValue: true,
    onChange: fn(),
  },
}

export const WithoutLabels: Story = {
  render: (args) => {
    const [value, setValue] = useState(50)
    return (
      <Slider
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
    value: 50,
    min: 0,
    max: 100,
    showLabel: false,
    showValue: false,
    onChange: fn(),
  },
}

export const WithValueOnly: Story = {
  render: (args) => {
    const [value, setValue] = useState(50)
    return (
      <Slider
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
    label: 'Price Range',
    value: 50,
    min: 0,
    max: 1000,
    step: 10,
    showLabel: false,
    showValue: true,
    onChange: fn(),
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled Slider',
    value: 50,
    disabled: true,
    onChange: fn(),
  },
}

export const WithError: Story = {
  render: (args) => {
    const [value, setValue] = useState(20)
    return (
      <Slider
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
    label: 'Select a Valid Value',
    value: 20,
    error: 'Value must be between 50 and 100',
    min: 0,
    max: 100,
    onChange: fn(),
  },
}

export const WithHelperText: Story = {
  render: (args) => {
    const [value, setValue] = useState(50)
    return (
      <Slider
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
    label: 'Brightness',
    value: 50,
    min: 0,
    max: 100,
    helperText: 'Adjust the brightness level (0-100)',
    onChange: fn(),
  },
}

export const ColorBlue: Story = {
  render: (args) => {
    const [value, setValue] = useState(50)
    return (
      <Slider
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
    label: 'Blue Slider',
    value: 50,
    color: 'blue',
    onChange: fn(),
  },
}

export const ColorGreen: Story = {
  render: (args) => {
    const [value, setValue] = useState(50)
    return (
      <Slider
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
    label: 'Green Slider',
    value: 50,
    color: 'green',
    onChange: fn(),
  },
}

export const ColorRed: Story = {
  render: (args) => {
    const [value, setValue] = useState(50)
    return (
      <Slider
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
    label: 'Red Slider',
    value: 50,
    color: 'red',
    onChange: fn(),
  },
}

export const SmallSize: Story = {
  render: (args) => {
    const [value, setValue] = useState(50)
    return (
      <Slider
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
    label: 'Small Slider',
    value: 50,
    size: 'sm',
    onChange: fn(),
  },
}

export const MediumSize: Story = {
  render: (args) => {
    const [value, setValue] = useState(50)
    return (
      <Slider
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
    label: 'Medium Slider',
    value: 50,
    size: 'md',
    onChange: fn(),
  },
}

export const LargeSize: Story = {
  render: (args) => {
    const [value, setValue] = useState(50)
    return (
      <Slider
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
    label: 'Large Slider',
    value: 50,
    size: 'lg',
    onChange: fn(),
  },
}

export const PriceRange: Story = {
  render: (args) => {
    const [value, setValue] = useState(500)
    return (
      <Slider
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
    label: 'Price Range',
    value: 500,
    min: 0,
    max: 1000,
    step: 10,
    onChange: fn(),
  },
}

export const DecimalValues: Story = {
  render: (args) => {
    const [value, setValue] = useState(2.5)
    return (
      <Slider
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
    label: 'Opacity',
    value: 2.5,
    min: 0,
    max: 1,
    step: 0.1,
    onChange: fn(),
  },
}

// ============================================
// Range Slider Stories
// ============================================

export const RangeSliderBasic: Story = {
  render: (args) => {
    const [min, setMin] = useState(20)
    const [max, setMax] = useState(80)
    return (
      <RangeSlider
        {...args}
        minValue={min}
        maxValue={max}
        onChange={(m, mx) => {
          setMin(m)
          setMax(mx)
        }}
      />
    )
  },
  args: {
    label: 'Price Range',
    minValue: 20,
    maxValue: 80,
    min: 0,
    max: 100,
    onChange: fn(),
  },
}

export const RangeSliderWithoutLabels: Story = {
  render: (args) => {
    const [min, setMin] = useState(20)
    const [max, setMax] = useState(80)
    return (
      <RangeSlider
        {...args}
        minValue={min}
        maxValue={max}
        onChange={(m, mx) => {
          setMin(m)
          setMax(mx)
        }}
      />
    )
  },
  args: {
    minValue: 20,
    maxValue: 80,
    min: 0,
    max: 100,
    showLabel: false,
    showValue: false,
    onChange: fn(),
  },
}

export const RangeSliderPriceFilter: Story = {
  render: (args) => {
    const [min, setMin] = useState(100)
    const [max, setMax] = useState(500)
    return (
      <RangeSlider
        {...args}
        minValue={min}
        maxValue={max}
        onChange={(m, mx) => {
          setMin(m)
          setMax(mx)
        }}
      />
    )
  },
  args: {
    label: 'Price Filter',
    minValue: 100,
    maxValue: 500,
    min: 0,
    max: 1000,
    step: 50,
    showValue: true,
    onChange: fn(),
  },
}

export const RangeSliderDisabled: Story = {
  args: {
    label: 'Disabled Range',
    minValue: 25,
    maxValue: 75,
    min: 0,
    max: 100,
    disabled: true,
    onChange: fn(),
  },
}

export const RangeSliderWithError: Story = {
  render: (args) => {
    const [min, setMin] = useState(20)
    const [max, setMax] = useState(80)
    return (
      <RangeSlider
        {...args}
        minValue={min}
        maxValue={max}
        onChange={(m, mx) => {
          setMin(m)
          setMax(mx)
        }}
      />
    )
  },
  args: {
    label: 'Select Valid Range',
    minValue: 20,
    maxValue: 80,
    min: 0,
    max: 100,
    error: 'Min and max must be at least 30 apart',
    onChange: fn(),
  },
}

export const RangeSliderWithHelper: Story = {
  render: (args) => {
    const [min, setMin] = useState(20)
    const [max, setMax] = useState(80)
    return (
      <RangeSlider
        {...args}
        minValue={min}
        maxValue={max}
        onChange={(m, mx) => {
          setMin(m)
          setMax(mx)
        }}
      />
    )
  },
  args: {
    label: 'Age Range',
    minValue: 20,
    maxValue: 80,
    min: 0,
    max: 100,
    helperText: 'Select your preferred age range',
    onChange: fn(),
  },
}

