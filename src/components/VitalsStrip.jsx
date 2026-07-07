import React from "react";

export default function VitalsStrip({ points }) {
  const w = 760;
  const h = 64;
  const data = points.length ? points : [0.4, 0.5, 0.42, 0.6, 0.55, 0.7, 0.5];
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const step = w / (data.length - 1 || 1);
  const path = data
    .map((v, i) => `${i === 0 ? "M" : "L"} ${i * step} ${h - ((v - min) / range) * (h - 12) - 6}`)
    .join(" ");

  return (
    <div className="vitals">
      <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <path d={path} fill="none" stroke="#4CAF6D" strokeWidth="2" className="vitals-path" />
        {data.map((v, i) => (
          <circle key={i} cx={i * step} cy={h - ((v - min) / range) * (h - 12) - 6} r="2.5" fill="#4CAF6D" />
        ))}
      </svg>
    </div>
  );
}
