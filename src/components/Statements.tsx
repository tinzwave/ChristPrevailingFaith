"use client";

import { useRef, useState } from "react";
import { statements } from "@/lib/church";

export default function Statements() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % statements.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + statements.length) % statements.length;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const s = statements[active];

  return (
    <div className="statements">
      <div className="tabs" role="tablist" aria-label="Our vision, mission and mandate">
        {statements.map((st, i) => (
          <button
            key={st.key}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`tab-${st.key}`}
            aria-selected={active === i}
            aria-controls={`panel-${st.key}`}
            tabIndex={active === i ? 0 : -1}
            className="tab"
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="tab__num">0{i + 1}</span>
            {st.label}
          </button>
        ))}
      </div>

      <div
        key={s.key}
        role="tabpanel"
        id={`panel-${s.key}`}
        aria-labelledby={`tab-${s.key}`}
        className="statement"
      >
        <p className="eyebrow eyebrow--gold">{s.label} Statement</p>
        <h3 className="statement__heading">{s.heading}</h3>
        <p className="statement__body">{s.body}</p>
      </div>
    </div>
  );
}
