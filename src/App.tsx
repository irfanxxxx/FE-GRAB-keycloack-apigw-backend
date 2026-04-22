import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import AuthCallbackPage from './pages/AuthCallbackPage'
import DashboardPage from './pages/DashboardPage'
import UploadPage from './pages/UploadPage'
import MasterCatdetailsUploadPage from './pages/MasterCatDetailsUploadPage'
import MasterCatUploadPage from './pages/MasterCatUploadPage'
import NotFoundPage from './pages/NotFoundPage'
import ProtectedRoute from './components/ProtectedRoute'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { useSidebarPresenter } from './hooks/useSidebarPresenter'
import ApiAccessPage from './pages/ApiAccessPage'
import MasterCat2UploadPage from './pages/MasterCat2UploadPage'
import MasterCat2UploadPage123 from './pages/MasterCat2UploadPage123'
import MasterCatWeightUploadPage from './pages/MasterCatWeightUploadPage'
import MasterGrabMartItemUploadPage from './pages/MasterGrabMartItemUploadPage'
import MasterHappyFreshUploadPage from './pages/MasterHappyFreshUploadPage'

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
        {/* <Route path="/login" element={<ProtectedLayout><LoginPage /></ProtectedLayout>}/> */}
        <Route path="/auth/callback" element={<AuthCallbackPage />} />

        {/* Protected routes with sidebar */}
        <Route path="/dashboard" element={<ProtectedLayout><DashboardPage /></ProtectedLayout>}/>
        <Route
          path="/upload"
          element={
            // <ProtectedRoute>
              <ProtectedLayout>
                <UploadPage />
              </ProtectedLayout>
            // </ProtectedRoute>
          }
        />
        <Route
          path="/upload-mastercatdetails"
          element={
            // <ProtectedRoute>
            <ProtectedLayout>
              <MasterCatdetailsUploadPage />
            </ProtectedLayout>
            // </ProtectedRoute>
          }
        />

        <Route
          path="/upload-mastercat2"
          element={
            // <ProtectedRoute>
            <ProtectedLayout>
              <MasterCat2UploadPage />
            </ProtectedLayout>
            // </ProtectedRoute>
          }
        />

        <Route
          path="/upload-mastercat2abc"
          element={
            // <ProtectedRoute>
            <ProtectedLayout>
              <MasterCat2UploadPage123 />
            </ProtectedLayout>
            // </ProtectedRoute>
          }
        />

        <Route
          path="/upload-mastercat"
          element={
            // <ProtectedRoute>
            <ProtectedLayout>
              <MasterCatUploadPage />
            </ProtectedLayout>
            // </ProtectedRoute>
          }
        />

        <Route
          path="/upload-mastercatweight"
          element={
            // <ProtectedRoute>
            <ProtectedLayout>
              <MasterCatWeightUploadPage />
            </ProtectedLayout>
            // </ProtectedRoute>
          }
        />

        <Route
          path="/upload-grabmart-items"
          element={
            // <ProtectedRoute>
            <ProtectedLayout>
              <MasterGrabMartItemUploadPage />
            </ProtectedLayout>
            // </ProtectedRoute>
          }
        />

        <Route
          path="/upload-happyfresh"
          element={
            // <ProtectedRoute>
            <ProtectedLayout>
              <MasterHappyFreshUploadPage />
            </ProtectedLayout>
            // </ProtectedRoute>
          }
        />

        

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App