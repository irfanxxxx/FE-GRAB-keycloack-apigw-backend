import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import AuthCallbackPage from './pages/AuthCallbackPage'
import DashboardPage from './pages/DashboardPage'
import UploadPage from './pages/UploadPage'
import NotFoundPage from './pages/NotFoundPage'
import ProtectedRoute from './components/ProtectedRoute'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { useSidebarPresenter } from './hooks/useSidebarPresenter'

function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { navItems, handleNavigate } = useSidebarPresenter()

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <TopBar companyName="Symphonia" storeCode="STORE-001" />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          items={navItems}
          onNavigate={handleNavigate}
          title="Symphonia"
          collapsible
          defaultCollapsed={false}
        />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/auth/callback" element={<AuthCallbackPage />} />

        {/* Protected routes with sidebar */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <ProtectedLayout>
                <DashboardPage />
              </ProtectedLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/upload"
          element={
            <ProtectedRoute>
              <ProtectedLayout>
                <UploadPage />
              </ProtectedLayout>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
