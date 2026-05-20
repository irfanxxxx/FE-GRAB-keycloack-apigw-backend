import type { ColumnDef, CellContext } from '@tanstack/react-table'
import type { MasterCat2 } from '../models/MasterCat2'
import { formatValue } from '../utils/responseFormatter'

export const masterCat2Columns: ColumnDef<MasterCat2>[] = [
  {
    accessorKey: 'branchid',
    header: 'Branch ID',
    cell: (props: CellContext<MasterCat2, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'cat',
    header: 'Cat',
    cell: (props: CellContext<MasterCat2, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'subcat',
    header: 'Subcat',
    cell: (props: CellContext<MasterCat2, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'channelid',
    header: 'Channel ID',
    cell: (props: CellContext<MasterCat2, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'subcatname',
    header: 'Subcat Name',
    cell: (props: CellContext<MasterCat2, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'orderno',
    header: 'Order No',
    cell: (props: CellContext<MasterCat2, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
]