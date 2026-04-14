import { useContext } from 'react'
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import AuthContext, { AuthProvider } from './context/AuthContext'
import NavBar from './components/NavBar'
import SideBar from './components/SideBar'
import Dashboard from './pages/Dashboard'
import ParkingSpaces from './pages/ParkingSpaces'
import Owners from './pages/Owners'
import Buses from './pages/Buses'
import ParkingRecords from './pages/ParkingRecords'
import Payments from './pages/Payments'
import Reports from './pages/Reports'
import Login from './pages/Login'

function RequireAuth({ children }) {
  const { user, loading } = useContext(AuthContext)

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50 px-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 text-slate-700 shadow-soft">
          Loading application...
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}

function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <NavBar />
      <div className="mx-auto flex min-h-[calc(100vh-96px)] max-w-[1400px] flex-col gap-4 px-4 py-6 lg:flex-row lg:px-6">
        <SideBar />
        <main className="flex-1 rounded-[32px] border border-slate-200 bg-white/95 p-5 shadow-soft">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/*"
            element={
              <RequireAuth>
                <AppLayout />
              </RequireAuth>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="parking-spaces" element={<ParkingSpaces />} />
            <Route path="owners" element={<Owners />} />
            <Route path="buses" element={<Buses />} />
            <Route path="parking-records" element={<ParkingRecords />} />
            <Route path="payments" element={<Payments />} />
            <Route path="reports" element={<Reports />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
