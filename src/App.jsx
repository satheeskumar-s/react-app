import { Suspense, lazy } from 'react'
import { Navigate, NavLink, Outlet, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext.jsx'
import { useAuth } from './auth/useAuth.jsx'
import { AppDataProvider } from './data/AppDataContext.jsx'
import { ProtectedRoute } from './components/ProtectedRoute.jsx'
import { LoadingScreen } from './components/LoadingScreen.jsx'
import './App.css'

const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'))
const LoginPage = lazy(() => import('./pages/LoginPage.jsx'))
const UsersPage = lazy(() => import('./pages/users/UsersPage.jsx'))
const UserFormPage = lazy(() => import('./pages/users/UserFormPage.jsx'))
const UserDetailPage = lazy(() => import('./pages/users/UserDetailPage.jsx'))
const BookingsPage = lazy(() => import('./pages/bookings/BookingsPage.jsx'))
const BookingFormPage = lazy(() => import('./pages/bookings/BookingFormPage.jsx'))
const BookingDetailPage = lazy(() => import('./pages/bookings/BookingDetailPage.jsx'))
const InvoicesPage = lazy(() => import('./pages/invoices/InvoicesPage.jsx'))
const InvoiceFormPage = lazy(() => import('./pages/invoices/InvoiceFormPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))

function AppShell() {
  const { user, logout } = useAuth()

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <span className="brand-mark">MR</span>
          <div>
            <p className="eyebrow">Operations Hub</p>
            <h1>Modern React App</h1>
          </div>
        </div>

        <nav className="nav-links">
          <NavLink to="/app" end>
            Dashboard
          </NavLink>
          <NavLink to="/app/users">Users</NavLink>
          <NavLink to="/app/bookings">Bookings</NavLink>
          <NavLink to="/app/invoices">Invoices</NavLink>
        </nav>

        <div className="sidebar-card">
          <p className="sidebar-label">Signed in as</p>
          <strong>{user?.name}</strong>
          <span>{user?.email}</span>
          <button type="button" className="ghost-button" onClick={logout}>
            Logout
          </button>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">Management Console</p>
            <h2>Users, bookings, and authentication in one place</h2>
          </div>
          <div className="topbar-pills">
            <span>Protected routes</span>
            <span>Lazy loaded</span>
            <span>LocalStorage demo</span>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppDataProvider>
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/app" element={<ProtectedRoute />}>
              <Route element={<AppShell />}>
                <Route index element={<DashboardPage />} />
                <Route path="users" element={<UsersPage />} />
                <Route path="users/new" element={<UserFormPage mode="create" />} />
                <Route path="users/:userId" element={<UserDetailPage />} />
                <Route path="users/:userId/edit" element={<UserFormPage mode="edit" />} />
                <Route path="bookings" element={<BookingsPage />} />
                <Route path="bookings/new" element={<BookingFormPage mode="create" />} />
                <Route path="bookings/:bookingId" element={<BookingDetailPage />} />
                <Route
                  path="bookings/:bookingId/edit"
                  element={<BookingFormPage mode="edit" />}
                />
                <Route path="bookings/:bookingId/invoice/new" element={<InvoiceFormPage mode="create" />} />
                <Route
                  path="bookings/:bookingId/invoice/:invoiceId/edit"
                  element={<InvoiceFormPage mode="edit" />}
                />
                <Route path="invoices" element={<InvoicesPage />} />
              </Route>
            </Route>
            <Route path="/" element={<Navigate to="/app" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </AppDataProvider>
    </AuthProvider>
  )
}

export default App
