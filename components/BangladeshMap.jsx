"use client";

import { useEffect, useRef, useState } from "react";
import districtData from "@/data/bd-districts.json";

const { viewW, viewH, districts } = districtData;

// TODO: populate with real per-district volunteer/activity counts when
// available. Shape: { "District Name": number }. Left empty on purpose —
// no invented figures.
const activityCounts = {};

export default function BangladeshMap() {
  const svgRef = useRef(null);
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="flex flex-col gap-4">
      <div className="flex justify-center">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${viewW} ${viewH}`}
          className="w-full max-w-[360px] h-auto"
          role="img"
          aria-label="Interactive map of Bangladesh's 64 districts"
        >
          {districts.map((d, i) => {
            const isActive = active === d.name;
            const count = activityCounts[d.name];
            return (
              <path
                key={d.name}
                d={d.path}
                role="button"
                tabIndex={0}
                aria-label={`${d.name}, ${d.division} division${count ? ` — ${count} activities` : ""}`}
                onClick={() => setActive((cur) => (cur === d.name ? null : d.name))}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActive((cur) => (cur === d.name ? null : d.name))}
                className={`cursor-pointer outline-none stroke-surface transition-colors duration-150 hover:fill-primary-container ${
                  isActive ? "fill-secondary" : "fill-primary/25"
                }`}
                style={{
                  strokeWidth: 0.75,
                  opacity: visible ? 1 : 0,
                  transition: `opacity 500ms ease-out ${Math.min(i * 4, 400)}ms, fill 150ms ease`,
                }}
              >
                <title>{`${d.name}, ${d.division} Division${count ? ` — ${count} activities` : " — no data yet"}`}</title>
              </path>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
