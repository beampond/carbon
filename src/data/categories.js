// categories.js
// รายการหมวดกิจกรรมทั้งหมด ผูกกับ Scope และไอคอนที่ใช้แสดงผล

import { Truck, Fuel, FlaskConical, Zap, Droplets, Trash2, FileText, Users } from "lucide-react";

export const CATEGORY_META = [
  { key: "ambulance", label: "รถพยาบาล", scope: 1, icon: Truck },
  { key: "staffCar", label: "รถยนต์ราชการ", scope: 1, icon: Truck },
  { key: "generator", label: "Generator", scope: 1, icon: Fuel },
  { key: "medicalGas", label: "ก๊าซทางการแพทย์", scope: 1, icon: FlaskConical },
  { key: "electricity", label: "ไฟฟ้า", scope: 2, icon: Zap },
  { key: "water", label: "น้ำประปา", scope: 3, icon: Droplets },
  { key: "wasteGeneral", label: "ขยะทั่วไป", scope: 3, icon: Trash2 },
  { key: "wasteInfectious", label: "ขยะติดเชื้อ", scope: 3, icon: Trash2 },
  { key: "paper", label: "กระดาษ", scope: 3, icon: FileText },
  { key: "staffTravel", label: "การเดินทางบุคลากร", scope: 3, icon: Users },
  { key: "patientTravel", label: "การเดินทางผู้ป่วย", scope: 3, icon: Users },
];
