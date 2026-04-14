import { NavLink } from 'react-router-dom'
import { LayoutDashboard, MapPin, Users, Truck, ClipboardList, DollarSign, BarChart3 } from 'lucide-react'

const navItems = [
  { name: 'Dashboard', to: '/', icon: LayoutDashboard },
  { name: 'Parking Spaces', to: '/parking-spaces', icon: MapPin },
  { name: 'Owners', to: '/owners', icon: Users },
  { name: 'Buses', to: '/buses', icon: Truck },
  { name: 'Parking Records', to: '/parking-records', icon: ClipboardList },
  { name: 'Payments', to: '/payments', icon: DollarSign },
  { name: 'Reports', to: '/reports', icon: BarChart3 },
]

export default function SideBar() {
  return (
    <aside className="flex w-full max-w-[280px] flex-col gap-2 rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 rounded-3xl bg-slate-50 p-4 text-slate-700">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Menu</p>
        <p className="mt-2 text-sm font-semibold text-slate-900">Manage parking operations</p>
      </div>
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `inline-flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                  isActive ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {item.name}
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}
