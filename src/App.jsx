import { Routes, Route, Navigate } from 'react-router-dom'
import { useApp } from './hooks/useAppContext.jsx'

import Splash from './pages/entry/Splash.jsx'
import LanguageSelect from './pages/entry/LanguageSelect.jsx'
import RoleSelect from './pages/entry/RoleSelect.jsx'

import FarmerLogin from './pages/auth/FarmerLogin.jsx'
import BuyerLogin from './pages/auth/BuyerLogin.jsx'
import LogisticsLogin from './pages/auth/LogisticsLogin.jsx'
import Register from './pages/auth/Register.jsx'
import OTP from './pages/auth/OTP.jsx'
import ForgotPassword from './pages/auth/ForgotPassword.jsx'

import AppLayout from './components/layout/AppLayout.jsx'

import FarmerDashboard from './pages/farmer/Dashboard.jsx'
import FarmerProfile from './pages/farmer/Profile.jsx'
import FarmerFarm from './pages/farmer/Farm.jsx'
import FarmerCrops from './pages/farmer/Crops.jsx'
import FarmerCalendar from './pages/farmer/Calendar.jsx'
import FarmerWeather from './pages/farmer/Weather.jsx'
import FarmerScanner from './pages/farmer/Scanner.jsx'
import FarmerScanResult from './pages/farmer/ScanResult.jsx'
import FarmerKrishiAI from './pages/farmer/KrishiAI.jsx'
import FarmerMarket from './pages/farmer/Market.jsx'
import FarmerMarketDetail from './pages/farmer/MarketDetail.jsx'
import FarmerLogistics from './pages/farmer/Logistics.jsx'
import FarmerLogisticsRequest from './pages/farmer/LogisticsRequest.jsx'
import FarmerLogisticsTracking from './pages/farmer/LogisticsTracking.jsx'
import FarmerAgroSahay from './pages/farmer/AgroSahay.jsx'
import FarmerSettings from './pages/farmer/Settings.jsx'

import BuyerDashboard from './pages/buyer/Dashboard.jsx'
import BuyerMarketplace from './pages/buyer/Marketplace.jsx'
import BuyerCropDetail from './pages/buyer/CropDetail.jsx'
import BuyerOffer from './pages/buyer/Offer.jsx'
import BuyerOrders from './pages/buyer/Orders.jsx'
import BuyerMandi from './pages/buyer/Mandi.jsx'
import BuyerMarket from './pages/buyer/MarketPrices.jsx'
import BuyerLogistics from './pages/buyer/Logistics.jsx'
import BuyerSettings from './pages/buyer/Settings.jsx'

import LogisticsDashboard from './pages/logistics/Dashboard.jsx'
import LogisticsRequests from './pages/logistics/Requests.jsx'
import LogisticsVehicles from './pages/logistics/Vehicles.jsx'
import VehicleDetail from './pages/logistics/VehicleDetail.jsx'
import LogisticsBooking from './pages/logistics/Booking.jsx'
import LogisticsDelivery from './pages/logistics/Delivery.jsx'
import LogisticsCompleted from './pages/logistics/Completed.jsx'
import LogisticsProfile from './pages/logistics/Profile.jsx'
import LogisticsSettings from './pages/logistics/Settings.jsx'

import Notifications from './pages/shared/Notifications.jsx'

function RequireRole({ role, children }) {
  const { role: activeRole } = useApp()
  if (!activeRole) return <Navigate to="/roles" replace />
  if (activeRole !== role) return <Navigate to={`/${activeRole}/dashboard`} replace />
  return children
}

export default function App() {
  return (
    <Routes>
      {/* Entry */}
      <Route path="/" element={<Splash />} />
      <Route path="/language" element={<LanguageSelect />} />
      <Route path="/roles" element={<RoleSelect />} />

      {/* Auth */}
      <Route path="/farmer/login" element={<FarmerLogin />} />
      <Route path="/buyer/login" element={<BuyerLogin />} />
      <Route path="/logistics/login" element={<LogisticsLogin />} />
      <Route path="/register" element={<Register />} />
      <Route path="/otp" element={<OTP />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Shared */}
      <Route path="/notifications" element={<Notifications />} />

      {/* Farmer */}
      <Route element={<RequireRole role="farmer"><AppLayout role="farmer" /></RequireRole>}>
        <Route path="/farmer/dashboard" element={<FarmerDashboard />} />
        <Route path="/farmer/profile" element={<FarmerProfile />} />
        <Route path="/farmer/farm" element={<FarmerFarm />} />
        <Route path="/farmer/crops" element={<FarmerCrops />} />
        <Route path="/farmer/calendar" element={<FarmerCalendar />} />
        <Route path="/farmer/weather" element={<FarmerWeather />} />
        <Route path="/farmer/weather/details" element={<FarmerWeather />} />
        <Route path="/farmer/scanner" element={<FarmerScanner />} />
        <Route path="/farmer/scanner/result" element={<FarmerScanResult />} />
        <Route path="/farmer/krishiai" element={<FarmerKrishiAI />} />
        <Route path="/farmer/market" element={<FarmerMarket />} />
        <Route path="/farmer/market/:crop" element={<FarmerMarketDetail />} />
        <Route path="/farmer/logistics" element={<FarmerLogistics />} />
        <Route path="/farmer/logistics/request" element={<FarmerLogisticsRequest />} />
        <Route path="/farmer/logistics/tracking" element={<FarmerLogisticsTracking />} />
        <Route path="/farmer/agrosahay" element={<FarmerAgroSahay />} />
        <Route path="/farmer/settings" element={<FarmerSettings />} />
      </Route>

      {/* Buyer */}
      <Route element={<RequireRole role="buyer"><AppLayout role="buyer" /></RequireRole>}>
        <Route path="/buyer/dashboard" element={<BuyerDashboard />} />
        <Route path="/buyer/marketplace" element={<BuyerMarketplace />} />
        <Route path="/buyer/crop/:id" element={<BuyerCropDetail />} />
        <Route path="/buyer/offer" element={<BuyerOffer />} />
        <Route path="/buyer/orders" element={<BuyerOrders />} />
        <Route path="/buyer/mandi" element={<BuyerMandi />} />
        <Route path="/buyer/market" element={<BuyerMarket />} />
        <Route path="/buyer/logistics" element={<BuyerLogistics />} />
        <Route path="/buyer/settings" element={<BuyerSettings />} />
      </Route>

      {/* Logistics */}
      <Route element={<RequireRole role="logistics"><AppLayout role="logistics" /></RequireRole>}>
        <Route path="/logistics/dashboard" element={<LogisticsDashboard />} />
        <Route path="/logistics/requests" element={<LogisticsRequests />} />
        <Route path="/logistics/vehicles" element={<LogisticsVehicles />} />
        <Route path="/logistics/vehicles/:id" element={<VehicleDetail />} />
        <Route path="/logistics/booking" element={<LogisticsBooking />} />
        <Route path="/logistics/delivery" element={<LogisticsDelivery />} />
        <Route path="/logistics/tracking" element={<LogisticsDelivery />} />
        <Route path="/logistics/completed" element={<LogisticsCompleted />} />
        <Route path="/logistics/profile" element={<LogisticsProfile />} />
        <Route path="/logistics/settings" element={<LogisticsSettings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
