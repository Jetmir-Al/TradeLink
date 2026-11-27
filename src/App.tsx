import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router"
import AppLayout from "./components/layout/AppLayout/AppLayout"
import LoginPage from "./modules/auth/pages/LoginPage"
import NotFoundPage from "./modules/auth/pages/NotFoundPage"
import SignupPage from "./modules/auth/pages/SignupPage"
import DashboardPage from "./modules/dashboard/pages/DashboardPage"
import CatalogPage from "./modules/catalog/pages/CatalogPage"
import OrdersPage from "./modules/orders/pages/OrdersPage"
import QuickOrderPage from "./modules/quick-order/pages/QuickOrderPage"
import PartnersPage from "./modules/partners/pages/PartnersPage"
import BillingPage from "./modules/billing/pages/BillingPage"
import SettingsPage from "./modules/settings/pages/SettingsPage"
import NotificationsPage from "./modules/notifications/pages/NotificationsPage"
import ShipmentsPage from "./modules/shipments/pages/ShipmentsPage"
import RfqPage from "./modules/rfq/pages/RfqPage"

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<SignupPage />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route element={<AppLayout />}>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="catalog" element={<CatalogPage />} />
          <Route path="quick-order" element={<QuickOrderPage />} />
          <Route path="purchase-orders" element={<OrdersPage />} />
          <Route path="orders" element={<Navigate to="/purchase-orders" replace />} />
          <Route path="shipments" element={<ShipmentsPage />} />
          <Route path="rfq" element={<RfqPage />} />
          <Route path="suppliers" element={<PartnersPage />} />
          <Route path="partners" element={<Navigate to="/suppliers" replace />} />
          <Route path="invoices" element={<BillingPage />} />
          <Route path="billing" element={<Navigate to="/invoices" replace />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  )
}

export default App
