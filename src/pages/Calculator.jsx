import React, { useState } from "react";
import { ArrowRight, Truck, Fuel, FlaskConical, Zap, Droplets, Trash2, FileText, Users } from "lucide-react";
import { useCarbon } from "../context/CarbonContext.jsx";
import { SCOPE_COLOR, SCOPE_LABEL, MONTHS } from "../data/emissionFactor.js";
import Field from "../components/Field.jsx";
import SelectField from "../components/SelectField.jsx";
import CategoryCard from "../components/CategoryCard.jsx";

export default function Calculator({ setPage }) {
  const [scopeTab, setScopeTab] = useState(1);
  const { scope1, updateScope1, scope2, updateScope2, scope3, updateScope3, calculate } = useCarbon();

  const handleCalculate = () => {
    calculate();
    setPage("dashboard");
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Carbon Calculator</h1>
          <div className="page-sub">คำนวณตามมาตรฐาน Scope 1 / Scope 2 / Scope 3</div>
        </div>
      </div>

      <div className="scope-tabs">
        {[1, 2, 3].map((s) => (
          <button
            key={s}
            className="scope-tab-btn"
            style={scopeTab === s ? { background: `${SCOPE_COLOR[s]}22`, color: SCOPE_COLOR[s] } : undefined}
            onClick={() => setScopeTab(s)}
          >
            {SCOPE_LABEL[s]}
          </button>
        ))}
      </div>

      {scopeTab === 1 && (
        <div className="cat-grid">
          <CategoryCard icon={Truck} title="รถพยาบาล" color={SCOPE_COLOR[1]}>
            <SelectField
              label="เชื้อเพลิง"
              value={scope1.ambulanceFuel}
              onChange={(v) => updateScope1("ambulanceFuel", v)}
              options={[{ value: "diesel", label: "ดีเซล" }, { value: "gasoline", label: "เบนซิน" }]}
            />
            <Field label="ปริมาณเชื้อเพลิง" value={scope1.ambulanceLiter} onChange={(v) => updateScope1("ambulanceLiter", v)} suffix="ลิตร" />
          </CategoryCard>

          <CategoryCard icon={Truck} title="รถยนต์ราชการ" color={SCOPE_COLOR[1]}>
            <SelectField
              label="เชื้อเพลิง"
              value={scope1.staffCarFuel}
              onChange={(v) => updateScope1("staffCarFuel", v)}
              options={[{ value: "gasoline", label: "เบนซิน" }, { value: "diesel", label: "ดีเซล" }]}
            />
            <Field label="ปริมาณเชื้อเพลิง" value={scope1.staffCarLiter} onChange={(v) => updateScope1("staffCarLiter", v)} suffix="ลิตร" />
          </CategoryCard>

          <CategoryCard icon={Fuel} title="Generator" color={SCOPE_COLOR[1]}>
            <Field label="ดีเซล" value={scope1.generatorLiter} onChange={(v) => updateScope1("generatorLiter", v)} suffix="ลิตร" />
          </CategoryCard>

          <CategoryCard icon={FlaskConical} title="ก๊าซทางการแพทย์" color={SCOPE_COLOR[1]}>
            <Field label="O₂ (ออกซิเจน)" value={scope1.o2Kg} onChange={(v) => updateScope1("o2Kg", v)} suffix="kg" />
            <Field label="N₂O (ไนตรัสออกไซด์)" value={scope1.n2oKg} onChange={(v) => updateScope1("n2oKg", v)} suffix="kg" />
            <Field label="LPG" value={scope1.lpgKg} onChange={(v) => updateScope1("lpgKg", v)} suffix="kg" />
          </CategoryCard>
        </div>
      )}

      {scopeTab === 2 && (
        <div className="cat-grid">
          <CategoryCard icon={Zap} title="การใช้ไฟฟ้า" color={SCOPE_COLOR[2]}>
            <SelectField
              label="เดือน"
              value={scope2.elecMonth}
              onChange={(v) => updateScope2("elecMonth", v)}
              options={MONTHS.map((m) => ({ value: m, label: m }))}
            />
            <Field label="หน่วยไฟ" value={scope2.elecKwh} onChange={(v) => updateScope2("elecKwh", v)} suffix="kWh" />
            <Field label="ค่าไฟ (สำหรับบันทึก ไม่ใช้คำนวณ)" value={scope2.elecCost} onChange={(v) => updateScope2("elecCost", v)} suffix="บาท" />
          </CategoryCard>
        </div>
      )}

      {scopeTab === 3 && (
        <div className="cat-grid">
          <CategoryCard icon={Droplets} title="น้ำประปา" color={SCOPE_COLOR[3]}>
            <Field label="ปริมาณการใช้น้ำ" value={scope3.waterM3} onChange={(v) => updateScope3("waterM3", v)} suffix="m³" />
          </CategoryCard>

          <CategoryCard icon={Trash2} title="ของเสีย" color={SCOPE_COLOR[3]}>
            <Field label="ขยะทั่วไป" value={scope3.wasteGeneralKg} onChange={(v) => updateScope3("wasteGeneralKg", v)} suffix="kg" />
            <Field label="ขยะติดเชื้อ" value={scope3.wasteInfectiousKg} onChange={(v) => updateScope3("wasteInfectiousKg", v)} suffix="kg" />
          </CategoryCard>

          <CategoryCard icon={FileText} title="การใช้กระดาษ" color={SCOPE_COLOR[3]}>
            <Field label="กระดาษ A4" value={scope3.paperReams} onChange={(v) => updateScope3("paperReams", v)} suffix="รีม" />
          </CategoryCard>

          <CategoryCard icon={Users} title="การเดินทางของบุคลากร" color={SCOPE_COLOR[3]}>
            <Field label="รถยนต์" value={scope3.staffCarKm} onChange={(v) => updateScope3("staffCarKm", v)} suffix="km" />
            <Field label="รถเมล์" value={scope3.staffBusKm} onChange={(v) => updateScope3("staffBusKm", v)} suffix="km" />
            <Field label="มอเตอร์ไซค์" value={scope3.staffMotoKm} onChange={(v) => updateScope3("staffMotoKm", v)} suffix="km" />
          </CategoryCard>

          <CategoryCard icon={Users} title="การเดินทางของผู้ป่วย" color={SCOPE_COLOR[3]}>
            <Field label="รถยนต์ส่วนตัว" value={scope3.patientCarKm} onChange={(v) => updateScope3("patientCarKm", v)} suffix="km" />
            <Field label="แท็กซี่" value={scope3.patientTaxiKm} onChange={(v) => updateScope3("patientTaxiKm", v)} suffix="km" />
            <Field label="รถโดยสารประจำทาง" value={scope3.patientBusKm} onChange={(v) => updateScope3("patientBusKm", v)} suffix="km" />
          </CategoryCard>
        </div>
      )}

      <div className="calc-footer">
        <button className="cta-btn" onClick={handleCalculate}>
          คำนวณและบันทึกผล <ArrowRight size={16} />
        </button>
      </div>
    </>
  );
}
