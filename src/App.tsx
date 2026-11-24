import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router"
import AppLayout from "./components/layout/AppLayout/AppLayout"
import WorkspaceSection from "./components/layout/WorkspaceSection/WorkspaceSection"
import LoginPage from "./modules/auth/pages/LoginPage"
import NotFoundPage from "./modules/auth/pages/NotFoundPage"
import SignupPage from "./modules/auth/pages/SignupPage"
import DashboardPage from "./modules/dashboard/pages/DashboardPage"
import QuickOrderPage from "./modules/quick-order/pages/QuickOrderPage"

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<SignupPage />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route element={<AppLayout />}>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="catalog" element={<WorkspaceSection />} />
          <Route path="quick-order" element={<QuickOrderPage />} />
          <Route path="purchase-orders" element={<WorkspaceSection />} />
          <Route path="suppliers" element={<WorkspaceSection />} />
          <Route path="invoices" element={<WorkspaceSection />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  )
}

export default App
