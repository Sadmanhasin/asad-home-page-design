export default function UpcomingProjects() {
  return (
    <div className="flex flex-col justify-center">
      <h2 className="font-headline-lg text-[32px] text-primary mb-8">What&rsquo;s happening next?</h2>
      <div className="flex flex-col gap-6">
        <div className="flex gap-6 items-start group">
          <div className="flex flex-col items-center justify-center bg-surface border border-outline-variant rounded-DEFAULT w-20 h-20 shrink-0">
            <span className="font-headline-md text-[24px] text-primary leading-none">24</span>
            <span className="font-label-caps text-label-caps text-on-surface-variant">AUG</span>
          </div>
          <div className="flex flex-col">
            <span className="font-label-caps text-[10px] text-secondary tracking-widest uppercase mb-1">Nature &amp; Environment</span>
            <h3 className="font-headline-md text-[20px] text-primary group-hover:text-tertiary transition-colors">Project For Green Campus</h3>
            <p className="font-body-md text-on-surface-variant text-[14px] flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-[16px]">location_on</span> Dhaka
            </p>
            <a
              className="mt-3 font-label-caps text-label-caps text-primary flex items-center gap-1 hover:gap-2 transition-all duration-300 w-fit"
              href="#"
            >
              Join Project
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
