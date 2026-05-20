import type { ColumnDef, CellContext } from '@tanstack/react-table'
import type { HappyFresh } from '../models/HappyFresh'
import { formatValue } from '../utils/responseFormatter'

export const happyFreshColumns: ColumnDef<HappyFresh>[] = [
  {
    accessorKey: 'branchid',
    header: 'Branch ID',
    cell: (props: CellContext<HappyFresh, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'article',
    header: 'Article',
    cell: (props: CellContext<HappyFresh, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'barcode',
    header: 'Barcode',
    cell: (props: CellContext<HappyFresh, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'category',
    header: 'Category',
    cell: (props: CellContext<HappyFresh, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'subcategory',
    header: 'Subcategory',
    cell: (props: CellContext<HappyFresh, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  }
]