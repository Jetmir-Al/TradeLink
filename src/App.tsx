import { Route, BrowserRouter as Router, Routes } from "react-router"
import LoginPage from "./modules/auth/pages/LoginPage"
import NotFoundPage from "./modules/auth/pages/NotFoundPage"
import SignupPage from "./modules/auth/pages/SignupPage"

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<SignupPage />} />
        <Route path="/" element={<div>helllo</div>} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  )
}

export default App
