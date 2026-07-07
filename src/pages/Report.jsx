import React from "react";
import { useCarbon } from "../context/CarbonContext.jsx";
import { SCOPE_COLOR, SCOPE_LABEL } from "../data/emissionFactor.js";
import { CATEGORY_META } from "../data/categories.js";
import Ring from "../components/Ring.jsx";
import SelectField from "../components/SelectField.jsx";

export default function Report() {
  const { history, reportEntry, setReportId } = useCarbon();

  if (history.length === 0) {
    return (
      <>
        <div className="page-head">
          <div>
            <h1>รายงานผล</h1>
            <div className="page-sub">เลือกรอบการคำนวณที่ต้องการดูรายงาน</div>
          </div>
        </div>
        <div className="empty-state">ยังไม่มีข้อมูลให้ออกรายงาน กรุณาคำนวณข้อมูลก่อนในหน้า Carbon Calculator</div>
      </>
    );
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>รายงานผล</h1>
          <div className="page-sub">เลือกรอบการคำนวณที่ต้องการดูรายงาน</div>
        </div>
      </div>

      <div className="form-card">
        <SelectField
          label="เลือกรอบข้อมูล (เดือน ที่บันทึกไว้)"
          value={String(reportEntry.id)}
          onChange={(v) => setReportId(Number(v))}
          options={history.map((h) => ({ value: String(h.id), label: `${h.month} ${h.year} — บันทึกเมื่อ ${h.savedAt}` }))}
        />
      </div>

      <div className="dash-grid">
        <div>
          <Ring
            segments={[1, 2, 3].map((s) => ({ label: SCOPE_LABEL[s], value: reportEntry.scopeTotals[s], color: SCOPE_COLOR[s] }))}
            total={reportEntry.total}
            centerLabel={reportEntry.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            centerSub="kgCO₂e"
          />
        </div>

        <table className="detail-table">
          <thead>
            <tr>
              <th>หมวด</th>
              <th>Scope</th>
              <th style={{ textAlign: "right" }}>Emission</th>
              <th style={{ textAlign: "right" }}>%</th>
            </tr>
          </thead>
          <tbody>
            {CATEGORY_META.filter((c) => reportEntry.categories[c.key] > 0).map((c) => {
              const val = reportEntry.categories[c.key];
              const pct = reportEntry.total ? (val / reportEntry.total) * 100 : 0;
              return (
                <tr key={c.key}>
                  <td>{c.label}</td>
                  <td>
                    <span className="scope-tag" style={{ background: `${SCOPE_COLOR[c.scope]}22`, color: SCOPE_COLOR[c.scope] }}>
                      S{c.scope}
                    </span>
                  </td>
                  <td style={{ textAlign: "right" }} className="mono">{val.toFixed(1)}</td>
                  <td style={{ textAlign: "right" }} className="mono">{pct.toFixed(1)}%</td>
                </tr>
              );
            })}
            <tr>
              <td style={{ fontWeight: 700 }}>รวมทั้งหมด</td>
              <td></td>
              <td style={{ textAlign: "right", fontWeight: 700 }} className="mono">{reportEntry.total.toFixed(1)}</td>
              <td style={{ textAlign: "right", fontWeight: 700 }} className="mono">100%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
