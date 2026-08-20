import { NavLink } from 'react-router-dom'
import { Home, Sprout, TrendingUp, ScanLine, User, ShoppingBag, PackageSearch, Truck, ClipboardList, Car } from 'lucide-react'

const NAV = {
  farmer: [
    { to: '/farmer/dashboard', label: 'Home', icon: Home },
    { to: '/farmer/crops', label: 'Crops', icon: Sprout },
    { to: '/farmer/market', label: 'Market', icon: TrendingUp },
    { to: '/farmer/scanner', label: 'Scan', icon: ScanLine },
    { to: '/farmer/profile', label: 'Profile', icon: User },
  ],
  buyer: [
    { to: '/buyer/dashboard', label: 'Home', icon: Home },
    { to: '/buyer/marketplace', label: 'Market', icon: ShoppingBag },
    { to: '/buyer/orders', label: 'Orders', icon: PackageSearch },
    { to: '/buyer/logistics', label: 'Logistics', icon: Truck },
    { to: '/buyer/settings', label: 'Profile', icon: User },
  ],
  logistics: [
    { to: '/logistics/dashboard', label: 'Home', icon: Home },
    { to: '/logistics/requests', label: 'Requests', icon: ClipboardList },
    { to: '/logistics/vehicles', label: 'Vehicles', icon: Car },
    { to: '/logistics/delivery', label: 'Delivery', icon: Truck },
    { to: '/logistics/profile', label: 'Profile', icon: User },
  ],
}

export default function MobileBottomNav({ role }) {
  const items = NAV[role] || NAV.farmer
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-cream-soft border-t border-border md:hidden">
      <div className="flex items-stretch justify-between px-1">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center gap-1 py-2.5 ${isActive ? 'text-forest' : 'text-text-muted'}`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`rounded-full px-3.5 py-1 ${isActive ? 'bg-forest-palesage' : ''}`}>
                  <Icon size={20} strokeWidth={isActive ? 2.4 : 2} />
                </div>
                <span className={`text-[11px] ${isActive ? 'font-semibold' : 'font-medium'}`}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
