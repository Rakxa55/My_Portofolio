"use client";

import { statsData } from "@/lib/data";

export default function Stats() {
  return (
    <div className="container">
      <div className="stats reveal" aria-label="Ringkasan pencapaian">
        <h2 className="sr-only">Ringkasan Pencapaian</h2>
        {statsData.map((stat) => (
          <div key={stat.label} className="stat">
            <p className="stat-value">{stat.value}</p>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
