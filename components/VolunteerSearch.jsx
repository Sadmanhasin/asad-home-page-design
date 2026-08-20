"use client";

import { useState } from "react";

// DUMMY placeholder volunteers — replace with the real volunteer database.
const volunteers = [
  {
    name: "Rafiul Islam",
    volunteerId: "ASAD-2201",
    rank: "Senior Volunteer",
    joined: "2022",
    photo: "https://ui-avatars.com/api/?name=Rafiul+Islam&background=6b1a1a&color=fff&size=128",
  },
  {
    name: "Tania Akter",
    volunteerId: "ASAD-2305",
    rank: "Volunteer",
    joined: "2023",
    photo: "https://ui-avatars.com/api/?name=Tania+Akter&background=7e1f31&color=fff&size=128",
  },
  {
    name: "Kamrul Hasan",
    volunteerId: "ASAD-2410",
    rank: "Squad Lead",
    joined: "2024",
    photo: "https://ui-avatars.com/api/?name=Kamrul+Hasan&background=8a5a1f&color=fff&size=128",
  },
];

export default function VolunteerSearch() {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const result = q
    ? volunteers.find(
        (v) => v.name.toLowerCase().includes(q) || v.volunteerId.toLowerCase().includes(q)
      )
    : null;

  return (
    <section className="py-10 md:py-14 bg-surface px-margin-mobile md:px-margin-desktop">
      <div className="max-w-container-max mx-auto max-w-lg">
        <div className="text-center mb-6">
          <h2 className="font-headline-lg text-[24px] md:text-[28px] font-bold text-primary">Find a Volunteer</h2>
        </div>

        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
            search
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or volunteer ID..."
            className="w-full pl-11 pr-4 py-3.5 rounded-full border border-outline-variant bg-surface text-[14px] text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary transition-colors duration-200"
          />
        </div>

        {q && (
          <div className="mt-5">
            {result ? (
              <div className="flex items-center gap-4 bg-surface-container-low border border-outline-variant/50 rounded-2xl p-5 shadow-sm">
                <img
                  src={result.photo}
                  alt={result.name}
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-secondary/30 shrink-0"
                />
                <div className="flex-1">
                  <h3 className="font-headline-md text-[16px] text-on-surface">{result.name}</h3>
                  <p className="font-body-md text-[13px] text-on-surface-variant mt-0.5">ID: {result.volunteerId}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="font-label-caps text-[10px] text-on-secondary bg-secondary px-2.5 py-1 rounded-full uppercase tracking-wide">
                      {result.rank}
                    </span>
                    <span className="font-body-md text-[12px] text-on-surface-variant">
                      {result.joined} – Present
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-center font-body-md text-[14px] text-on-surface-variant py-4">
                No volunteer found for &ldquo;{query}&rdquo;.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
