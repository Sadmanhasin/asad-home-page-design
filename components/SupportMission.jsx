export default function SupportMission() {
  return (
    <section className="py-16 md:py-20 bg-primary text-on-primary px-margin-mobile md:px-margin-desktop relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
      <div className="max-w-container-max mx-auto relative z-10 flex flex-col items-center text-center">
        <h2 className="font-headline-lg text-[48px] md:text-[64px] font-black tracking-tight mb-4">Support Our Mission</h2>
        <p className="font-body-lg max-w-2xl text-primary-fixed-dim mb-8">
          Your contribution empowers our volunteers to create lasting change across communities in Bangladesh.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <button className="bg-on-primary text-primary font-label-caps text-label-caps px-8 py-4 rounded-DEFAULT hover:bg-surface-container-low transition-all duration-200 shadow-md">
            Donate Now
          </button>
          <button className="bg-transparent border border-on-primary text-on-primary font-label-caps text-label-caps px-8 py-4 rounded-DEFAULT hover:bg-white/10 transition-all duration-200">
            Become a Monthly Donor
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-xl flex flex-col items-center justify-center">
            <span className="font-display-mobile text-[40px] font-black text-secondary-fixed">৳500</span>
            <span className="font-body-md text-primary-fixed mt-2">Feeds 5 children</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-xl flex flex-col items-center justify-center">
            <span className="font-display-mobile text-[40px] font-black text-secondary-fixed">৳1,000</span>
            <span className="font-body-md text-primary-fixed mt-2">School supplies</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-xl flex flex-col items-center justify-center">
            <span className="font-display-mobile text-[40px] font-black text-secondary-fixed">৳2,500</span>
            <span className="font-body-md text-primary-fixed mt-2">Monthly support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
