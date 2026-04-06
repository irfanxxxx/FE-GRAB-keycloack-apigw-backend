import type { Meta, StoryObj } from '@storybook/react'
import { Table } from '../components/Table'

interface User {
  id: string
  name: string
  email: string
  status: 'active' | 'inactive'
  joinDate: string
}

const mockData: User[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    status: 'active',
    joinDate: '2024-01-15',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    status: 'active',
    joinDate: '2024-02-20',
  },
  {
    id: '3',
    name: 'Carol White',
    email: 'carol@example.com',
    status: 'inactive',
    joinDate: '2024-03-10',
  },
  {
    id: '4',
    name: 'David Brown',
    email: 'david@example.com',
    status: 'active',
    joinDate: '2024-01-05',
  },
  {
    id: '5',
    name: 'Eve Davis',
    email: 'eve@example.com',
    status: 'active',
    joinDate: '2024-02-28',
  },
  {
    id: '6',
    name: 'Frank Miller',
    email: 'frank@example.com',
    status: 'inactive',
    joinDate: '2024-03-22',
  },
  {
    id: '7',
    name: 'Grace Lee',
    email: 'grace@example.com',
    status: 'active',
    joinDate: '2024-04-01',
  },
  {
    id: '8',
    name: 'Henry Wilson',
    email: 'henry@example.com',
    status: 'active',
    joinDate: '2024-01-30',
  },
]

const columns = [
  {
    accessorKey: 'name' as const,
    header: 'Name',
  },
  {
    accessorKey: 'email' as const,
    header: 'Email',
  },
  {
    accessorKey: 'status' as const,
    header: 'Status',
    cell: ({ getValue }: any) => {
      const status = getValue() as string
      return (
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            status === 'active'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {status}
        </span>
      )
    },
  },
  {
    accessorKey: 'joinDate' as const,
    header: 'Join Date',
  },
]

const meta = {
  title: 'Components/Table',
  component: Table,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof Table>

export const Default: Story = {
  args: {
    data: mockData,
    columns,
    enablePagination: true,
    enableSorting: true,
  },
}

export const WithoutPagination: Story = {
  args: {
    data: mockData.slice(0, 5),
    columns,
    enablePagination: false,
    enableSorting: true,
  },
}

export const WithoutSorting: Story = {
  args: {
    data: mockData,
    columns,
    enablePagination: true,
    enableSorting: false,
  },
}

export const Empty: Story = {
  args: {
    data: [],
    columns,
    enablePagination: true,
    enableSorting: true,
  },
}

export const WithRowClick: Story = {
  args: {
    data: mockData,
    columns,
    enablePagination: true,
    enableSorting: true,
    onRowClick: (row: any) => alert(`Clicked: ${(row as User).name}`),
  },
}

