export default function Footer() {
  return (
    <footer className="bg-surface-container-highest dark:bg-inverse-surface w-full py-12">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-gutter px-margin-desktop max-w-container-max mx-auto">
        <div className="flex flex-col gap-4 md:col-span-2 pr-8">
          <span className="font-headline-lg text-headline-lg font-black text-primary dark:text-primary-fixed">ASAD</span>
          <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant max-w-sm">
            Amar Somoy, Amar Desh. A national youth-led movement building character and community through action.
          </p>
          <p className="font-body-md text-[14px] text-on-surface-variant/70 dark:text-surface-variant/70 mt-8 pt-8 border-t border-outline-variant/20">
            © 2024 ASAD. All Rights Reserved.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-label-caps text-label-caps text-primary dark:text-primary-fixed font-bold mb-2 uppercase tracking-widest">Organization</span>
          <a className="font-body-md text-[14px] text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-tertiary-fixed-dim transition-colors" href="#">About Us</a>
          <a className="font-body-md text-[14px] text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-tertiary-fixed-dim transition-colors" href="#">Our Sectors</a>
          <a className="font-body-md text-[14px] text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-tertiary-fixed-dim transition-colors" href="#">Leadership Team</a>
          <a className="font-body-md text-[14px] text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-tertiary-fixed-dim transition-colors" href="#">Financials &amp; Impact</a>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-label-caps text-label-caps text-primary dark:text-primary-fixed font-bold mb-2 uppercase tracking-widest">Get Involved</span>
          <a className="font-body-md text-[14px] text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-tertiary-fixed-dim transition-colors font-bold" href="#">Volunteer Portal</a>
          <a className="font-body-md text-[14px] text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-tertiary-fixed-dim transition-colors" href="#">Donate</a>
          <a className="font-body-md text-[14px] text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-tertiary-fixed-dim transition-colors" href="#">Partner With Us</a>
          <a className="font-body-md text-[14px] text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-tertiary-fixed-dim transition-colors" href="#">Careers</a>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-label-caps text-label-caps text-primary dark:text-primary-fixed font-bold mb-2 uppercase tracking-widest">Community</span>
          <a className="font-body-md text-[14px] text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-tertiary-fixed-dim transition-colors" href="#">Announcements</a>
          <a className="font-body-md text-[14px] text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-tertiary-fixed-dim transition-colors" href="#">Featured Projects</a>
          <a className="font-body-md text-[14px] text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-tertiary-fixed-dim transition-colors" href="#">Events</a>
          <a className="font-body-md text-[14px] text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-tertiary-fixed-dim transition-colors" href="#">Contact Us</a>
        </div>
      </div>
    </footer>
  );
}
