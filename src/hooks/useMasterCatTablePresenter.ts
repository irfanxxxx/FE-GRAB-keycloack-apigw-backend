/**
 * PRESENTER HOOK untuk Table & Pagination Logic
 * Ikuti Pattern 3: Hook berisi semua logic, component hanya UI
 * 
 * Return value:
 * - tableData: array (data dari API)
 * - tableLoading: boolean (apakah sedang loading)
 * - tableError: string | null (error message)
 * - currentPage: number (halaman saat ini)
 * - pageSize: number (jumlah data per halaman)
 * - totalItems: number (total data)
 * - totalPages: number (total halaman)
 * - isLastPage: boolean (apakah di halaman terakhir)
 * - onPageChange: function (handle page change)
 * - onPageSizeChange: function (handle page size change)
 * - onRefresh: function (refresh data)
 */

import { useState, useEffect, useCallback } from 'react'
import uploadService from '../services/uploadServiceMasterCat2'

interface UseTablePresenterReturn {
  tableData: any[]
  tableLoading: boolean
  tableError: string | null
  currentPage: number
  pageSize: number
  totalItems: number
  totalPages: number
  isLastPage: boolean
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
  onRefresh: () => void
}

export function useMasterCatTablePresenter(): UseTablePresenterReturn {
  // ✅ State untuk table data
  const [tableData, setTableData] = useState<any[]>([])
  const [tableLoading, setTableLoading] = useState(false)
  const [tableError, setTableError] = useState<string | null>(null)

  // ✅ State untuk pagination
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)
  const [totalItems, setTotalItems] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [isLastPage, setIsLastPage] = useState(false)

  // ✅ Fetch data dari API
  const fetchTableData = useCallback(
    async (page: number = currentPage, size: number = pageSize) => {
      setTableLoading(true)
      setTableError(null)
      try {
        const response = await uploadService.getMasterCat2(page, size)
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
    },
    [currentPage, pageSize]
  )

  // ✅ Auto-fetch ketika page atau pageSize berubah
  useEffect(() => {
    fetchTableData(currentPage, pageSize)
  }, [fetchTableData])

  // ✅ Handler untuk page change
  const onPageChange = useCallback((page: number) => {
    setCurrentPage(page)
  }, [])

  // ✅ Handler untuk page size change
  const onPageSizeChange = useCallback((size: number) => {
    setPageSize(size)
    setCurrentPage(1) // Reset ke halaman 1 saat ganti page size
  }, [])

  // ✅ Handler untuk refresh data
  const onRefresh = useCallback(() => {
    fetchTableData(currentPage, pageSize)
  }, [fetchTableData, currentPage, pageSize])

  return {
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
  }
}
