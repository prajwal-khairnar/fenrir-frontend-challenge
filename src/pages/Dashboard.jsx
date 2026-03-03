import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useContext(ThemeContext);

  const scans = [
    { id: 1, name: "Web App Scan", target: "example.com", status: "Completed", date: "03 Mar 2026", severity: "Critical" },
    { id: 2, name: "API Scan", target: "api.example.com", status: "Running", date: "02 Mar 2026", severity: "High" },
    { id: 3, name: "Network Scan", target: "192.168.1.1", status: "Failed", date: "01 Mar 2026", severity: "Medium" },
    { id: 4, name: "Mobile App Scan", target: "mobile.example.com", status: "Completed", date: "28 Feb 2026", severity: "Low" },
  ];

  const severityCount = {
    Critical: scans.filter(s => s.severity === "Critical").length,
    High: scans.filter(s => s.severity === "High").length,
    Medium: scans.filter(s => s.severity === "Medium").length,
    Low: scans.filter(s => s.severity === "Low").length,
  };

  return (
    <div className="dashboard">

      {/* Header with Toggle */}
      <div className="dashboard-header">
        <h1>Dashboard</h1>

        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* Severity Stats */}
      <div className="stats-container">
        <div className="stat-card">
          <h3>Critical</h3>
          <p className="critical">{severityCount.Critical}</p>
        </div>
        <div className="stat-card">
          <h3>High</h3>
          <p className="high">{severityCount.High}</p>
        </div>
        <div className="stat-card">
          <h3>Medium</h3>
          <p className="medium">{severityCount.Medium}</p>
        </div>
        <div className="stat-card">
          <h3>Low</h3>
          <p className="low">{severityCount.Low}</p>
        </div>
      </div>

      <h2>Recent Scans</h2>

      {/* Scan Table */}
      <table className="scan-table">
        <thead>
          <tr>
            <th>Scan Name</th>
            <th>Target</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {scans.map(scan => (
            <tr key={scan.id} onClick={() => navigate(`/scan/${scan.id}`)}>
              <td>{scan.name}</td>
              <td>{scan.target}</td>
              <td>
                <span className={`status ${scan.status.toLowerCase()}`}>
                  {scan.status}
                </span>
              </td>
              <td>{scan.date}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Dashboard;