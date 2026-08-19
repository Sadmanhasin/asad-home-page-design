"use client";

import { useEffect, useState } from "react";

const stats = [
  { value: "1400+", label: "Volunteers" },
  { value: "7", label: "Sectors" },
  { value: "150", label: "Events" },
  { value: "120K+", label: "Lives Impacted" },
];

function CountUpStat({ value, start }) {
  const match = value.match(/^([\d,]+)([A-Za-z+]*)$/);
  const [display, setDisplay] = useState(match ? "0" : value);

  useEffect(() => {
    if (!start || !match) return;
    const target = parseInt(match[1].replace(/,/g, ""), 10);
    const suffix = match[2];
    const duration = 1200;
    const startTime = performance.now();
    let frame;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      setDisplay(`${current.toLocaleString()}${suffix}`);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start]);

  return <>{display}</>;
}

function StatBox({ stat, start }) {
  return (
    <div className="bg-[#6b2522] rounded-xl sm:rounded-2xl flex flex-col items-center justify-center gap-0.5 sm:gap-1 py-3 px-1 sm:py-6 sm:px-3 text-center">
      <span className="font-headline-lg text-[15px] sm:text-[32px] font-black text-white leading-none">
        <CountUpStat value={stat.value} start={start} />
      </span>
      <span className="font-label-caps text-[7px] sm:text-[12px] text-white/90 tracking-wide uppercase leading-tight">
        {stat.label}
      </span>
    </div>
  );
}

export default function ImpactStats() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="grid grid-cols-4 gap-1.5 sm:gap-4">
      {stats.map((stat) => (
        <StatBox key={stat.label} stat={stat} start={mounted} />
      ))}
    </div>
  );
}
