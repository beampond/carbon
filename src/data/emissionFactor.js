// emissionFactor.js
//
// ค่าเริ่มต้นสำหรับสาธิตการทำงานของระบบเท่านั้น
// หากนำไปใช้รายงานผลจริง ควรอ้างอิงค่าที่ได้รับการรับรองจากหน่วยงานที่เกี่ยวข้อง
// เช่น องค์การบริหารจัดการก๊าซเรือนกระจก (อบก.) หรือมาตรฐาน GHG Protocol

export const emissionFactor = {
  dieselLiter: 2.68,       // Scope 1: ลิตรดีเซล -> kgCO2e
  gasolineLiter: 2.31,     // Scope 1: ลิตรเบนซิน -> kgCO2e
  medicalO2: 0.548,        // Scope 1: ออกซิเจนทางการแพทย์ ต่อ kg
  medicalN2O: 298,         // Scope 1: ไนตรัสออกไซด์ ต่อ kg (GWP สูง)
  medicalLPG: 2.98,        // Scope 1: LPG ต่อ kg
  electricity: 0.4999,     // Scope 2: ไฟฟ้า ต่อ kWh (ค่ามาตรฐานประเทศไทย)
  water: 0.344,            // Scope 3: น้ำประปา ต่อ m3
  wasteGeneral: 0.45,      // Scope 3: ขยะทั่วไป ต่อ kg
  wasteInfectious: 2.3,    // Scope 3: ขยะติดเชื้อ (เผาทำลาย) ต่อ kg
  paperRing: 11.25,        // Scope 3: กระดาษ A4 ต่อ 1 รีม
  travelCar: 0.192,        // Scope 3: รถยนต์ ต่อ km
  travelBus: 0.105,        // Scope 3: รถเมล์ / รถบัส ต่อ km
  travelMotorcycle: 0.113, // Scope 3: มอเตอร์ไซค์ ต่อ km
  travelTaxi: 0.192,       // Scope 3: แท็กซี่ ต่อ km
};

export const SCOPE_COLOR = { 1: "#E8735A", 2: "#4AA8E8", 3: "#B98CE8" };

export const SCOPE_LABEL = {
  1: "Scope 1 · ปล่อยตรง",
  2: "Scope 2 · ไฟฟ้า",
  3: "Scope 3 · ปล่อยทางอ้อม",
};

export const MONTHS = [
  "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
  "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม",
];
