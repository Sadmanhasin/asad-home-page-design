export default function Announcements() {
  return (
    <div className="bg-surface border border-outline-variant/50 rounded-xl p-8 shadow-sm">
      <div className="flex items-center gap-2 mb-8">
        <span className="material-symbols-outlined text-secondary">campaign</span>
        <h3 className="font-headline-md text-[24px] text-primary">Announcements</h3>
      </div>
      <div className="flex flex-col gap-6">
        <div className="border-b border-outline-variant/30 pb-6">
          <span className="font-label-caps text-label-caps text-black mb-2 block">17 AUG</span>
          <p className="font-body-md font-bold text-on-surface">Quarterly Volunteer Interview Registration Open.</p>
        </div>
        <div className="border-b border-outline-variant/30 pb-6">
          <span className="font-label-caps text-label-caps text-black mb-2 block">12 AUG</span>
          <p className="font-body-md font-bold text-on-surface">New Volunteer Applications Now Open.</p>
        </div>
        <a
          className="mt-2 font-label-caps text-label-caps text-primary flex items-center gap-2 hover:gap-4 transition-all duration-300 w-fit"
          href="/announcements"
        >
          View All Announcements
          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
        </a>
      </div>
    </div>
  );
}
