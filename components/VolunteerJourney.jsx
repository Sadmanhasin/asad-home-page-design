const steps = [
  {
    number: "01",
    tag: "JOIN",
    title: "Start With a Purpose",
    description: "Become part of a community of young people who want to create meaningful change.",
  },
  {
    number: "02",
    tag: "EXPLORE",
    title: "Find Where You Belong",
    description: "Choose from Education, Charity, Blood Bank, Nature & Environment, Sports, Culture, Photography and more.",
  },
  {
    number: "03",
    tag: "EXPERIENCE",
    title: "Get Your Hands to Work",
    description: "Take part in real projects, campaigns, events and community initiatives—not just meetings.",
  },
  {
    number: "04",
    tag: "GROW",
    title: "Learn Beyond the Classroom",
    description: "Develop communication, teamwork, leadership, event management and problem-solving skills through real experience.",
  },
  {
    number: "05",
    tag: "LEAD",
    title: "Turn Ideas Into Impact",
    description: "Take responsibility, lead initiatives and create something that makes a difference.",
  },
];

export default function VolunteerJourney() {
  return (
    <section className="py-10 md:py-14 bg-surface-container-high px-margin-mobile md:px-margin-desktop overflow-hidden">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-14 md:mb-20">
          <h2 className="font-headline-lg text-[26px] md:text-[32px] font-bold text-primary">Your Volunteer Journey</h2>
        </div>

        {/* Desktop: horizontal road with alternating cards */}
        <div className="hidden md:block relative h-[320px]">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-3 bg-on-surface-variant/20 rounded-full">
            <div
              className="absolute inset-0 top-1/2 -translate-y-1/2 h-0.5 border-t-2 border-dashed border-surface"
              aria-hidden="true"
            ></div>
          </div>
          <div className="grid grid-cols-5 h-full relative">
            {steps.map((step, i) => {
              const isAbove = i % 2 === 0;
              return (
                <div key={step.number} className="relative flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-md text-[15px] shadow-md shrink-0 z-10">
                    {step.number}
                  </div>
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 w-[85%] text-center px-1 ${
                      isAbove ? "bottom-[calc(50%+32px)]" : "top-[calc(50%+32px)]"
                    }`}
                  >
                    <span className="font-label-caps text-[11px] text-secondary tracking-widest">
                      {step.number} — {step.tag}
                    </span>
                    <h3 className="font-headline-md text-[17px] text-primary mt-1 mb-2">{step.title}</h3>
                    <p className="font-body-md text-[12px] text-on-surface-variant">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile: vertical road */}
        <div className="md:hidden relative pl-14">
          <div className="absolute left-6 top-0 bottom-0 w-3 bg-on-surface-variant/20 rounded-full">
            <div className="absolute inset-0 left-1/2 -translate-x-1/2 w-0.5 border-l-2 border-dashed border-surface" aria-hidden="true"></div>
          </div>
          <div className="flex flex-col gap-10">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <div className="absolute -left-14 top-0 w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-md text-[15px] shadow-md z-10">
                  {step.number}
                </div>
                <span className="font-label-caps text-[11px] text-secondary tracking-widest">
                  {step.number} — {step.tag}
                </span>
                <h3 className="font-headline-md text-[17px] text-primary mt-1 mb-2">{step.title}</h3>
                <p className="font-body-md text-[13px] text-on-surface-variant">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16 md:mt-20">
          <p className="font-headline-md text-[20px] md:text-[24px] text-primary italic">
            &quot;You Join as a Volunteer. You Grow Into a Leader.&quot;
          </p>
          <div className="mt-6 flex items-center justify-center gap-2 flex-wrap">
            <span className="font-body-md text-on-surface-variant text-[15px]">Ready to start your journey?</span>
            <a
              href="#"
              className="font-label-caps text-label-caps text-primary flex items-center gap-1 hover:gap-2 transition-all duration-300"
            >
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              Join ASAD
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
