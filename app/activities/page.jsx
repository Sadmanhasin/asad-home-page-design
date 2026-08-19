import { sectorColorClass } from "@/lib/sectorColors";

export const metadata = {
  title: "Activities - ASAD",
  description: "Upcoming and past ASAD projects, campaigns and community initiatives.",
};

const upcomingEvents = [
  {
    date: { day: "24", month: "AUG" },
    sector: "Nature & Environment",
    name: "Project For Green Campus",
    location: "Dhaka",
    status: "UPCOMING",
    description:
      "Volunteers will plant saplings across the campus and run short awareness sessions with students on caring for the trees afterward.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCW1AINKrEwyfXxaUDFoKnacANkcmiRYRk4rRg7w5yTHzzZ4T9Tn6Z4Xn-cqbvji-cZmGheB9RtrBHVCtcEuS9RqbFDqHqjZZBv1DaFwDJ0Baw2b1TU992Z4wERz1uDr_JQd4fcEknpca3kBy4hSt8-rW8Y8QndZP8CX7Mh6bLSAbQlplrUH4XdUF56BICDnD_1pylti0bimiRsM2wkEqq7f5EPWkCNntTwo4r3YhPJfTUHlEP77fmf",
  },
  // Demo placeholder entry — replace with the next real upcoming project.
  {
    date: { day: "10", month: "SEP" },
    sector: "Blood Bank",
    name: "Blood Donation Drive",
    location: "Chittagong",
    status: "UPCOMING",
    description:
      "A one-day blood donation camp run with local hospitals. Volunteers help with registration, donor care and spreading the word beforehand.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAJYYBxcUuvs_UafXjWaCuAOcJ2mi3d63-n3_qW0a9NymcxTyMAI_uw3i3Fl0WitIJ3bZa5Oc1jFQbNb5mHf73LOAh2CYK_KQ6Jk8Jv7X7ZhKQIri0ABsYlPLpmTBv9J08l17muMq0gAgI5eYt4_XhHHZ2xei9B_R-1uCXNEkWnTH8U63b-1guExGPiAr1Lt6aq5KKvzJFlhFXedJF5ciVSNWn_nRNigvigh4Cejxl3jQGEFc3o9wyU",
  },
];

const pastEvents = [
  {
    date: { day: "14", month: "JUL" },
    sector: "Nature & Environment",
    name: "Project For Green Campus 9.0",
    description: "Tree plantation and environmental awareness initiatives across educational institutions.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBqdmS6Y5iC67bxQZJYQAmuOVNBmejCEimQ05cSEN4j33D2-2-yXeKVkI3gwX_iaKDBvz5ysvjoqqpe_qBm6mvt633drmJtII9AsXNpVzy2W0uLnceKoUMOMly6UPzuqjgBWrczVCdpRN2ueqeG_y3ELSboswsyTAWvB8Kg6E5mcUBd9132GlFAAC16CeR4jHjj0MYMpMfdrMAzhwMYWIPjIjU1rSYyy7finiM1Uzrd8yxwOWcg0imH",
  },
  {
    date: { day: "02", month: "JUN" },
    sector: "Education",
    name: "Learning Beyond Entertainment",
    description: "Free educational and skill-development initiatives for young learners.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBbVDuk39rr7jKwsCWhOsj0uc5xzxcTVqeiaQ3PXufQ1fdIfJubIODVvjKP7gRarMaVYf1YL8Uvb9F86kPLBRHd65pmO_YYypFTQMkZxIVfvgadZXKZcsPdJYFQG7ZNFS3tIRxZjxS5pZuLUqgwzZq-55dxrexr70Gh9mnwX0bAa6Qe6iwssvpQdJol19skU2KkC3QhX2McqehsPFnYSgMF1aiAocO3048UN45CNwG7nJKcc6W_uniC",
  },
  {
    date: { day: "19", month: "MAY" },
    sector: "Blood Bank",
    name: "Blood Donation Campaigns",
    description: "Connecting donors with people who urgently need blood.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAvlGOj53S9g6GDKnXLsE26ZktwzD7rJUW8YHgyFs0zWGLZBpyktQmkzhU3jxY-yxrUvZ0xN8Co3SzWgBHjQaTUhvRHzg8akNV7lNdPBuYrvmPH21_5ePFE5FXNTofIu4aqSvgt-rlElBZdN__Bb9hVr-Xg1A1czR0_hsdSinvhkw5PLvyhPzvHa0M0u-aMQbg1_vo90OglAcU4IonoLkQDuoPhBnt5x9okYSFtr9i62xnNjS5Bo4yd",
  },
];

function EventCard({ event, isPast }) {
  return (
    <div className="flex flex-col bg-surface rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
      <div className="relative overflow-hidden bg-surface-container-high h-[200px]">
        <img
          src={event.image}
          alt={event.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span
          className={`absolute top-3 left-3 bg-surface/90 backdrop-blur-sm px-3 py-1.5 rounded-DEFAULT font-label-caps text-[11px] tracking-widest uppercase ${sectorColorClass(
            event.sector
          )}`}
        >
          {event.sector}
        </span>
        {!isPast && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-secondary text-on-secondary px-3 py-1.5 rounded-DEFAULT">
            <span className="w-1.5 h-1.5 bg-on-secondary rounded-full animate-pulse"></span>
            <span className="font-label-caps text-[10px]">{event.status}</span>
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex gap-4 items-start mb-3">
          <div className="flex flex-col items-center justify-center bg-surface-container-low border border-outline-variant rounded-DEFAULT w-16 h-16 shrink-0">
            <span className="font-headline-md text-[18px] text-primary leading-none">{event.date.day}</span>
            <span className="font-label-caps text-[9px] text-on-surface-variant">{event.date.month}</span>
          </div>
          <h3 className="font-headline-md text-[17px] text-primary pt-1">{event.name}</h3>
        </div>
        {event.location && (
          <p className="font-body-md text-on-surface-variant text-[13px] flex items-center gap-1 mb-2">
            <span className="material-symbols-outlined text-[15px]">location_on</span> {event.location}
          </p>
        )}
        <p className="font-body-md text-on-surface-variant text-[13px] flex-grow">{event.description}</p>
      </div>
    </div>
  );
}

export default function ActivitiesPage() {
  return (
    <>
      <section className="py-10 md:py-14 bg-surface-container-low px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto">
          <h1 className="font-headline-lg text-[28px] md:text-[36px] font-bold text-primary">Activities</h1>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-surface px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto">
          <h2 className="font-headline-lg text-[22px] md:text-[26px] font-bold text-primary mb-6">Upcoming</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {upcomingEvents.map((event) => (
              <EventCard key={event.name} event={event} isPast={false} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-surface-container-low px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto">
          <h2 className="font-headline-lg text-[22px] md:text-[26px] font-bold text-primary mb-6">Past Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {pastEvents.map((event) => (
              <EventCard key={event.name} event={event} isPast={true} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
