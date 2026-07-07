import React, { useState } from "react";
import { CarbonProvider } from "./context/CarbonContext.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Calculator from "./pages/Calculator.jsx";
import Report from "./pages/Report.jsx";
import History from "./pages/History.jsx";
import Setting from "./pages/Setting.jsx";
import About from "./pages/About.jsx";
import "./css/app.css";

const PAGES = {
  dashboard: Dashboard,
  calculator: Calculator,
  report: Report,
  history: History,
  setting: Setting,
  about: About,
};

function AppShell() {
  const [page, setPage] = useState("dashboard");
  const PageComponent = PAGES[page] || Dashboard;

  return (
    <div className="happ">
      <Sidebar page={page} setPage={setPage} />
      <div className="main">
        <PageComponent setPage={setPage} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <CarbonProvider>
      <AppShell />
    </CarbonProvider>
  );
}
