import React from "react";

export default function Ring({ segments, total, size = 200, stroke = 16, centerLabel, centerSub }) {
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const safeTotal = total || 1;

  let acc = 0;
  const drawn = segments.map((s) => {
    const frac = s.value / safeTotal;
    const dash = frac * circumference;
    const seg = { ...s, dash, gap: circumference - dash, offset: -acc };
    acc += dash;
    return seg;
  });

  return (
    <div className="ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1C2740" strokeWidth={stroke} />
        {total > 0 &&
          drawn.map((s, i) => (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth={stroke}
              strokeDasharray={`${s.dash} ${s.gap}`}
              strokeDashoffset={s.offset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              className="ring-segment"
            />
          ))}
      </svg>
      <div className="ring-center">
        <span className="ring-total mono">{centerLabel}</span>
        {centerSub && <span className="ring-sub">{centerSub}</span>}
      </div>
    </div>
  );
}
