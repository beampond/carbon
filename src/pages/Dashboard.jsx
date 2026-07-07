import React, { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { useCarbon } from "../context/CarbonContext.jsx";
import { SCOPE_COLOR, SCOPE_LABEL } from "../data/emissionFactor.js";
import { CATEGORY_META } from "../data/categories.js";
import Ring from "../components/Ring.jsx";
import VitalsStrip from "../components/VitalsStrip.jsx";

export default function Dashboard({ setPage }) {
  const { facility, current, history } = useCarbon();

  const vitalsPoints = useMemo(
    () => history.slice(0, 8).reverse().map((h) => h.total),
    [history]
  );

  const scopeSegments = current
    ? [1, 2, 3].map((s) => ({ label: SCOPE_LABEL[s], value: current.scopeTotals[s], color: SCOPE_COLOR[s] }))
    : [];

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Carbon Footprint Dashboard</h1>
          <div className="page-sub">
            {facility.name} · {facility.building} · {current ? `${current.month} ${current.year}` : "ยังไม่มีข้อมูล"}
          </div>
        </div>
      </div>

      <VitalsStrip points={vitalsPoints} />

      {!current ? (
        <div className="empty-state">
          ยังไม่มีข้อมูลการคำนวณ เริ่มกรอกข้อมูล Scope 1–3 เพื่อดูภาพรวม
          <div>
            <button className="cta-btn" onClick={() => setPage("calculator")}>
              ไปที่ Carbon Calculator <ArrowRight size={15} />
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="kpi-row">
            <div className="kpi-card total">
              <div className="kpi-label">Emission ทั้งหมด</div>
              <div className="kpi-value">
                {current.total.toLocaleString(undefined, { maximumFractionDigits: 1 })}
                <span className="kpi-value unit">kgCO₂e</span>
              </div>
            </div>
            {[1, 2, 3].map((s) => (
              <div className="kpi-card" key={s}>
                <div className="kpi-label" style={{ color: SCOPE_COLOR[s] }}>{SCOPE_LABEL[s]}</div>
                <div className="kpi-value">
                  {current.scopeTotals[s].toLocaleString(undefined, { maximumFractionDigits: 1 })}
                  <span className="kpi-value unit">kgCO₂e</span>
                </div>
              </div>
            ))}
          </div>

          <div className="dash-grid">
            <div>
              <Ring
                segments={scopeSegments}
                total={current.total}
                centerLabel={current.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                centerSub="kgCO₂e"
              />
              <div className="legend-list">
                {[1, 2, 3].map((s) => (
                  <div className="legend-row" key={s}>
                    <span className="legend-dot" style={{ background: SCOPE_COLOR[s] }} />
                    <span className="legend-label">{SCOPE_LABEL[s]}</span>
                    <span className="legend-val">{current.scopeTotals[s].toFixed(0)}</span>
                  </div>
                ))}
              </div>
            </div>

            <table className="detail-table">
              <thead>
                <tr>
                  <th>กิจกรรม</th>
                  <th>Scope</th>
                  <th>สัดส่วน</th>
                  <th style={{ textAlign: "right" }}>kgCO₂e</th>
                </tr>
              </thead>
              <tbody>
                {CATEGORY_META.filter((c) => current.categories[c.key] > 0).map((c) => {
                  const val = current.categories[c.key];
                  const pct = current.total ? (val / current.total) * 100 : 0;
                  return (
                    <tr key={c.key}>
                      <td>{c.label}</td>
                      <td>
                        <span className="scope-tag" style={{ background: `${SCOPE_COLOR[c.scope]}22`, color: SCOPE_COLOR[c.scope] }}>
                          S{c.scope}
                        </span>
                      </td>
                      <td style={{ width: 120 }}>
                        <div className="bar-track">
                          <div className="bar-fill" style={{ width: `${pct}%`, background: SCOPE_COLOR[c.scope] }} />
                        </div>
                      </td>
                      <td style={{ textAlign: "right" }} className="mono">{val.toFixed(1)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}
