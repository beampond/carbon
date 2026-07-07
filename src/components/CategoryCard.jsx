import React from "react";

export default function CategoryCard({ icon: Icon, title, color, children }) {
  return (
    <div className="cat-card">
      <div className="cat-head">
        <span className="cat-icon" style={{ background: `${color}22`, color }}>
          <Icon size={15} />
        </span>
        <span className="cat-title">{title}</span>
      </div>
      {children}
    </div>
  );
}
