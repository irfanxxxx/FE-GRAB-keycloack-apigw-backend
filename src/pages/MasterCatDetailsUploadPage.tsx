

import { useState } from 'react'
import { DragDropFile } from '../components/DragDropFile'
import { ProgressBar } from '../components/ProgressBar'
import { Card } from '../components/Card'
import { Table } from '../components/Table'
import Button from '../components/Button'

// Import Presenter Hooks (semua logic di sini)
import { useUploadPresenter } from '../hooks/useUploadPresenter'
import { useDeletePresenter } from '../hooks/useDeletePresenterGeneric'
import { useTablePresenter } from '../hooks/useTablePresenter'

//  Import Utility untuk formatting
import { renderResponseContent } from '../utils/responseFormatter.tsx'
import { formatValue } from '../utils/responseFormatter.tsx'

//  Import Service
import uploadService from '../services/uploadServiceMasterCatDetails.ts'


export default function MasterCatDetailsUploadPage() {
  //  Upload Logic - dari useUploadPresenter hook
  const { 
    progress, 
    loading, 
    processing, 
    error, 
    success, 
    uploadedFile, 
    responseData, 
    onFileSubmit 
  } = useUploadPresenter({ uploadFn: uploadService.uploadMasterCatFile })

  //  Delete Logic - dari useDeletePresenter hook (generic)
  const {
    deleting,
    deleteError,
    deleteSuccess,
    deleteResponse,
    showDeleteResponse,
    onDeleteClicked,
    setShowDeleteResponse,
  } = useDeletePresenter(uploadService.deleteMaster)

  //  Table & Pagination Logic - dari useTablePresenter hook (generic)
  const {
    tableData,
    tableLoading,
    tableError,
    currentPage,
    pageSize,
    totalItems,
    totalPages,
    isLastPage,
    onPageChange,
    onPageSizeChange,
    onRefresh,
  } = useTablePresenter(uploadService.getMasterCatDetails)

  //  Local UI state (hanya untuk visibility toggle)
  const [showUploadResponse, setShowUploadResponse] = useState(true)

  
  //  Handler untuk file upload
  const handleFileSubmit = async (file: File) => {
    setShowUploadResponse(true)
    await onFileSubmit(file)
  }

  //  Table columns configuration
  const tableColumns: any[] = [
    {
      accessorKey: 'branchid',
      header: 'Branch ID',
      cell: (props: any) => {
         return <span>{formatValue(props.getValue())}</span>
      },
    },
     {
      accessorKey: 'channelid',
      header: 'channelid',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    {
      accessorKey: 'subcat',
      header: 'Subcat',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    {
      accessorKey: 'prodid',
      header: 'Prodid',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    
    {
      accessorKey: 'cat',
      header: 'Cat',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    
    {
      accessorKey: 'prodname',
      header: 'Product Name',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
     {
      accessorKey: 'proddesc',
      header: 'Product Description',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    {
      accessorKey: 'urlphoto',
      header: 'URL Photo',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    {
      accessorKey: 'specialtype',
      header: 'Special Type',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    {
      accessorKey: 'barcode',
      header: 'Barcode',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    {
      accessorKey: 'maxcount',
      header: 'Max Count',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    {
      accessorKey: 'wunit',
      header: 'Weight Unit',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    {
      accessorKey: 'wvalue',
      header: 'Weight Value',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    {
      accessorKey: 'wcount',
      header: 'Weight Count',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    {
      accessorKey: 'sapstock',
      header: 'SAP Stock',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    {
      accessorKey: 'price',
      header: 'Price',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    {
      accessorKey: 'orderno',
      header: 'Order No',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (props: any) => {
        return <span>{formatValue(props.getValue())}</span>
      },
    },
  ]

  return (
    <div className="w-full min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Upload and Delete Section - Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Section */}
          <Card
            title="Mastercat2 Upload"
            description="Upload a CSV file to submit master category data to the mastercat2 API."
            variant="elevated"
            className="shadow-xl"
          >
            <div className="space-y-6">
              <Card variant="outlined" className="p-4">
                <div className="space-y-4">
                  <p className="text-sm text-gray-600">
                    Drag a CSV file here or click the area to select a file for upload.
                  </p>
                  <DragDropFile
                    onFileSelect={handleFileSubmit}
                    accept=".csv"
                    disabled={loading}
                    loading={loading}
                  />
                </div>
              </Card>

              {loading && progress > 0 && (
                <Card variant="outlined" className="p-4">
                  <ProgressBar
                    label="Upload progress"
                    value={progress}
                    showPercentage={progress < 100}
                    animated
                    striped
                    color="purple"
                    helperText={
                      processing
                        ? 'Uploading..., waiting for server response...'
                        : 'Uploading file...'
                    }
                  />
                </Card>
              )}

              {error && (
                <Card variant="outlined" className="border-red-200 bg-red-50 p-4">
                  <p className="text-sm text-red-700">
                    <span className="font-semibold">Error:</span> {error}
                  </p>
                </Card>
              )}

              {success && uploadedFile && (
                <Card variant="elevated" className="space-y-5 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-green-700">Upload successful!</p>
                      <p className="text-sm text-green-600 mt-1">File name: {uploadedFile}</p>
                    </div>
                  </div>

                  {responseData && showUploadResponse && (
                    <Card variant="outlined" className="p-4">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="text-sm font-semibold text-green-700">API Response</p>
                          <p className="text-sm text-gray-600 mt-1">
                            Summary of the upload result and server response.
                          </p>
                        </div>
                        <Button
                          label="Close"
                          onClick={() => setShowUploadResponse(false)}
                          variant="secondary"
                          size="small"
                        />
                      </div>
                      <div className="mt-4 text-sm text-gray-700">
                        {renderResponseContent(responseData)}
                      </div>
                    </Card>
                  )}
                </Card>
              )}
            </div>
          </Card>

          {/* Delete Section */}
          <Card
            title="Delete Data"
            description="Clear all mastercat details data from the database."
            variant="outlined"
            className="shadow-lg"
          >
            <div className="space-y-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-gray-600">
                    Press the button to clear the mastercat details data from the database.
                  </p>
                  <Button
                    label={deleting ? 'Deleting...' : 'Delete All Data'}
                    onClick={onDeleteClicked}
                    disabled={deleting}
                    variant="secondary"
                    size="small"
                  />
                </div>
              </div>

              {deleteSuccess && (
                <Card variant="outlined" className="border-green-200 bg-green-50 p-4">
                  <p className="text-sm text-green-700">{deleteSuccess}</p>
                </Card>
              )}

              {deleteError && (
                <Card variant="outlined" className="border-red-200 bg-red-50 p-4">
                  <p className="text-sm text-red-700">{deleteError}</p>
                </Card>
              )}

              {deleteResponse && showDeleteResponse && (
                <Card variant="outlined" className="p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-green-700">Delete API Response</p>
                    </div>
                    <Button
                      label="Close"
                      onClick={() => setShowDeleteResponse(false)}
                      variant="secondary"
                      size="small"
                    />
                  </div>
                  <div className="mt-4 text-sm text-gray-700">
                    {renderResponseContent(deleteResponse)}
                  </div>
                </Card>
              )}
            </div>
          </Card>
        </div>

        {/* Data Table Section - Full Width */}
        <Card
          title="Mastercat Details Data"
          description="View and manage master category details data with pagination."
          variant="elevated"
          className="shadow-xl"
        >
          <div className="space-y-4">
            {/* Table Controls */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex items-center gap-4">
                <Button
                  label="Refresh Data"
                  onClick={onRefresh}
                  disabled={tableLoading}
                  variant="secondary"
                  size="small"
                />
                <div className="flex items-center gap-2">
                  <label htmlFor="pageSize" className="text-sm text-gray-600">Page Size:</label>
                  <select
                    id="pageSize"
                    value={pageSize}
                    onChange={(e) => onPageSizeChange(Number(e.target.value))}
                    className="px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                  </select>
                </div>
              </div>
              <div className="text-sm text-gray-600">
                Total: {totalItems} items • Page {currentPage} of {totalPages}
              </div>
            </div>

            {/* Table */}
            {tableLoading ? (
              <Card variant="outlined" className="p-8">
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                  <span className="ml-2 text-gray-600">Loading data...</span>
                </div>
              </Card>
            ) : tableError ? (
              <Card variant="outlined" className="border-red-200 bg-red-50 p-4">
                <p className="text-sm text-red-700">
                  <span className="font-semibold">Error:</span> {tableError}
                </p>
                <Button
                  label="Retry"
                  onClick={onRefresh}
                  variant="secondary"
                  size="small"
                />
              </Card>
            ) : tableData.length === 0 ? (
              <Card variant="outlined" className="p-8">
                <div className="text-center text-gray-500">
                  <p>No data available</p>
                  <Button
                    label="Load Data"
                    onClick={onRefresh}
                    variant="primary"
                    size="small"
                  />
                </div>
              </Card>
            ) : (
              <Table<any>
                data={tableData}
                columns={tableColumns}
                enablePagination={false} // We'll handle pagination manually
                enableSorting={true}
                enableFiltering={true}
                pageSize={pageSize}
                className="shadow-sm"
              />
            )}

            {/* Manual Pagination */}
            {tableData.length > 0 && totalPages > 1 && (
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Button
                    label="First"
                    onClick={() => onPageChange(1)}
                    disabled={currentPage === 1 || tableLoading}
                    variant="secondary"
                    size="small"
                  />
                  <Button
                    label="Previous"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1 || tableLoading}
                    variant="secondary"
                    size="small"
                  />
                  <Button
                    label="Next"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={isLastPage || tableLoading}
                    variant="secondary"
                    size="small"
                  />
                  <Button
                    label="Last"
                    onClick={() => onPageChange(totalPages)}
                    disabled={isLastPage || tableLoading}
                    variant="secondary"
                    size="small"
                  />
                </div>
                <div className="text-sm text-gray-600">
                  Page {currentPage} of {totalPages}
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
