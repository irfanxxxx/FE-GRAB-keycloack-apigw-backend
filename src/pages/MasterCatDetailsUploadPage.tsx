import { useState, useEffect, useCallback } from 'react'
import { DragDropFile } from '../components/DragDropFile'
import { ProgressBar } from '../components/ProgressBar'
import { Card } from '../components/Card'
import { Table } from '../components/Table'
import Button from '../components/Button'
import { useUploadPresenter } from '../hooks/useUploadPresenter'
import uploadService from '../services/uploadServiceMasterCatDetails'

function humanizeKey(key: string) {
  return key
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

function renderResponseValue(value: any) {
  if (value === null || value === undefined) {
    return <span className="text-gray-500">-</span>
  }

  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return <span>{String(value)}</span>
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return <span className="text-gray-500">no items</span>
    }
    return (
      <ul className="list-disc list-inside space-y-2 text-sm text-gray-600">
        {value.map((item, index) => (
          <li key={index} className="space-y-1">
            {typeof item === 'object' ? renderResponseValue(item) : String(item)}
          </li>
        ))}
      </ul>
    )
  }

  if (typeof value === 'object') {
    const entries = Object.entries(value)
    if (entries.length === 0) {
      return <span className="text-gray-500">no data</span>
    }

    return (
      <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-gray-700">
        {entries.map(([key, nestedValue]) => (
          <div key={key} className="grid gap-2 sm:grid-cols-[140px_1fr]">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {humanizeKey(key)}
            </div>
            <div className="text-sm text-gray-600">{renderResponseValue(nestedValue)}</div>
          </div>
        ))}
      </div>
    )
  }

  return <span>{String(value)}</span>
}

function renderResponseContent(responseData: any) {
  if (typeof responseData === 'string') {
    return <p className="text-sm text-gray-700">{responseData}</p>
  }

  if (responseData === null || typeof responseData !== 'object') {
    return <p className="text-sm text-gray-700">{String(responseData)}</p>
  }

  const entries = Object.entries(responseData)
  if (entries.length === 0) {
    return <p className="text-sm text-gray-700">no response data.</p>
  }

  return (
    <div className="space-y-4">
      {entries.map(([key, value]) => (
        <div key={key} className="grid gap-2 sm:grid-cols-[150px_1fr]">
          <div className="text-sm font-medium text-gray-700">{humanizeKey(key)}</div>
          <div className="text-sm text-gray-600">{renderResponseValue(value)}</div>
        </div>
      ))}
    </div>
  )
}
//perbaikan

