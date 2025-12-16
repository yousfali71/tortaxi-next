import React from "react";
import Section from "./Section";

export default function KpiBand({ id }) {
  return (
    <Section id={id} variant="dark" className="tt-kpis">
      <div className="tt-kpis__grid">
        <div className="tt-kpi">
          <span className="dot" />
          100k+ genomförda resor
        </div>
        <div className="tt-kpi">
          <span className="dot" />
          Omsättning 2021–2025 ↑
        </div>
        <div className="tt-kpi">
          <span className="dot" />
          24/7 driftcentral
        </div>
        <div className="tt-kpi">
          <span className="dot" />
          På väg till fler städer
        </div>
      </div>
    </Section>
  );
}
