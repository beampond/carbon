import React from "react";
import { useCarbon } from "../context/CarbonContext.jsx";
import { MONTHS } from "../data/emissionFactor.js";
import Field from "../components/Field.jsx";
import SelectField from "../components/SelectField.jsx";

export default function Setting() {
  const { facility, setFacility } = useCarbon();

  const update = (field, value) => setFacility((f) => ({ ...f, [field]: value }));

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Setting</h1>
          <div className="page-sub">ข้อมูลหน่วยงาน ใช้แสดงบนหน้า Dashboard และรายงาน</div>
        </div>
      </div>

      <div className="form-card">
        <div className="form-grid">
          <Field label="ชื่อโรงพยาบาล" type="text" value={facility.name} onChange={(v) => update("name", v)} />
          <Field label="อาคาร" type="text" value={facility.building} onChange={(v) => update("building", v)} />
          <Field label="แผนก / ผู้รับผิดชอบ" type="text" value={facility.department} onChange={(v) => update("department", v)} />
          <SelectField label="เดือนอ้างอิง" value={facility.month} onChange={(v) => update("month", v)} options={MONTHS.map((m) => ({ value: m, label: m }))} />
          <Field label="ปี (พ.ศ.)" type="text" value={facility.year} onChange={(v) => update("year", v)} />
        </div>
      </div>
    </>
  );
}
