/**
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║ GENERIC TABLE PRESENTER HOOK                                 ║
 * ║                                                               ║
 * ║ Reusable untuk SEMUA upload pages yang butuh table & pagination║
 * ║                                                               ║
 * ║ Usage:                                                        ║
 * ║ const table = useTablePresenter(uploadService.getMasterCat2) ║
 * ║ const table = useTablePresenter(uploadService.getMasterCatDetails)║
 * ║ const table = useTablePresenter(uploadService.getMasterCatWeight)║
 * ║                                                               ║
 * ║ Keuntungan:                                                   ║
 * ║ ✅ 1 hook untuk semua upload pages                           ║
 * ║ ✅ Tidak ada code duplication                                ║
 * ║ ✅ Easy to maintain & extend                                 ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

import { useState, useEffect, useCallback } from 'react'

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

/**
 * Generic table presenter hook
 * @param fetchFn - Fungsi fetch dari service (misal: uploadService.getMasterCat2)
 * @returns Table state & handlers
 */
export function useTablePresenter(
  fetchFn: (page: number, size: number) => Promise<any>
): UseTablePresenterReturn {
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

  // ✅ Fetch data dari API menggunakan fetchFn yang di-pass
  const fetchTableData = useCallback(
    async (page: number = currentPage, size: number = pageSize) => {
      setTableLoading(true)
      setTableError(null)
      try {
        const response = await fetchFn(page, size)
        
        // Handle the API response structure: { status, errorMsg, data, paging }
        if (response && response.data && Array.isArray(response.data)) {
          setTableData(response.data)
          setTotalItems(response.paging?.total_data || response.data.length)
          setTotalPages(response.paging?.total_page || 1)
          setIsLastPage(response.paging?.page >= (response.paging?.total_page || 1) || false)
        } else if (Array.isArray(response)) {
          // Fallback untuk direct array response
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
    [currentPage, pageSize, fetchFn]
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
