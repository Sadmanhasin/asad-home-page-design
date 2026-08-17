export default function About() {
  return (
    <section className="py-16 md:py-20 bg-surface-container-low">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative h-[360px] md:h-[440px]">
            <img
              className="w-full h-full object-cover rounded-DEFAULT filter grayscale hover:grayscale-0 transition-all duration-700"
              alt="A sophisticated black and white documentary-style photograph of young Bangladeshi leaders planning a community project around a table. The lighting is moody and focused, highlighting expressions of determination. A subtle deep green tint overlay adds a premium, modern editorial touch, aligning with the brand's 'Elevated Patriotism' design philosophy."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsO5TWBTpAyLWdL9uII8noHA3tmCe6DqMFpqKpYlaFsqSOZ5WAoMH4AQ_LngPu4qWn86RwtpzkiWAaDjPQn0KybPNd49lqCl11TP5i8y0k7UrD22gbG4H98DHmkoGJCLna_-L5WVGsfzLhGmbWaL2DjBg7DwT4vnPh7xIDpZkSQTTp7_3NSKJkHKovXFUGowo46ydChGVJldLcSdyQQvDk5T1JzqC7gifXUG_E4my4GprkzLn08mvH"
            />
          </div>
          <div className="flex flex-col gap-5">
            <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">The Movement</span>
            <h2 className="font-headline-lg text-headline-lg text-primary">
              Beyond Charity.<br />Building Character.
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              We believe that volunteering is not just about giving back—it&apos;s about building the character of the next generation. ASAD is a platform where youthful energy meets structured leadership.
            </p>
            <div className="flex flex-col gap-4 mt-2">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary">volunteer_activism</span>
                </div>
                <div>
                  <h3 className="font-headline-md text-[24px] text-primary">Serve</h3>
                  <p className="font-body-md text-on-surface-variant mt-1">Create meaningful impact in communities that need it most.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary">school</span>
                </div>
                <div>
                  <h3 className="font-headline-md text-[24px] text-primary">Learn</h3>
                  <p className="font-body-md text-on-surface-variant mt-1">Grow through real-world experience, empathy, and fieldwork.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary">flag</span>
                </div>
                <div>
                  <h3 className="font-headline-md text-[24px] text-primary">Lead</h3>
                  <p className="font-body-md text-on-surface-variant mt-1">Take responsibility and inspire others to act for the nation.</p>
                </div>
              </div>
            </div>
            <a
              className="mt-4 font-label-caps text-label-caps text-primary flex items-center gap-2 hover:gap-4 transition-all duration-300 w-fit"
              href="#"
            >
              Learn More About ASAD
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
