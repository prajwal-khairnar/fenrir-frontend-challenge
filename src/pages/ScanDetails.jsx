import { useParams, useNavigate } from "react-router-dom";
import "../styles/scan.css";

function ScanDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const scans = [
    { id: 1, name: "Web App Scan", target: "example.com", status: "Completed", severity: "Critical", date: "03 Mar 2026" },
    { id: 2, name: "API Scan", target: "api.example.com", status: "Running", severity: "High", date: "02 Mar 2026" },
    { id: 3, name: "Network Scan", target: "192.168.1.1", status: "Failed", severity: "Medium", date: "01 Mar 2026" },
    { id: 4, name: "Mobile App Scan", target: "mobile.example.com", status: "Completed", severity: "Low", date: "28 Feb 2026" },
  ];

  const scan = scans.find(s => s.id === parseInt(id));

  if (!scan) return <h2>Scan Not Found</h2>;

  return (
    <div className="scan-details">
      <h1>{scan.name}</h1>

      <div className="details-card">
        <p><strong>Target:</strong> {scan.target}</p>
        <p><strong>Date:</strong> {scan.date}</p>
        <p><strong>Status:</strong> {scan.status}</p>
        <p><strong>Severity:</strong> {scan.severity}</p>
        <p><strong>Scan ID:</strong> {scan.id}</p>
      </div>

      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

export default ScanDetails;