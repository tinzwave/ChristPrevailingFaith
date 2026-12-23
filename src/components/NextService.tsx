"use client";

import { useEffect, useState } from "react";
import { services } from "@/lib/church";

const LAGOS_OFFSET_MS = 60 * 60 * 1000; // West Africa Time, UTC+1, no DST
const LIVE_WINDOW_MS = 3 * 60 * 60 * 1000;

function computeNext(now: number) {
  // Work in "Lagos wall-clock" by shifting to UTC+1 and using UTC getters.
  const lagos = new Date(now + LAGOS_OFFSET_MS);
  let best: { service: (typeof services)[number]; start: number } | null = null;

  for (const s of services) {
    for (let add = -1; add <= 7; add++) {
      const d = new Date(
        Date.UTC(lagos.getUTCFullYear(), lagos.getUTCMonth(), lagos.getUTCDate() + add, s.hour, s.minute),
      );
      if (d.getUTCDay() !== s.weekday) continue;
      const start = d.getTime() - LAGOS_OFFSET_MS;
      if (start + LIVE_WINDOW_MS <= now) continue;
      if (!best || start < best.start) best = { service: s, start };
    }
  }
  return best!;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function NextService() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- clock must start on the client only
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now === null) {
    return (
      <div className="next-service" aria-hidden="true">
        <span className="next-service__label">Next service</span>
        <span className="next-service__title">&nbsp;</span>
      </div>
    );
  }

  const { service, start } = computeNext(now);
  const diff = start - now;
  const live = diff <= 0;
  const d = Math.floor(Math.max(diff, 0) / 86400000);
  const h = Math.floor((Math.max(diff, 0) % 86400000) / 3600000);
  const m = Math.floor((Math.max(diff, 0) % 3600000) / 60000);
  const s = Math.floor((Math.max(diff, 0) % 60000) / 1000);

  return (
    <div className="next-service" role="status" aria-live="off">
      <div>
        <span className="next-service__label">
          {live ? (
            <>
              <i className="live-dot" /> Happening now
            </>
          ) : (
            "Next service"
          )}
        </span>
        <span className="next-service__title">
          {service.day} · {service.title}
        </span>
      </div>
      {!live && (
        <div className="countdown" aria-label={`Starts in ${d} days ${h} hours ${m} minutes`}>
          {[
            [d, "Days"],
            [h, "Hrs"],
            [m, "Min"],
            [s, "Sec"],
          ].map(([v, l]) => (
            <span key={l as string} className="countdown__unit">
              <b>{pad(v as number)}</b>
              <small>{l}</small>
            </span>
          ))}
        </div>
      )}
      {live && <span className="next-service__time">Started {service.time}. Come in, there&apos;s a seat for you.</span>}
    </div>
  );
}
