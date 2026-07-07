import React from "react";
import {
  LayoutDashboard, Calculator, BarChart3, History as HistoryIcon,
  Settings, Info, Building2,
} from "lucide-react";

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "calculator", label: "Carbon Calculator", icon: Calculator },
  { key: "report", label: "รายงานผล", icon: BarChart3 },
  { key: "history", label: "ประวัติการคำนวณ", icon: HistoryIcon },
  { key: "setting", label: "Setting", icon: Settings },
  { key: "about", label: "เกี่ยวกับ Carbon Footprint", icon: Info },
];

export default function Sidebar({ page, setPage }) {
  return (
    <div className="sidebar">
      <div className="side-brand">
        <span className="side-brand-mark">
          <Building2 size={16} />
        </span>
        <span>
          Hospital Carbon
          <small>Footprint System</small>
        </span>
      </div>
      <nav className="side-nav">
        {NAV_ITEMS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            className={`side-btn ${page === key ? "active" : ""}`}
            onClick={() => setPage(key)}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
