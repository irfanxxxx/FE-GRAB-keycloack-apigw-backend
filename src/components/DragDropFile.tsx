import { useRef } from 'react'

interface DragDropFileProps {
  onFileSelect: (file: File) => void
  accept?: string
  disabled?: boolean
  loading?: boolean
}

export function DragDropFile({
  onFileSelect,
  accept = '*',
  disabled = false,
  loading = false,
}: DragDropFileProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    if (!disabled && !loading) {
      containerRef.current?.classList.add('border-purple-400', 'bg-purple-50')
    }
  }

  const handleDragLeave = () => {
    containerRef.current?.classList.remove('border-purple-400', 'bg-purple-50')
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    containerRef.current?.classList.remove('border-purple-400', 'bg-purple-50')

    if (disabled || loading) return
    const file = e.dataTransfer.files[0]
    if (file) onFileSelect(file)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      onFileSelect(e.target.files[0])
    }
  }

  const handleClick = () => {
    if (!disabled && !loading) inputRef.current?.click()
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        onChange={handleInputChange}
        accept={accept}
        disabled={disabled || loading}
        className="hidden"
      />

      <div
        ref={containerRef}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`
          bg-white rounded-xl border-2 border-dashed p-4 text-center
          transition-all duration-200 shadow-sm
          ${disabled || loading ? 'opacity-50 cursor-not-allowed border-gray-300' : 'cursor-pointer hover:shadow-md border-gray-300 hover:border-purple-400'}
        `}
      >
        <svg className="mx-auto w-5 h-5 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>

        <p className="text-sm font-semibold text-gray-800">
          {loading ? 'Uploading...' : 'Upload file'}
        </p>
        <p className="text-xs text-gray-500">Click or drag file here</p>
      </div>
    </>
  )
}
