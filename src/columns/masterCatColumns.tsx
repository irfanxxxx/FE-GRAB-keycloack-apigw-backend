import type { ColumnDef, CellContext } from '@tanstack/react-table'
import type { MasterCat } from '../models/MasterCat'
import { formatValue } from '../utils/responseFormatter'

export const masterCatColumns: ColumnDef<MasterCat>[] = [
  {
    accessorKey: 'branchid',
    header: 'Branch ID',
    cell: (props: CellContext<MasterCat, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'cat',
    header: 'Cat',
    cell: (props: CellContext<MasterCat, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },

  {
    accessorKey: 'channelid',
    header: 'Channel ID',
    cell: (props: CellContext<MasterCat, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'catname',
    header: 'Cat Name',
    cell: (props: CellContext<MasterCat, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'orderno',
    header: 'Order No',
    cell: (props: CellContext<MasterCat, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
]