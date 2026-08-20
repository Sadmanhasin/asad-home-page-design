import AnnouncementsList from "@/components/AnnouncementsList";

export const metadata = {
  title: "Announcements - ASAD",
  description: "Official notices and updates from Amar Somoy, Amar Desh (ASAD).",
};

// TODO: replace placeholder `detail` text with the real, full announcement content.
const announcements = [
  {
    date: { day: "17", month: "AUG" },
    dateISO: "2026-08-17",
    title: "Quarterly Volunteer Interview Registration Open.",
    detail: "Detailed information for this announcement will be added soon.",
  },
  {
    date: { day: "12", month: "AUG" },
    dateISO: "2026-08-12",
    title: "New Volunteer Applications Now Open.",
    detail: "Detailed information for this announcement will be added soon.",
  },
];

export default function AnnouncementsPage() {
  return (
    <>
      <section className="py-10 md:py-14 bg-surface-container-low px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto max-w-3xl">
          <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">Notice Board</span>
          <h1 className="font-headline-lg text-[28px] md:text-[36px] font-bold text-primary mt-2">Announcements</h1>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-surface px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto max-w-3xl">
          <AnnouncementsList announcements={announcements} />
        </div>
      </section>
    </>
  );
}
