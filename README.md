# Hospital Carbon Footprint System (Frontend)

ระบบคำนวณ Carbon Footprint สำหรับโรงพยาบาล แบ่งตามมาตรฐาน Scope 1 / Scope 2 / Scope 3
เป็น Frontend ล้วน (React + Vite) คำนวณฝั่ง client ทั้งหมด ยังไม่ต่อ Backend

## เริ่มใช้งาน

```bash
npm install
npm run dev
```

เปิดเบราว์เซอร์ที่ลิงก์ซึ่ง Vite แสดงในเทอร์มินัล (ปกติคือ http://localhost:5173)

## สร้างไฟล์สำหรับ deploy

```bash
npm run build
```

ไฟล์ผลลัพธ์จะอยู่ในโฟลเดอร์ `dist/`

## โครงสร้างโปรเจกต์

```
src/
├── components/     UI ที่ใช้ซ้ำได้ (Sidebar, Field, SelectField, Ring, VitalsStrip, CategoryCard)
├── pages/          หน้าแต่ละหน้า (Dashboard, Calculator, Report, History, Setting, About)
├── data/           emissionFactor.js (ค่าปัจจัยการปล่อย), categories.js (หมวดกิจกรรม)
├── context/        CarbonContext.jsx — state กลางของทั้งแอป (ฟอร์ม, ประวัติ, การคำนวณ)
├── css/app.css     สไตล์ทั้งหมดของแอป
├── App.jsx
└── main.jsx
```

## หมายเหตุสำคัญ

- ค่าปัจจัยการปล่อย (Emission Factor) ใน `src/data/emissionFactor.js` เป็น **ค่าเริ่มต้นสำหรับสาธิต**
  ก่อนนำไปใช้รายงานผลจริง ควรปรับให้ตรงกับค่าที่ได้รับการรับรองจาก อบก. หรือมาตรฐาน GHG Protocol
- ประวัติการคำนวณเก็บอยู่ใน React state เท่านั้น (หายเมื่อรีเฟรชหน้า) หากต้องการให้จำข้อมูลถาวร
  แนะนำให้เพิ่ม `localStorage` ใน `CarbonContext.jsx` หรือเชื่อมต่อกับ Backend/ฐานข้อมูลจริง
