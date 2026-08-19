import { sectorColorClass } from "@/lib/sectorColors";

const upcomingProjects = [
  {
    date: { day: "24", month: "AUG" },
    sector: "Nature & Environment",
    name: "Project For Green Campus",
    location: "Dhaka",
    description:
      "Volunteers will plant saplings across the campus and run short awareness sessions with students on caring for the trees afterward.",
  },
  // Demo placeholder entry — replace with the next real upcoming project.
  {
    date: { day: "10", month: "SEP" },
    sector: "Blood Bank",
    name: "Blood Donation Drive",
    location: "Chittagong",
    description:
      "A one-day blood donation camp run with local hospitals. Volunteers help with registration, donor care and spreading the word beforehand.",
  },
];

export default function UpcomingProjects() {
  return (
    <div className="flex flex-col justify-center">
      <h2 className="font-headline-lg text-[24px] md:text-[28px] font-bold text-primary mb-8">What&rsquo;s happening next?</h2>
      <div className="flex flex-col">
        {upcomingProjects.map((project, i) => (
          <div
            key={project.name}
            className={`flex gap-6 items-start group py-6 first:pt-0 last:pb-0 ${
              i < upcomingProjects.length - 1 ? "border-b border-outline-variant/20" : ""
            }`}
          >
            <div className="flex flex-col items-center justify-center bg-surface border border-outline-variant rounded-DEFAULT w-20 h-20 shrink-0">
              <span className="font-headline-md text-[24px] text-primary leading-none">{project.date.day}</span>
              <span className="font-label-caps text-label-caps text-on-surface-variant">{project.date.month}</span>
            </div>
            <div className="flex flex-col flex-1">
              <div className="flex items-center justify-between gap-3 mb-1">
                <span className={`font-label-caps text-[10px] tracking-widest uppercase ${sectorColorClass(project.sector)}`}>
                  {project.sector}
                </span>
                <span className="font-body-md text-on-surface-variant text-[11px] flex items-center gap-1 shrink-0">
                  <span className="material-symbols-outlined text-[13px]">location_on</span> {project.location}
                </span>
              </div>
              <h3 className="font-headline-md text-[20px] text-primary group-hover:text-tertiary transition-colors">
                {project.name}
              </h3>
              <p className="font-body-md text-on-surface-variant text-[13px] mt-2">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
