import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  Home, Sprout, TrendingUp, ScanLine, User, MessageCircle, CloudSun, Truck, Store,
  ShoppingBag, PackageSearch, ClipboardList, Car, Settings, ChevronsLeft, ChevronsRight, LogOut,
} from 'lucide-react'
import AppLogo from '../common/AppLogo.jsx'
import { useApp } from '../../hooks/useAppContext.jsx'

const NAV = {
  farmer: [
    { to: '/farmer/dashboard', label: 'Dashboard', icon: Home },
    { to: '/farmer/weather', label: 'Sky & Soil', icon: CloudSun },
    { to: '/farmer/crops', label: 'My Crops', icon: Sprout },
    { to: '/farmer/scanner', label: 'Crop Scanner', icon: ScanLine },
    { to: '/farmer/krishiai', label: 'KrishiAI', icon: MessageCircle },
    { to: '/farmer/market', label: 'MandiMitra', icon: TrendingUp },
    { to: '/farmer/logistics', label: 'AgroMove', icon: Truck },
    { to: '/farmer/agrosahay', label: 'AgroSahay', icon: Store },
  ],
  buyer: [
    { to: '/buyer/dashboard', label: 'Dashboard', icon: Home },
    { to: '/buyer/marketplace', label: 'Marketplace', icon: ShoppingBag },
    { to: '/buyer/mandi', label: 'Mandi Control Center', icon: Store },
    { to: '/buyer/orders', label: 'Orders', icon: PackageSearch },
    { to: '/buyer/logistics', label: 'AgroMove', icon: Truck },
  ],
  logistics: [
    { to: '/logistics/dashboard', label: 'Dashboard', icon: Home },
    { to: '/logistics/requests', label: 'Transport Requests', icon: ClipboardList },
    { to: '/logistics/vehicles', label: 'My Vehicles', icon: Car },
    { to: '/logistics/delivery', label: 'Active Delivery', icon: Truck },
    { to: '/logistics/completed', label: 'Completed', icon: PackageSearch },
  ],
}

export default function Sidebar({ role }) {
  const [collapsed, setCollapsed] = useState(false)
  const { logout } = useApp()
  const items = NAV[role] || NAV.farmer
  const settingsPath = `/${role}/settings`

  return (
    <aside
      className={`hidden md:flex flex-col bg-forest-deep text-text-onDark h-screen sticky top-0 shrink-0 transition-all duration-200 ${
        collapsed ? 'w-[76px]' : 'w-64'
      }`}
    >
      <div className="flex items-center justify-between px-4 h-16 border-b border-white/10">
        {!collapsed && <AppLogo mark="light" size={32} showWordmark />}
        {collapsed && <AppLogo mark="light" size={32} />}
      </div>

      <nav className="flex-1 py-4 px-2.5 space-y-1 overflow-y-auto no-scrollbar">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-forest text-cream-soft' : 'text-forest-palesage/85 hover:bg-white/5'
              }`
            }
            title={collapsed ? label : undefined}
          >
            <Icon size={19} strokeWidth={2} className="shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="px-2.5 pb-3 space-y-1 border-t border-white/10 pt-3">
        <NavLink
          to={settingsPath}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium ${
              isActive ? 'bg-forest text-cream-soft' : 'text-forest-palesage/85 hover:bg-white/5'
            }`
          }
        >
          <Settings size={19} className="shrink-0" />
          {!collapsed && <span>Settings</span>}
        </NavLink>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-forest-palesage/85 hover:bg-white/5"
        >
          <LogOut size={19} className="shrink-0" />
          {!collapsed && <span>Log Out</span>}
        </button>
        <button
          onClick={() => setCollapsed((v) => !v)}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-forest-palesage/60 hover:bg-white/5"
        >
          {collapsed ? <ChevronsRight size={19} /> : <ChevronsLeft size={19} />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  )
}
