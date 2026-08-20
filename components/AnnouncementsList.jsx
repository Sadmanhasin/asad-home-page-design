"use client";

import { useState } from "react";

export default function AnnouncementsList({ announcements }) {
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [expanded, setExpanded] = useState(null);
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = announcements
    .filter((a) => a.title.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      const diff = new Date(a.dateISO) - new Date(b.dateISO);
      return sortOrder === "newest" ? -diff : diff;
    });

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
            search
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search announcements..."
            className="w-full pl-10 pr-4 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface text-[14px] text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary transition-colors duration-200"
          />
        </div>
        <div className="relative shrink-0">
          <button
            onClick={() => setFilterOpen((o) => !o)}
            aria-label="Filter"
            className="w-11 h-[42px] flex items-center justify-center rounded-DEFAULT border border-outline-variant bg-surface text-on-surface-variant hover:text-primary hover:border-primary transition-colors duration-200"
          >
            <span className="material-symbols-outlined text-[20px]">filter_list</span>
          </button>
          {filterOpen && (
            <div className="absolute right-0 mt-2 w-44 bg-surface border border-outline-variant rounded-DEFAULT shadow-lg z-10 overflow-hidden">
              {[
                { value: "newest", label: "Newest First" },
                { value: "oldest", label: "Oldest First" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    setSortOrder(opt.value);
                    setFilterOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-[13px] font-body-md hover:bg-surface-container-low transition-colors duration-200 ${
                    sortOrder === opt.value ? "text-primary font-bold" : "text-on-surface"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-surface border border-outline-variant/50 rounded-xl divide-y divide-outline-variant/30 shadow-sm">
        {filtered.length === 0 && (
          <p className="p-6 text-center text-on-surface-variant font-body-md text-[14px]">No announcements found.</p>
        )}
        {filtered.map((item) => {
          const isOpen = expanded === item.title;
          return (
            <div key={item.title}>
              <button
                onClick={() => setExpanded(isOpen ? null : item.title)}
                className="w-full flex items-start gap-5 p-6 md:p-7 text-left hover:bg-surface-container-low transition-colors duration-200"
              >
                <div className="flex flex-col items-center justify-center bg-surface-container-low border border-outline-variant rounded-DEFAULT w-16 h-16 shrink-0">
                  <span className="font-headline-md text-[18px] text-primary leading-none">{item.date.day}</span>
                  <span className="font-label-caps text-[9px] text-on-surface-variant">{item.date.month}</span>
                </div>
                <div className="flex-1 pt-1">
                  <p className="font-body-lg text-[16px] font-bold text-on-surface leading-snug">{item.title}</p>
                  <p className="hidden md:block font-body-md text-[13px] text-on-surface-variant mt-1 line-clamp-1">
                    {item.detail}
                  </p>
                </div>
                <span
                  className="material-symbols-outlined text-on-surface-variant shrink-0 mt-2 transition-transform duration-200"
                  style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                >
                  keyboard_arrow_down
                </span>
              </button>
              <div
                className="overflow-hidden transition-[max-height,opacity] duration-300 ease-out"
                style={{ maxHeight: isOpen ? "200px" : "0px", opacity: isOpen ? 1 : 0 }}
              >
                <div className="px-6 md:px-7 pb-6 md:pb-7 pl-[100px] md:pl-[108px]">
                  <p className="font-body-md text-[14px] text-on-surface-variant">{item.detail}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
