export default function SupportMission() {
  return (
    <section className="py-10 md:py-14 bg-primary text-on-primary px-margin-mobile md:px-margin-desktop relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
      <div className="max-w-container-max mx-auto relative z-10 flex flex-col items-center text-center">
        <h2 className="font-headline-lg text-[32px] md:text-[44px] font-black tracking-tight mb-4">Support Our Mission</h2>
        <p className="font-body-lg max-w-2xl text-primary-fixed-dim mb-8">
          Your contribution empowers our volunteers to create lasting change across communities in Bangladesh.
        </p>
        <div className="flex flex-row gap-2 sm:gap-4 mb-10">
          <button className="bg-on-primary text-primary font-label-caps text-[11px] sm:text-label-caps px-4 sm:px-8 py-3 sm:py-4 rounded-DEFAULT hover:bg-surface-container-low transition-all duration-200 shadow-md whitespace-nowrap">
            Donate Now
          </button>
          <button className="bg-transparent border border-on-primary text-on-primary font-label-caps text-[11px] sm:text-label-caps px-4 sm:px-8 py-3 sm:py-4 rounded-DEFAULT hover:bg-white/10 transition-all duration-200 whitespace-nowrap">
            Become a Monthly Donor
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-6 w-full max-w-4xl">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-3 sm:p-6 rounded-xl flex flex-col items-center justify-center">
            <span className="font-display-mobile text-[20px] sm:text-[40px] font-black text-secondary-fixed">৳500</span>
            <span className="font-body-md text-[11px] sm:text-body-md text-primary-fixed mt-1 sm:mt-2 text-center">Feeds 5 children</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-3 sm:p-6 rounded-xl flex flex-col items-center justify-center">
            <span className="font-display-mobile text-[20px] sm:text-[40px] font-black text-secondary-fixed">৳1,000</span>
            <span className="font-body-md text-[11px] sm:text-body-md text-primary-fixed mt-1 sm:mt-2 text-center">School supplies</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-3 sm:p-6 rounded-xl flex flex-col items-center justify-center">
            <span className="font-display-mobile text-[20px] sm:text-[40px] font-black text-secondary-fixed">৳2,500</span>
            <span className="font-body-md text-[11px] sm:text-body-md text-primary-fixed mt-1 sm:mt-2 text-center">Monthly support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
