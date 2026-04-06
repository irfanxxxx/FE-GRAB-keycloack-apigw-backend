import { DragDropFile } from '../components/DragDropFile'
import { useUploadPresenter } from '../hooks/useUploadPresenter'

export default function UploadPage() {
  const { progress, loading, error, success, uploadedFile, onFileSubmit, reset } =
    useUploadPresenter()

  return (
    <div className="w-full min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow p-8 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Upload File</h1>
            <p className="text-gray-600 mt-2">Drag and drop your file or click to select</p>
          </div>

          {/* Drag Drop Component */}
          <DragDropFile
            onFileSelect={onFileSubmit}
            accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.png,.gif"
            disabled={loading}
            loading={loading}
          />

          {/* Progress Bar */}
          {loading && progress > 0 && (
            <div className="space-y-2">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-center text-gray-600">{progress}% uploaded</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-sm text-red-700">
                <span className="font-semibold">Error:</span> {error}
              </p>
            </div>
          )}

          {/* Success Message */}
          {success && uploadedFile && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-green-700">Upload successful!</p>
                <p className="text-sm text-green-600 mt-1">File: {uploadedFile}</p>
              </div>
              <button
                onClick={reset}
                className="text-sm font-medium text-green-600 hover:text-green-700 transition-colors"
              >
                Upload another
              </button>
            </div>
          )}

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-700">
              <span className="font-semibold">Supported formats:</span> PDF, DOC, DOCX, XLS, XLSX,
              JPG, PNG, GIF
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

