import React, { createContext, useContext, useMemo, useState } from "react";
import { emissionFactor } from "../data/emissionFactor.js";
import { CATEGORY_META } from "../data/categories.js";

const CarbonContext = createContext(null);

const num = (v) => (v === "" || v === undefined || isNaN(v) ? 0 : parseFloat(v));

const initialScope1 = {
  ambulanceFuel: "diesel",
  ambulanceLiter: "",
  staffCarFuel: "gasoline",
  staffCarLiter: "",
  generatorLiter: "",
  o2Kg: "",
  n2oKg: "",
  lpgKg: "",
};

const initialScope2 = {
  elecMonth: "กรกฎาคม",
  elecKwh: "",
  elecCost: "",
};

const initialScope3 = {
  waterM3: "",
  wasteGeneralKg: "",
  wasteInfectiousKg: "",
  paperReams: "",
  staffCarKm: "",
  staffBusKm: "",
  staffMotoKm: "",
  patientCarKm: "",
  patientTaxiKm: "",
  patientBusKm: "",
};

export function CarbonProvider({ children }) {
  const [facility, setFacility] = useState({
    name: "โรงพยาบาลตัวอย่าง",
    building: "อาคารผู้ป่วยนอก",
    department: "งานอาชีวอนามัยและสิ่งแวดล้อม",
    month: "กรกฎาคม",
    year: "2569",
  });

  const [scope1, setScope1] = useState(initialScope1);
  const [scope2, setScope2] = useState(initialScope2);
  const [scope3, setScope3] = useState(initialScope3);

  const [history, setHistory] = useState([]);
  const [reportId, setReportId] = useState(null);

  const updateField = (setter) => (field, value) => setter((s) => ({ ...s, [field]: value }));
  const updateScope1 = updateField(setScope1);
  const updateScope2 = updateField(setScope2);
  const updateScope3 = updateField(setScope3);

  const calculate = () => {
    const ambulanceFactor = scope1.ambulanceFuel === "diesel" ? emissionFactor.dieselLiter : emissionFactor.gasolineLiter;
    const staffCarFactor = scope1.staffCarFuel === "diesel" ? emissionFactor.dieselLiter : emissionFactor.gasolineLiter;

    const categories = {
      ambulance: num(scope1.ambulanceLiter) * ambulanceFactor,
      staffCar: num(scope1.staffCarLiter) * staffCarFactor,
      generator: num(scope1.generatorLiter) * emissionFactor.dieselLiter,
      medicalGas:
        num(scope1.o2Kg) * emissionFactor.medicalO2 +
        num(scope1.n2oKg) * emissionFactor.medicalN2O +
        num(scope1.lpgKg) * emissionFactor.medicalLPG,
      electricity: num(scope2.elecKwh) * emissionFactor.electricity,
      water: num(scope3.waterM3) * emissionFactor.water,
      wasteGeneral: num(scope3.wasteGeneralKg) * emissionFactor.wasteGeneral,
      wasteInfectious: num(scope3.wasteInfectiousKg) * emissionFactor.wasteInfectious,
      paper: num(scope3.paperReams) * emissionFactor.paperRing,
      staffTravel:
        num(scope3.staffCarKm) * emissionFactor.travelCar +
        num(scope3.staffBusKm) * emissionFactor.travelBus +
        num(scope3.staffMotoKm) * emissionFactor.travelMotorcycle,
      patientTravel:
        num(scope3.patientCarKm) * emissionFactor.travelCar +
        num(scope3.patientTaxiKm) * emissionFactor.travelTaxi +
        num(scope3.patientBusKm) * emissionFactor.travelBus,
    };

    const scopeTotals = { 1: 0, 2: 0, 3: 0 };
    CATEGORY_META.forEach((c) => {
      scopeTotals[c.scope] += categories[c.key] || 0;
    });
    const total = scopeTotals[1] + scopeTotals[2] + scopeTotals[3];

    const entry = {
      id: Date.now(),
      month: scope2.elecMonth,
      year: facility.year,
      savedAt: new Date().toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" }),
      categories,
      scopeTotals,
      total,
    };

    setHistory((h) => [entry, ...h]);
    setReportId(entry.id);
    return entry;
  };

  const current = history[0] || null;
  const reportEntry = useMemo(
    () => history.find((h) => h.id === reportId) || current,
    [history, reportId, current]
  );

  const value = {
    facility, setFacility,
    scope1, updateScope1,
    scope2, updateScope2,
    scope3, updateScope3,
    history, calculate,
    current, reportEntry, setReportId,
  };

  return <CarbonContext.Provider value={value}>{children}</CarbonContext.Provider>;
}

export function useCarbon() {
  const ctx = useContext(CarbonContext);
  if (!ctx) throw new Error("useCarbon must be used within a CarbonProvider");
  return ctx;
}