export default function MasterCatUploadPage() {
  const { progress, loading, processing, error, success, uploadedFile, responseData, onFileSubmit, reset } =
    useUploadPresenter({ uploadFn: uploadService.uploadMasterCatFile })
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [deleteSuccess, setDeleteSuccess] = useState<string | null>(null)
  const [deleteResponse, setDeleteResponse] = useState<any | null>(null)
  const [showUploadResponse, setShowUploadResponse] = useState(true)
  const [showDeleteResponse, setShowDeleteResponse] = useState(true)

  // Table states
  const [tableData, setTableData] = useState<any[]>([])
  const [tableLoading, setTableLoading] = useState(false)
  const [tableError, setTableError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)
  const [totalItems, setTotalItems] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [isLastPage, setIsLastPage] = useState(false)

  const handleFileSubmit = async (file: File) => {
    setShowUploadResponse(true)
    await onFileSubmit(file)
  }

  const handleDeleteData = async () => {
    setShowDeleteResponse(true)
    setDeleteError(null)
    setDeleteSuccess(null)
    setDeleteResponse(null)
    setDeleting(true)

    try {
      const result = await uploadService.deleteMaster()
      setDeleteResponse(result)
      setDeleteSuccess(
        typeof result === 'string'
          ? result
          : result?.message || 'Mastercat successfully deleted.'
      )
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Failed to delete mastercat details.')
    } finally {
      setDeleting(false)
    }
  }

  // Fetch table data
  const fetchTableData = useCallback(async (page: number = currentPage, size: number = pageSize) => {
    setTableLoading(true)
    setTableError(null)
    try {
      const response = await uploadService.getMasterCatDetails(page, size)
      // Handle the new API response structure: { status, errorMsg, data, paging }
      if (response && response.data && Array.isArray(response.data)) {
        setTableData(response.data)
        setTotalItems(response.paging?.total_data || response.data.length)
        setTotalPages(response.paging?.total_page || 1)
        setIsLastPage(response.paging?.page >= (response.paging?.total_page || 1) || false)
      } else if (Array.isArray(response)) {
        // Fallback for direct array response
        setTableData(response)
        setTotalItems(response.length)
        setTotalPages(1)
        setIsLastPage(true)
      } else {
        setTableData([])
        setTotalItems(0)
        setTotalPages(0)
        setIsLastPage(true)
      }
    } catch (err) {
      setTableError(err instanceof Error ? err.message : 'Failed to load data.')
      setTableData([])
      setTotalItems(0)
      setTotalPages(0)
      setIsLastPage(true)
    } finally {
      setTableLoading(false)
    }
  }, [currentPage, pageSize])

  useEffect(() => {
    fetchTableData(currentPage, pageSize)
  }, [fetchTableData])

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page)
  }, [])

  const handlePageSizeChange = useCallback((size: number) => {
    setPageSize(size)
    setCurrentPage(1) // Reset to first page when changing page size
    // fetchTableData will be called automatically due to useEffect dependency
  }, [])

  
  

  const tableColumns: any[] = [
    {
      accessorKey: 'branchid',
      header: 'Branch ID',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
     {
      accessorKey: 'channelid',
      header: 'channelid',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    {
      accessorKey: 'subcat',
      header: 'Subcat',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    {
      accessorKey: 'prodid',
      header: 'Prodid',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    
    {
      accessorKey: 'cat',
      header: 'Cat',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    
    {
      accessorKey: 'prodname',
      header: 'Product Name',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
     {
      accessorKey: 'proddesc',
      header: 'Product Description',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    {
      accessorKey: 'urlphoto',
      header: 'URL Photo',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    {
      accessorKey: 'specialtype',
      header: 'Special Type',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    {
      accessorKey: 'barcode',
      header: 'Barcode',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    {
      accessorKey: 'maxcount',
      header: 'Max Count',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    {
      accessorKey: 'wunit',
      header: 'Weight Unit',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    {
      accessorKey: 'wvalue',
      header: 'Weight Value',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    {
      accessorKey: 'wcount',
      header: 'Weight Count',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    {
      accessorKey: 'sapstock',
      header: 'SAP Stock',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    {
      accessorKey: 'price',
      header: 'Price',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    {
      accessorKey: 'orderno',
      header: 'Order No',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
      },
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (props: any) => {
        const value = props.getValue()
        return <span>{value || '-'}</span>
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
            title="Mastercat details Upload"
            description="Upload a CSV file to submit master details category data to the master details API."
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
                  onClick={handleDeleteData}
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
          description="View and manage mastercat details data with pagination."
          variant="elevated"
          className="shadow-xl"
        >
          <div className="space-y-4">
            {/* Table Controls */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex items-center gap-4">
                <Button
                  label="Refresh Data"
                  onClick={() => fetchTableData()}
                  disabled={tableLoading}
                  variant="secondary"
                  size="small"
                />
                <div className="flex items-center gap-2">
                  <label htmlFor="pageSize" className="text-sm text-gray-600">Page Size:</label>
                  <select
                    id="pageSize"
                    value={pageSize}
                    onChange={(e) => handlePageSizeChange(Number(e.target.value))}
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
                  onClick={() => fetchTableData()}
                  variant="secondary"
                  size="small"
                  className="mt-2"
                />
              </Card>
            ) : tableData.length === 0 ? (
              <Card variant="outlined" className="p-8">
                <div className="text-center text-gray-500">
                  <p>No data available</p>
                  <Button
                    label="Load Data"
                    onClick={() => fetchTableData()}
                    variant="primary"
                    size="small"
                    className="mt-2"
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
                    onClick={() => handlePageChange(1)}
                    disabled={currentPage === 1 || tableLoading}
                    variant="secondary"
                    size="small"
                  />
                  <Button
                    label="Previous"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1 || tableLoading}
                    variant="secondary"
                    size="small"
                  />
                  <Button
                    label="Next"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={isLastPage || tableLoading}
                    variant="secondary"
                    size="small"
                  />
                  <Button
                    label="Last"
                    onClick={() => handlePageChange(totalPages)}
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
