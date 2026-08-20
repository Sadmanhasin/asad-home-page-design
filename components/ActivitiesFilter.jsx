"use client";

import { useState } from "react";
import { sectorColorClass } from "@/lib/sectorColors";

function EventCard({ event, isPast }) {
  return (
    <div className="flex flex-col bg-surface rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
      <div className="relative overflow-hidden bg-surface-container-high h-[200px]">
        <img
          src={event.image}
          alt={event.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span
          className={`absolute top-3 left-3 bg-surface/90 backdrop-blur-sm px-3 py-1.5 rounded-DEFAULT font-label-caps text-[11px] tracking-widest uppercase ${sectorColorClass(
            event.sector
          )}`}
        >
          {event.sector}
        </span>
        {!isPast && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-secondary text-on-secondary px-3 py-1.5 rounded-DEFAULT">
            <span className="w-1.5 h-1.5 bg-on-secondary rounded-full animate-pulse"></span>
            <span className="font-label-caps text-[10px]">{event.status}</span>
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex gap-4 items-start mb-3">
          <div className="flex flex-col items-center justify-center bg-surface-container-low border border-outline-variant rounded-DEFAULT w-16 h-16 shrink-0">
            <span className="font-headline-md text-[18px] text-primary leading-none">{event.date.day}</span>
            <span className="font-label-caps text-[9px] text-on-surface-variant">{event.date.month}</span>
          </div>
          <h3 className="font-headline-md text-[17px] text-primary pt-1">{event.name}</h3>
        </div>
        {event.location && (
          <p className="font-body-md text-on-surface-variant text-[13px] flex items-center gap-1 mb-2">
            <span className="material-symbols-outlined text-[15px]">location_on</span> {event.location}
          </p>
        )}
        <p className="font-body-md text-on-surface-variant text-[13px] flex-grow">{event.description}</p>
      </div>
    </div>
  );
}

export default function ActivitiesFilter({ upcomingEvents, pastEvents }) {
  const [query, setQuery] = useState("");
  const [selectedSectors, setSelectedSectors] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);

  const allSectors = [...new Set([...upcomingEvents, ...pastEvents].map((e) => e.sector))];

  const toggleSector = (sector) => {
    setSelectedSectors((prev) =>
      prev.includes(sector) ? prev.filter((s) => s !== sector) : [...prev, sector]
    );
  };

  const matchesFilter = (event) => {
    const q = query.toLowerCase();
    const matchesQuery =
      event.name.toLowerCase().includes(q) || event.description.toLowerCase().includes(q);
    const matchesSector = selectedSectors.length === 0 || selectedSectors.includes(event.sector);
    return matchesQuery && matchesSector;
  };

  const filteredUpcoming = upcomingEvents.filter(matchesFilter);
  const filteredPast = pastEvents.filter(matchesFilter);

  return (
    <>
      <section className="py-6 md:py-8 bg-surface-container-low px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto flex items-center gap-2">
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
              search
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search activities..."
              className="w-full pl-10 pr-4 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface text-[14px] text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary transition-colors duration-200"
            />
          </div>
          <div className="relative shrink-0">
            <button
              onClick={() => setFilterOpen((o) => !o)}
              aria-label="Filter by sector"
              className={`w-11 h-[42px] flex items-center justify-center rounded-DEFAULT border transition-colors duration-200 ${
                selectedSectors.length > 0
                  ? "border-primary text-primary bg-primary/5"
                  : "border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary"
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">filter_list</span>
            </button>
            {filterOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-surface border border-outline-variant rounded-DEFAULT shadow-lg z-10 overflow-hidden">
                <div className="px-4 py-2.5 border-b border-outline-variant/40 flex items-center justify-between">
                  <span className="font-label-caps text-[11px] text-on-surface-variant uppercase tracking-wide">
                    Filter by Sector
                  </span>
                  {selectedSectors.length > 0 && (
                    <button
                      onClick={() => setSelectedSectors([])}
                      className="font-label-caps text-[10px] text-primary hover:underline"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {allSectors.map((sector) => (
                    <label
                      key={sector}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-[13px] font-body-md text-on-surface hover:bg-surface-container-low transition-colors duration-200 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedSectors.includes(sector)}
                        onChange={() => toggleSector(sector)}
                        className="accent-primary w-4 h-4"
                      />
                      {sector}
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-surface px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto">
          <h2 className="font-headline-lg text-[22px] md:text-[26px] font-bold text-primary mb-6">Upcoming</h2>
          {filteredUpcoming.length === 0 ? (
            <p className="font-body-md text-on-surface-variant text-[14px]">No upcoming activities found.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {filteredUpcoming.map((event) => (
                <EventCard key={event.name} event={event} isPast={false} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-10 md:py-14 bg-surface-container-low px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto">
          <h2 className="font-headline-lg text-[22px] md:text-[26px] font-bold text-primary mb-6">Past Events</h2>
          {filteredPast.length === 0 ? (
            <p className="font-body-md text-on-surface-variant text-[14px]">No past events found.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {filteredPast.map((event) => (
                <EventCard key={event.name} event={event} isPast={true} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
