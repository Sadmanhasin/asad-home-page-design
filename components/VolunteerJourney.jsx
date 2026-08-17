export default function VolunteerJourney() {
  return (
    <section className="py-16 md:py-20 bg-surface-container-high px-margin-mobile md:px-margin-desktop">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-headline-lg text-headline-lg text-primary">Your Volunteer Journey</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-2 max-w-2xl mx-auto">
            From your first application to becoming an active member of the movement.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {/* Line connecting steps (desktop only) */}
          <div className="hidden md:block absolute top-[40px] left-[10%] right-[10%] h-[2px] bg-outline-variant/50 z-0"></div>
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center relative z-10 group">
            <div className="w-20 h-20 rounded-full bg-surface border-4 border-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm">
              <span className="font-headline-md text-primary">1</span>
            </div>
            <h3 className="font-headline-md text-[20px] text-primary mb-2">Apply &amp; Pay 30 BDT</h3>
            <button className="mt-2 bg-primary text-on-primary font-label-caps text-[12px] px-6 py-2 rounded-DEFAULT hover:bg-primary-container transition-colors duration-200">
              Apply Now
            </button>
          </div>
          {/* Step 2 */}
          <div className="flex flex-col items-center text-center relative z-10 group mt-6 md:mt-0">
            <div className="w-20 h-20 rounded-full bg-surface border-4 border-outline-variant flex items-center justify-center mb-4 group-hover:border-primary transition-colors duration-300 shadow-sm">
              <span className="font-headline-md text-on-surface-variant group-hover:text-primary transition-colors">2</span>
            </div>
            <h3 className="font-headline-md text-[20px] text-primary mb-2">Interview &amp; Shortlist</h3>
          </div>
          {/* Step 3 */}
          <div className="flex flex-col items-center text-center relative z-10 group mt-6 md:mt-0">
            <div className="w-20 h-20 rounded-full bg-surface border-4 border-outline-variant flex items-center justify-center mb-4 group-hover:border-primary transition-colors duration-300 shadow-sm overflow-hidden p-1">
              <img
                alt="Official Conversion"
                className="w-full h-full object-cover rounded-full"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtGc2613al1tES55Qa16yOb0ywMqk_nF4jLc1BgyTka0PxaGtULD8ZHt7L4oQGLG8gSK9Y89UakPxudawqHw_-BQO55nWDBlWoimkJlCbd1H8l6FNCcEcoNgsitZhk86BeF4IXb-a9u1cHOdbRc1WGno012gnpl_lB1KeDvKCe2Iw0yqlJnpCVSCO-3wNZGS7EfR8XtTi8ikhTApeJ_MfjGHvpY1LcmdFLudBiWfMr1hNswct3KNR_"
              />
            </div>
            <h3 className="font-headline-md text-[20px] text-primary mb-2">Official Conversion</h3>
          </div>
          {/* Step 4 */}
          <div className="flex flex-col items-center text-center relative z-10 group mt-6 md:mt-0">
            <div className="w-20 h-20 rounded-full bg-surface border-4 border-outline-variant flex items-center justify-center mb-4 group-hover:border-primary transition-colors duration-300 shadow-sm">
              <span className="font-headline-md text-on-surface-variant group-hover:text-primary transition-colors">4</span>
            </div>
            <h3 className="font-headline-md text-[20px] text-primary mb-2">Serve &amp; Rank Up</h3>
            <p className="font-body-md text-[12px] text-on-surface-variant mt-2 max-w-[200px]">
              New Volunteer → Active Volunteer → Contributor → Leader
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
