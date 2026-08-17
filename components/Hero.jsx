export default function Hero() {
  return (
    <section className="min-h-[560px] lg:min-h-[620px] flex flex-col justify-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pt-6 pb-10 lg:pt-8 lg:pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
        <div className="lg:col-span-6 flex flex-col gap-6 z-10">
          <h1 className="font-display-mobile md:font-display-lg text-display-mobile md:text-display-lg text-primary leading-tight">
            তরুণদের হাত ধরে,<br />বদলে যাক বাংলাদেশ।
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
            Amar Somoy, Amar Desh is a youth-led volunteer movement creating meaningful change through people, communities and action.
          </p>
          <div className="pt-2">
            <button className="bg-primary text-on-primary font-label-caps text-label-caps px-8 py-4 rounded-DEFAULT hover:bg-primary-container transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2">
              Become a Volunteer
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-outline-variant/30 mt-2">
            <div className="flex flex-col">
              <span className="font-headline-md text-headline-md text-primary">1,200+</span>
              <span className="font-label-caps text-label-caps text-on-surface-variant mt-1">Volunteers</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline-md text-headline-md text-primary">64</span>
              <span className="font-label-caps text-label-caps text-on-surface-variant mt-1">Districts</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline-md text-headline-md text-primary">9+</span>
              <span className="font-label-caps text-label-caps text-on-surface-variant mt-1">Sectors</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline-md text-headline-md text-primary">200+</span>
              <span className="font-label-caps text-label-caps text-on-surface-variant mt-1">Initiatives</span>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 relative mt-8 lg:mt-0 h-[340px] lg:h-[500px] w-full">
          <div className="absolute inset-0 bg-primary/5 rounded-DEFAULT transform rotate-3 scale-105"></div>
          <img
            className="w-full h-full object-cover rounded-DEFAULT editorial-image-mask relative z-10 shadow-sm"
            alt="A striking, high-fidelity photograph of energetic Bangladeshi youth volunteers planting trees in a rural setting. The image captures authentic action and emotion, utilizing natural sunlight that casts dramatic, hopeful lighting. The color palette emphasizes the deep 'Action Green' of their volunteer uniforms against rich, earthy tones, fitting a premium, high-contrast modern editorial aesthetic."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmT-o2GxmV5Xeqv52Fv608BAa_FxruofnDry1DTDYLjzhaK4yke3gTJbwaNFvRPwofWAL1yG-99jjT_IlXPl4oWJ5kph8eemZXd3YWfheFZZO0eZaHIxN0ankFzIt56gfS_tEuSFzBCkwYiMSWpswqscPn4J2tQYu1GTi1gfuVRzpN4IQjK2X-p-YfvLRlF_cfe1KlOxLSi5QWtL6NwgA1b9CRVA2hbGhgi6erT9QF_bzO8jbxvYHZ"
          />
        </div>
      </div>
    </section>
  );
}
