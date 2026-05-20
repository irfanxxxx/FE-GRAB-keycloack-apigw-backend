import type { ColumnDef, CellContext } from '@tanstack/react-table'
import type { MasterCatWeight } from '../models/MasterCatWeight'
import { formatValue } from '../utils/responseFormatter'

export const masterCatWeightColumns: ColumnDef<MasterCatWeight>[] = [
  {
    accessorKey: 'branchid',
    header: 'Branch ID',
    cell: (props: CellContext<MasterCatWeight, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },

  {
    accessorKey: 'channelid',
    header: 'Channel ID',
    cell: (props: CellContext<MasterCatWeight, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'subcat',
    header: 'Subcat',
    cell: (props: CellContext<MasterCatWeight, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'prodid',
    header: 'Product ID',
    cell: (props: CellContext<MasterCatWeight, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
    {
    accessorKey: 'cat',
    header: 'Category',
    cell: (props: CellContext<MasterCatWeight, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'barcode',
    header: 'Barcode',
    cell: (props: CellContext<MasterCatWeight, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'productname',
    header: 'Product Name',
    cell: (props: CellContext<MasterCatWeight, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'maxcount',
    header: 'Max Count',
    cell: (props: CellContext<MasterCatWeight, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'wunit',
    header: 'Weight Unit',
    cell: (props: CellContext<MasterCatWeight, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'wvalue',
    header: 'Weight Value',
    cell: (props: CellContext<MasterCatWeight, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'wcount',
    header: 'Weight Count',
    cell: (props: CellContext<MasterCatWeight, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  }
]