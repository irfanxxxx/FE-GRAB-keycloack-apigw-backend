import type { ColumnDef, CellContext } from '@tanstack/react-table'
import type { MasterCatDetails } from '../models/MasterCatDetails'
import { formatValue } from '../utils/responseFormatter'

export const masterCatDetailsColumns: ColumnDef<MasterCatDetails>[] = [
  {
    accessorKey: 'branchid',
    header: 'Branch ID',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },

  {
    accessorKey: 'channelid',
    header: 'Channel ID',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
    {
    accessorKey: 'subcat',
    header: 'Subcat',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
    {
    accessorKey: 'prodid',
    header: 'Product ID',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'cat',
    header: 'Cat',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'prodname',
    header: 'Product Name',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
  {
    accessorKey: 'proddesc',
    header: 'Product Description',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
    {
    accessorKey: 'urlphoto',
    header: 'Product Photo',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
    {
    accessorKey: 'specialtype',
    header: 'Special Type',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
    {
    accessorKey: 'barcode',
    header: 'Barcode',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
    {
    accessorKey: 'maxcount',
    header: 'Max Count',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
    {
    accessorKey: 'wunit',
    header: 'Weight Unit',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
   {
    accessorKey: 'wvalue',
    header: 'Weight Value',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
   {
    accessorKey: 'wcount',
    header: 'Weight Count',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
   {
    accessorKey: 'price',
    header: 'Price',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
   {
    accessorKey: 'sapstock',
    header: 'SAP Stock',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },

  {
    accessorKey: 'orderno',
    header: 'Order No',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  },
   {
    accessorKey: 'status',
    header: 'Status',
    cell: (props: CellContext<MasterCatDetails, unknown>) => (
      <span>{formatValue(props.getValue())}</span>
    ),
  }
]