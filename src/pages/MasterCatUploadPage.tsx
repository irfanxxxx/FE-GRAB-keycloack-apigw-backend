

// import { useEffect, useState } from 'react'
import { DragDropFile } from '../components/DragDropFile.tsx'
import { ProgressBar } from '../components/ProgressBar.tsx'
import { Card } from '../components/Card.tsx'
import { Table } from '../components/Table.tsx'
import Button from '../components/Button.tsx'
import { useMasterCatPresenter } from '../hooks/useMasterCatPresenter.ts'
import type { MasterCat } from '../models/MasterCat.ts'


import { renderResponseContent } from '../utils/responseFormatter.tsx'
import { masterCatColumns } from '../columns/masterCatColumns.tsx'



export default function MasterCatUploadPage() {
   const {
        // upload
        handleFileSubmit,
        loading,
        progress,
        processing,
        error,
        success,
        uploadedFile,
        responseData,
        showUploadResponse,
        setShowUploadResponse,
    
        // delete
        deleting,
        deleteError,
        deleteSuccess,
        deleteResponse,
        showDeleteResponse,
        setShowDeleteResponse,
        onDeleteClicked,
    
        // table
        tableData,
        tableLoading,
        tableError,
        currentPage,
        pageSize,
        totalItems,
        totalPages,
        onPageChange,
        onPageSizeChange,
        onRefresh,
      } = useMasterCatPresenter()
    
      const tableColumns = masterCatColumns

  return (
    <div className="w-full min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Upload + Delete */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Upload */}
          <Card
            title="Mastercat Weight Upload"
            description="Upload a CSV file to submit master category weight data to the mastercat weight API."
            variant="elevated"
            className="shadow-xl"
          >
            <div className="space-y-6">

              <Card variant="outlined" className="p-4">
                <p className="text-sm text-gray-600 mb-4">
                  Drag a CSV file here or click the area to select a file for upload.
                </p>
                <DragDropFile
                  onFileSelect={handleFileSubmit}
                  accept=".csv"
                  disabled={loading}
                  loading={loading}
                />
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
                    <b>Error:</b> {error}
                  </p>
                </Card>
              )}

              {success && uploadedFile && (
                <Card variant="elevated" className="p-4 space-y-4">
                  {responseData && showUploadResponse && (
                    <Card variant="outlined" className="p-4">
                      <div className="flex justify-between">
                        <p className="text-sm font-semibold text-green-700">
                          API Response
                        </p>
                        <Button
                          label="Close"
                          onClick={() => setShowUploadResponse(false)}
                          variant="secondary"
                          size="small"
                        />
                      </div>

                      <div className="mt-3 text-sm text-gray-700">
                        {renderResponseContent(responseData)}
                      </div>
                    </Card>
                  )}
                </Card>
              )}

            </div>
          </Card>

          {/* Delete */}
          <Card
            title="Delete Data"
            description="Clear all mastercat weight data from the database."
            variant="outlined"
            className="shadow-lg"
          >
            <p className="text-sm text-gray-600">
              Press the button to clear the mastercat weight data from the database.
            </p>

            <div className="mt-4 space-y-4">
              <Button
                label={deleting ? 'Deleting...' : 'Delete All Data'}
                onClick={onDeleteClicked}
                disabled={deleting}
                variant="secondary"
                size="small"
              />

              {deleteSuccess && (
                <Card className="p-3 bg-green-50 border-green-200">
                  <p className="text-sm text-green-700">{deleteSuccess}</p>
                </Card>
              )}

              {deleteError && (
                <Card className="p-3 bg-red-50 border-red-200">
                  <p className="text-sm text-red-700">{deleteError}</p>
                </Card>
              )}

              {deleteResponse && showDeleteResponse && (
                <Card className="p-4">
                  <div className="flex justify-between">
                    <p className="text-sm font-semibold">Delete API Response</p>
                    <Button
                      label="Close"
                      onClick={() => setShowDeleteResponse(false)}
                      variant="secondary"
                      size="small"
                    />
                  </div>

                  <div className="mt-2">
                    {renderResponseContent(deleteResponse)}
                  </div>
                </Card>
              )}
            </div>
          </Card>
        </div>

        {/* Table */}
        <Card
          title="Mastercat2 Data"
          description="View and manage master category weight data with pagination."
          className="shadow-xl"
        >
          <div className="space-y-4">

            {/* Controls */}
            <div className="flex justify-between items-center">
              <div className="flex gap-4">
                <Button
                  label="Refresh Data"
                  onClick={onRefresh}
                  disabled={tableLoading}
                  size="small"
                />

                <select
                  value={pageSize}
                  onChange={(e) => onPageSizeChange(Number(e.target.value))}
                  className="border px-2 py-1 text-sm"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
              </div>

              <p className="text-sm text-gray-600">
                Total: {totalItems} • Page {currentPage} / {totalPages}
              </p>
            </div>

            {/* Table */}
            {tableLoading ? (
              <p>Loading...</p>
            ) : tableError ? (
              <p>Error: {tableError}</p>
            ) : tableData.length === 0 ? (
              <p>No data available</p>
            ) : (
              <Table<MasterCat>
                data={tableData}
                columns={tableColumns}
                enablePagination={false}
                enableSorting
                enableFiltering
                pageSize={pageSize}
              />
            )}

            {/* Pagination */}
            {tableData.length > 0 && totalPages > 1 && (
              <div className="flex justify-between">
                <div className="flex gap-2">
                  <Button label="First" onClick={() => onPageChange(1)} />
                  <Button label="Prev" onClick={() => onPageChange(currentPage - 1)} />
                  <Button label="Next" onClick={() => onPageChange(currentPage + 1)} />
                  <Button label="Last" onClick={() => onPageChange(totalPages)} />
                </div>

                <p className="text-sm">
                  Page {currentPage} of {totalPages}
                </p>
              </div>
            )}

          </div>
        </Card>

      </div>
    </div>
  )
}
