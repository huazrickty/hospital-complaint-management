import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RoleSelectionPage from './pages/RoleSelectionPage'
import NurseDashboard    from './pages/NurseDashboard'
import NewComplaintForm  from './pages/NewComplaintForm'
import HelpdeskDashboard from './pages/HelpdeskDashboard'
import HelpdeskDetail    from './pages/HelpdeskDetail'
import BiomedDashboard   from './pages/BiomedDashboard'
import BiomedDetail      from './pages/BiomedDetail'
import FeedbackSearch    from './pages/FeedbackSearch'
import LoginPage         from './pages/LoginPage'
import RegisterPage      from './pages/RegisterPage'
import AdminDashboard    from './pages/AdminDashboard'
import AdminUsers        from './pages/AdminUsers'
import ProtectedRoute    from './components/ProtectedRoute'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ── Public ────────────────────────────────────────────────────────── */}
        <Route path="/"                    element={<RoleSelectionPage />} />
        <Route path="/nurse"               element={<NurseDashboard />} />
        <Route path="/nurse/new-complaint" element={<NewComplaintForm />} />
        <Route path="/feedback"            element={<FeedbackSearch />} />
        <Route path="/login"               element={<LoginPage />} />
        <Route path="/register"            element={<RegisterPage />} />

        {/* ── Helpdesk (helpdesk + admin) ───────────────────────────────────── */}
        <Route path="/helpdesk" element={
          <ProtectedRoute allowedRoles={['helpdesk', 'admin']}>
            <HelpdeskDashboard />
          </ProtectedRoute>
        } />
        <Route path="/helpdesk/:id" element={
          <ProtectedRoute allowedRoles={['helpdesk', 'admin']}>
            <HelpdeskDetail />
          </ProtectedRoute>
        } />

        {/* ── Biomed (biomed + admin) ───────────────────────────────────────── */}
        <Route path="/biomed" element={
          <ProtectedRoute allowedRoles={['biomed', 'admin']}>
            <BiomedDashboard />
          </ProtectedRoute>
        } />
        <Route path="/biomed/:id" element={
          <ProtectedRoute allowedRoles={['biomed', 'admin']}>
            <BiomedDetail />
          </ProtectedRoute>
        } />

        {/* ── Admin only ────────────────────────────────────────────────────── */}
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminUsers />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  )
}
