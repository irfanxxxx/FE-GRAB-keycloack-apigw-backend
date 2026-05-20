import type { ColumnDef, CellContext } from '@tanstack/react-table'
import type { GrabMartItem } from '../models/GrabMartItem'
import { formatValue } from '../utils/responseFormatter'

export const grabMartItemColumns: ColumnDef<GrabMartItem>[] = [
  {
    accessorKey: 'branchid',
    header: 'Branch ID',
    cell: (props: CellContext<GrabMartItem, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },

  {
    accessorKey: 'plu',
    header: 'PLU',
    cell: (props: CellContext<GrabMartItem, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'articleCode',
    header: 'Article Code',
    cell: (props: CellContext<GrabMartItem, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: (props: CellContext<GrabMartItem, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  }
    
]