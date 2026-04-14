import { useContext } from 'react'
import { LogOut } from 'lucide-react'
import AuthContext from '../context/AuthContext'

export default function NavBar() {
  const { user, logout } = useContext(AuthContext)

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-4 lg:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Bus Parking Management System</p>
          <h1 className="mt-2 text-xl font-semibold text-slate-900">Parking dashboard</h1>
        </div>
        <div className="flex items-center gap-3">
          {user && <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{user.username}</span>}
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </div>
    </header>
  )
}
