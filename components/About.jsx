import BangladeshMap from "@/components/BangladeshMap";

export default function About() {
  return (
    <section id="about" className="py-6 md:py-8 bg-surface-container-low scroll-mt-[104px]">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="max-w-2xl flex flex-col gap-5">
            <div className="flex flex-col gap-4 pb-2">
              <div>
                <h3 className="font-headline-lg text-[26px] md:text-[32px] font-bold text-primary">Our Vision</h3>
                <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">
                  To build a generation of responsible, skilled and compassionate young leaders who shape a better Bangladesh.
                </p>
              </div>
              <div>
                <h3 className="font-headline-lg text-[26px] md:text-[32px] font-bold text-primary">Our Mission</h3>
                <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">
                  We create opportunities for young people to learn, volunteer, lead and turn their ideas into real-world impact.
                </p>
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
          <div className="mt-6 lg:mt-0">
            <BangladeshMap />
          </div>
        </div>
      </div>
    </section>
  );
}
