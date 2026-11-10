import { Route, BrowserRouter as Router, Routes } from "react-router"
import NotFoundPage from "./modules/auth/pages/NotFoundPage"

function App() {

  return (
    <Router>
      <Routes>
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/" element={<div>helllo</div>} />
      </Routes>
    </Router>
  )
}

export default App
