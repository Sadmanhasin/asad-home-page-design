const bullets = [
  "Volunteer-led tree plantation drives across school and college campuses.",
  "Awareness sessions on caring for saplings after planting.",
  "Part of ASAD's ongoing Nature & Environment sector work.",
];

// Only one stat is currently verified (200+ Trees Planted). The remaining
// slots are left as clearly-marked placeholders rather than invented numbers.
const stats = [
  { value: "200+", label: "Trees Planted" },
  { value: null, label: "Volunteer Squads" },
  { value: null, label: "Institutions Reached" },
  { value: null, label: "Learning Hours" },
];

export default function ProjectSpotlight() {
  return (
    <section className="relative py-8 md:py-10 px-margin-mobile md:px-margin-desktop overflow-hidden">
      <img
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqdmS6Y5iC67bxQZJYQAmuOVNBmejCEimQ05cSEN4j33D2-2-yXeKVkI3gwX_iaKDBvz5ysvjoqqpe_qBm6mvt633drmJtII9AsXNpVzy2W0uLnceKoUMOMly6UPzuqjgBWrczVCdpRN2ueqeG_y3ELSboswsyTAWvB8Kg6E5mcUBd9132GlFAAC16CeR4jHjj0MYMpMfdrMAzhwMYWIPjIjU1rSYyy7finiM1Uzrd8yxwOWcg0imH"
        alt="Project For Green Campus 9.0"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-inverse-surface/80"></div>
      <div className="relative z-10 max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">Featured Project</span>
          <h2 className="font-headline-lg text-[18px] md:text-[22px] font-bold text-white mt-2">
            Project For Green Campus 9.0
          </h2>
          <ul className="flex flex-col gap-2 mt-4">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-white/90 font-body-md text-[14px]">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0"></span>
                {b}
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="inline-block mt-6 bg-primary text-on-primary font-label-caps text-label-caps px-6 py-3 rounded-DEFAULT hover:bg-primary-container transition-all duration-200"
          >
            Donate to Project For Green Campus
          </a>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-3">
              <span className="font-headline-lg text-[16px] md:text-[18px] font-bold text-white block">
                {stat.value ?? "—"}
              </span>
              <span className="font-label-caps text-[9px] text-white/70 uppercase tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
