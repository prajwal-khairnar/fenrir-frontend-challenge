import { useNavigate, useLocation } from "react-router-dom"
import "../styles/layout.css"

function Layout({ children }) {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="layout">
      <div className="sidebar">
        <h2>Fenrir</h2>
        <ul>
          <li
            className={location.pathname.includes("dashboard") ? "active" : ""}
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </li>

          <li
            className={location.pathname.includes("scan") ? "active" : ""}
          >
            Scans
          </li>

          <li>Reports</li>
          <li>Settings</li>
        </ul>
      </div>

      <div className="content">
        {children}
      </div>
    </div>
  )
}

export default Layout