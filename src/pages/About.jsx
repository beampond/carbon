import React from "react";
import { SCOPE_COLOR } from "../data/emissionFactor.js";

export default function About() {
  return (
    <>
      <div className="page-head">
        <div><h1>เกี่ยวกับ Carbon Footprint</h1></div>
      </div>

      <div className="about-block">
        <h3>Carbon Footprint คืออะไร</h3>
        <p>
          ปริมาณก๊าซเรือนกระจกทั้งหมดที่เกิดขึ้นจากกิจกรรมของหน่วยงาน วัดในหน่วย kgCO₂e
          สำหรับโรงพยาบาล กิจกรรมเหล่านี้ครอบคลุมทั้งพลังงาน การเดินทาง ก๊าซทางการแพทย์
          และของเสีย ซึ่งล้วนมีผลต่อปริมาณการปล่อยก๊าซเรือนกระจกโดยรวม
        </p>
      </div>

      <div className="about-block">
        <h3>โครงสร้าง Scope 1 / 2 / 3</h3>
        <div className="about-scope-row">
          <span className="about-dot" style={{ background: SCOPE_COLOR[1] }} />
          <p>
            <strong style={{ color: "var(--text)" }}>Scope 1</strong> การปล่อยก๊าซเรือนกระจกโดยตรงจากแหล่งที่หน่วยงานเป็นเจ้าของหรือควบคุมเอง
            เช่น การเผาไหม้เชื้อเพลิงของรถพยาบาล รถราชการ เครื่องกำเนิดไฟฟ้า และการใช้ก๊าซทางการแพทย์บางชนิด
          </p>
        </div>
        <div className="about-scope-row">
          <span className="about-dot" style={{ background: SCOPE_COLOR[2] }} />
          <p>
            <strong style={{ color: "var(--text)" }}>Scope 2</strong> การปล่อยก๊าซเรือนกระจกทางอ้อมจากการใช้พลังงานไฟฟ้าที่ซื้อจากภายนอก
            คำนวณจากปริมาณหน่วยไฟฟ้าคูณค่าปัจจัยการปล่อยของระบบไฟฟ้า
          </p>
        </div>
        <div className="about-scope-row">
          <span className="about-dot" style={{ background: SCOPE_COLOR[3] }} />
          <p>
            <strong style={{ color: "var(--text)" }}>Scope 3</strong> การปล่อยก๊าซเรือนกระจกทางอ้อมอื่น ๆ ที่เกิดขึ้นในห่วงโซ่กิจกรรมของหน่วยงาน
            เช่น น้ำประปา ของเสียทั่วไปและของเสียติดเชื้อ การใช้กระดาษ รวมถึงการเดินทางของบุคลากรและผู้ป่วย
            ซึ่งมักมีสัดส่วนมากที่สุดในโรงพยาบาล
          </p>
        </div>
      </div>

      <div className="about-block">
        <h3>หมายเหตุเรื่องค่าปัจจัยการปล่อย</h3>
        <p>
          ค่าปัจจัยการปล่อย (Emission Factor) ที่ใช้ในระบบนี้เป็นค่าเริ่มต้นเพื่อสาธิตการทำงานเท่านั้น
          หากนำไปใช้รายงานผลจริง ควรอ้างอิงค่าที่ได้รับการรับรองจากหน่วยงานที่เกี่ยวข้อง เช่น
          องค์การบริหารจัดการก๊าซเรือนกระจก (อบก.) หรือมาตรฐาน GHG Protocol
        </p>
      </div>
    </>
  );
}
