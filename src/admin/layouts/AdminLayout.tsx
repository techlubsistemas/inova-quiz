import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { Container } from '@/components/ui'
import { useAdminAuthStore } from '@/admin/store/admin-auth-store'

export default function AdminLayout() {
  const token = useAdminAuthStore((s) => s.token)
  const logout = useAdminAuthStore((s) => s.logout)
  const location = useLocation()
  const navigate = useNavigate()

  if (!token) {
    return (
      <Navigate
        to={`/admin/login?redirect=${encodeURIComponent(location.pathname + location.search)}`}
        replace
      />
    )
  }

  const handleLogout = () => {
    logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="flex min-h-svh flex-col bg-surface">
      <header
        className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <Container className="flex h-14 items-center justify-between py-0">
          <Link
            to="/admin/diagnosticos"
            className="flex items-center gap-3"
            aria-label="Diagnósticos"
          >
            <img src="/logos/logo.png" alt="TechLub" className="h-7 w-auto" />
            <span className="hidden text-sm font-semibold text-foreground sm:inline">
              Admin
            </span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Sair</span>
          </button>
        </Container>
      </header>

      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  )
}
