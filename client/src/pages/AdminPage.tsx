import { AdminLoginForm } from '../components/admin/AdminLoginForm'
import { useAuth } from '../context/authContextDef'
import { AdminDashboardPage } from './AdminDashboardPage'

export function AdminPage() {
  const { isAuthenticated, isInitializing } = useAuth()

  if (isInitializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050505] font-mono text-sm text-[#818CF8]">
        Verifying WOLF X Admin session...
      </div>
    )
  }

  return isAuthenticated ? <AdminDashboardPage /> : <AdminLoginForm />
}
