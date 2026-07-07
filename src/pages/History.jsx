import React from "react";
import { ChevronRight } from "lucide-react";
import { useCarbon } from "../context/CarbonContext.jsx";
import { SCOPE_COLOR } from "../data/emissionFactor.js";

export default function History({ setPage }) {
  const { history, setReportId } = useCarbon();

  return (
    <>
      <div className="page-head">
        <div>
          <h1>ประวัติการคำนวณ</h1>
          <div className="page-sub">ข้อมูลจะถูกเก็บไว้ระหว่างที่เปิดหน้านี้อยู่เท่านั้น</div>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="empty-state">ยังไม่มีประวัติการคำนวณ</div>
      ) : (
        history.map((h) => (
          <div
            className="history-item"
            key={h.id}
            onClick={() => {
              setReportId(h.id);
              setPage("report");
            }}
          >
            <span className="history-month">{h.month} {h.year}</span>
            <span className="history-time">{h.savedAt}</span>
            <div className="history-bar">
              {[1, 2, 3].map((s) => (
                <div key={s} style={{ width: `${(h.scopeTotals[s] / (h.total || 1)) * 100}%`, background: SCOPE_COLOR[s] }} />
              ))}
            </div>
            <span className="history-total mono">{h.total.toFixed(0)} kg</span>
            <ChevronRight size={16} color="var(--muted)" />
          </div>
        ))
      )}
    </>
  );
}
