import Reveal from "@/components/Reveal";
import { sectorColorClass } from "@/lib/sectorColors";

export default function FeaturedProjects() {
  return (
    <section className="py-10 md:py-14 bg-surface px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="mb-8">
        <h2 className="font-headline-lg text-[26px] md:text-[32px] font-bold text-primary">From ideas to action.</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {/* Project 1 */}
        <Reveal>
        <div className="flex flex-col bg-surface rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group cursor-pointer">
          <div className="relative overflow-hidden bg-surface-container-high h-[220px] md:h-[240px]">
            <img
              alt="Project For Green Campus 9.0"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqdmS6Y5iC67bxQZJYQAmuOVNBmejCEimQ05cSEN4j33D2-2-yXeKVkI3gwX_iaKDBvz5ysvjoqqpe_qBm6mvt633drmJtII9AsXNpVzy2W0uLnceKoUMOMly6UPzuqjgBWrczVCdpRN2ueqeG_y3ELSboswsyTAWvB8Kg6E5mcUBd9132GlFAAC16CeR4jHjj0MYMpMfdrMAzhwMYWIPjIjU1rSYyy7finiM1Uzrd8yxwOWcg0imH"
            />
            <span className={`absolute top-3 left-3 bg-surface/90 backdrop-blur-sm px-3 py-1.5 rounded-DEFAULT font-label-caps text-[11px] tracking-widest uppercase ${sectorColorClass("Nature & Environment")}`}>
              Nature &amp; Environment
            </span>
            <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-surface/90 backdrop-blur-sm px-3 py-1.5 rounded-DEFAULT">
              <span className="material-symbols-outlined text-primary text-[16px]">eco</span>
              <span className="font-label-caps text-[11px] font-bold text-primary">200+ Trees Planted</span>
            </div>
          </div>
          <div className="p-5 flex flex-col flex-1">
            {/* TODO: replace with the project's real date */}
            <div className="flex gap-4 items-start mb-3">
              <div className="flex flex-col items-center justify-center bg-surface-container-low border border-outline-variant rounded-DEFAULT w-16 h-16 shrink-0">
                <span className="font-headline-md text-[18px] text-primary leading-none">14</span>
                <span className="font-label-caps text-[9px] text-on-surface-variant">JUL</span>
              </div>
              <h3 className="font-headline-md text-[20px] md:text-[17px] text-primary pt-1 min-h-[52px] md:min-h-[44px]">Project For Green Campus 9.0</h3>
            </div>
            <p className="font-body-md text-on-surface-variant flex-grow">Tree plantation and environmental awareness initiatives across educational institutions.</p>
          </div>
        </div>
        </Reveal>
        {/* Project 2 */}
        <Reveal>
        <div className="flex flex-col bg-surface rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group cursor-pointer">
          <div className="relative overflow-hidden bg-surface-container-high h-[220px] md:h-[240px]">
            <img
              alt="Learning Beyond Entertainment"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbVDuk39rr7jKwsCWhOsj0uc5xzxcTVqeiaQ3PXufQ1fdIfJubIODVvjKP7gRarMaVYf1YL8Uvb9F86kPLBRHd65pmO_YYypFTQMkZxIVfvgadZXKZcsPdJYFQG7ZNFS3tIRxZjxS5pZuLUqgwzZq-55dxrexr70Gh9mnwX0bAa6Qe6iwssvpQdJol19skU2KkC3QhX2McqehsPFnYSgMF1aiAocO3048UN45CNwG7nJKcc6W_uniC"
            />
            <span className={`absolute top-3 left-3 bg-surface/90 backdrop-blur-sm px-3 py-1.5 rounded-DEFAULT font-label-caps text-[11px] tracking-widest uppercase ${sectorColorClass("Education")}`}>
              Education
            </span>
            <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-surface/90 backdrop-blur-sm px-3 py-1.5 rounded-DEFAULT">
              <span className="material-symbols-outlined text-primary text-[16px]">group</span>
              <span className="font-label-caps text-[11px] font-bold text-primary">500+ Students Reached</span>
            </div>
          </div>
          <div className="p-5 flex flex-col flex-1">
            {/* TODO: replace with the project's real date */}
            <div className="flex gap-4 items-start mb-3">
              <div className="flex flex-col items-center justify-center bg-surface-container-low border border-outline-variant rounded-DEFAULT w-16 h-16 shrink-0">
                <span className="font-headline-md text-[18px] text-primary leading-none">02</span>
                <span className="font-label-caps text-[9px] text-on-surface-variant">JUN</span>
              </div>
              <h3 className="font-headline-md text-[20px] md:text-[17px] text-primary pt-1 min-h-[52px] md:min-h-[44px]">Learning Beyond Entertainment</h3>
            </div>
            <p className="font-body-md text-on-surface-variant flex-grow">Free educational and skill-development initiatives for young learners.</p>
          </div>
        </div>
        </Reveal>
        {/* Project 3 */}
        <Reveal>
        <div className="flex flex-col bg-surface rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group cursor-pointer">
          <div className="relative overflow-hidden bg-surface-container-high h-[220px] md:h-[240px]">
            <img
              alt="Blood Donation Campaigns"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvlGOj53S9g6GDKnXLsE26ZktwzD7rJUW8YHgyFs0zWGLZBpyktQmkzhU3jxY-yxrUvZ0xN8Co3SzWgBHjQaTUhvRHzg8akNV7lNdPBuYrvmPH21_5ePFE5FXNTofIu4aqSvgt-rlElBZdN__Bb9hVr-Xg1A1czR0_hsdSinvhkw5PLvyhPzvHa0M0u-aMQbg1_vo90OglAcU4IonoLkQDuoPhBnt5x9okYSFtr9i62xnNjS5Bo4yd"
            />
            <span className={`absolute top-3 left-3 bg-surface/90 backdrop-blur-sm px-3 py-1.5 rounded-DEFAULT font-label-caps text-[11px] tracking-widest uppercase ${sectorColorClass("Blood Bank")}`}>
              Blood Bank
            </span>
          </div>
          <div className="p-5 flex flex-col flex-1">
            {/* TODO: replace with the project's real date */}
            <div className="flex gap-4 items-start mb-3">
              <div className="flex flex-col items-center justify-center bg-surface-container-low border border-outline-variant rounded-DEFAULT w-16 h-16 shrink-0">
                <span className="font-headline-md text-[18px] text-primary leading-none">19</span>
                <span className="font-label-caps text-[9px] text-on-surface-variant">MAY</span>
              </div>
              <h3 className="font-headline-md text-[20px] md:text-[17px] text-primary pt-1 min-h-[52px] md:min-h-[44px]">Blood Donation Campaigns</h3>
            </div>
            <p className="font-body-md text-on-surface-variant flex-grow">Connecting donors with people who urgently need blood.</p>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
