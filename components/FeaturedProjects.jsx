export default function FeaturedProjects() {
  return (
    <section className="py-16 md:py-20 bg-surface px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="mb-8">
        <h2 className="font-headline-lg text-headline-lg text-primary">From ideas to action.</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">Real initiatives. Real people. Real impact.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {/* Project 1 */}
        <div className="flex flex-col group cursor-pointer">
          <div className="overflow-hidden rounded-DEFAULT bg-surface-container-high h-[220px] md:h-[260px] mb-4">
            <img
              alt="Project For Green Campus 9.0"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqdmS6Y5iC67bxQZJYQAmuOVNBmejCEimQ05cSEN4j33D2-2-yXeKVkI3gwX_iaKDBvz5ysvjoqqpe_qBm6mvt633drmJtII9AsXNpVzy2W0uLnceKoUMOMly6UPzuqjgBWrczVCdpRN2ueqeG_y3ELSboswsyTAWvB8Kg6E5mcUBd9132GlFAAC16CeR4jHjj0MYMpMfdrMAzhwMYWIPjIjU1rSYyy7finiM1Uzrd8yxwOWcg0imH"
            />
          </div>
          <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase mb-2">Nature &amp; Environment</span>
          <h3 className="font-headline-md text-[24px] text-primary mb-3">Project For Green Campus 9.0</h3>
          <p className="font-body-md text-on-surface-variant mb-4 flex-grow">Tree plantation and environmental awareness initiatives across educational institutions.</p>
          <div className="inline-flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-DEFAULT w-fit">
            <span className="material-symbols-outlined text-primary text-[18px]">eco</span>
            <span className="font-label-caps text-[12px] font-bold text-primary">200+ Trees Planted</span>
          </div>
        </div>
        {/* Project 2 */}
        <div className="flex flex-col group cursor-pointer">
          <div className="overflow-hidden rounded-DEFAULT bg-surface-container-high h-[220px] md:h-[260px] mb-4">
            <img
              alt="Learning Beyond Entertainment"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbVDuk39rr7jKwsCWhOsj0uc5xzxcTVqeiaQ3PXufQ1fdIfJubIODVvjKP7gRarMaVYf1YL8Uvb9F86kPLBRHd65pmO_YYypFTQMkZxIVfvgadZXKZcsPdJYFQG7ZNFS3tIRxZjxS5pZuLUqgwzZq-55dxrexr70Gh9mnwX0bAa6Qe6iwssvpQdJol19skU2KkC3QhX2McqehsPFnYSgMF1aiAocO3048UN45CNwG7nJKcc6W_uniC"
            />
          </div>
          <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase mb-2">Education</span>
          <h3 className="font-headline-md text-[24px] text-primary mb-3">Learning Beyond Entertainment</h3>
          <p className="font-body-md text-on-surface-variant mb-4 flex-grow">Free educational and skill-development initiatives for young learners.</p>
          <div className="inline-flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-DEFAULT w-fit">
            <span className="material-symbols-outlined text-primary text-[18px]">group</span>
            <span className="font-label-caps text-[12px] font-bold text-primary">500+ Students Reached</span>
          </div>
        </div>
        {/* Project 3 */}
        <div className="flex flex-col group cursor-pointer">
          <div className="overflow-hidden rounded-DEFAULT bg-surface-container-high h-[220px] md:h-[260px] mb-4">
            <img
              alt="Blood Donation Campaigns"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvlGOj53S9g6GDKnXLsE26ZktwzD7rJUW8YHgyFs0zWGLZBpyktQmkzhU3jxY-yxrUvZ0xN8Co3SzWgBHjQaTUhvRHzg8akNV7lNdPBuYrvmPH21_5ePFE5FXNTofIu4aqSvgt-rlElBZdN__Bb9hVr-Xg1A1czR0_hsdSinvhkw5PLvyhPzvHa0M0u-aMQbg1_vo90OglAcU4IonoLkQDuoPhBnt5x9okYSFtr9i62xnNjS5Bo4yd"
            />
          </div>
          <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase mb-2">Blood Bank</span>
          <h3 className="font-headline-md text-[24px] text-primary mb-3">Blood Donation Campaigns</h3>
          <p className="font-body-md text-on-surface-variant mb-4 flex-grow">Connecting donors with people who urgently need blood.</p>
        </div>
      </div>
    </section>
  );
}
