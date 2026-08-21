import Reveal from "@/components/Reveal";
import VolunteerSearch from "@/components/VolunteerSearch";

export const metadata = {
  title: "About - ASAD",
  description: "The story, leadership and 2026-27 committee of Amar Somoy, Amar Desh (ASAD).",
};

const involvedSteps = [
  {
    num: "01",
    icon: "campaign",
    title: "Spread The Word",
    subtitle: "Share our story and help more young people discover ASAD.",
  },
  {
    num: "02",
    icon: "volunteer_activism",
    title: "Make A Donation",
    subtitle: "Support our projects and help us reach more communities.",
  },
  {
    num: "03",
    icon: "groups",
    title: "Join A Sector",
    subtitle: "Pick a cause you care about and start contributing today.",
  },
  {
    num: "04",
    icon: "how_to_reg",
    title: "Become A Volunteer",
    subtitle: "Take the first step and join the movement.",
  },
];

const journeyPoints = [
  { year: "2022", title: "The Beginning", mid: "#6b1a1a", dark: "#4a1010" },
  { year: "2023", title: "Growing the Movement", mid: "#7e1f31", dark: "#5c1624" },
  { year: "2024", title: "Expanding Our Impact", mid: "#8a5a1f", dark: "#5c3a00" },
  { year: "2025", title: "Building a Nationwide Community", mid: "#c98f1f", dark: "#8a661a" },
  { year: "2026", title: "A Bigger Vision, A Stronger Movement", mid: "#e0a72e", dark: "#a8721f" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/amarsomoyamardesh",
    path: "M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z",
    viewBox: "0 0 320 512",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/amarsomoyamardesh/",
    path: "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9c-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z",
    viewBox: "0 0 448 512",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/103729509",
    path: "M100.28 448H7.4V148.9h92.88zm-46.44-341C24.09 107 0 82.85 0 53.19a53.19 53.19 0 0 1 106.38 0c0 29.66-24.1 53.81-53.54 53.81zM447.9 448h-92.68V302.4c0-34.7-.7-79.3-48.29-79.3-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.28 61.9 111.28 142.3V448z",
    viewBox: "0 0 448 512",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@amarsomoyamardesh3268",
    path: "M549.7 124.1c-6.3-23.7-24.8-42.3-48.3-48.6C458.8 64 288 64 288 64S117.2 64 74.6 75.5c-23.5 6.3-42 24.9-48.3 48.6-11.4 42.9-11.4 132.3-11.4 132.3s0 89.4 11.4 132.3c6.3 23.7 24.8 41.5 48.3 47.8C117.2 448 288 448 288 448s170.8 0 213.4-11.5c23.5-6.3 42-24.1 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zm-317.5 213.5V175.2l142.7 81.2-142.7 81.2z",
    viewBox: "0 0 576 512",
  },
];

const executiveLeadership = [
  { name: "Md Sadman Hasin Khan Jahen", role: "Chairman", photo: "/committee/chairman-sadman.jpg" },
  { name: "Moynul Haque Ovi", role: "Vice Chairman", photo: "/committee/vice-chairman-moynul.jpg" },
  { name: "Farhana Rahman", role: "General Secretary", photo: "/committee/gs-farhana.jpg" },
  { name: "Tarikul Islam Tonmoy", role: "Head of Internal Operation", photo: "/committee/hio-tarikul.jpg" },
];

const departments = [
  {
    name: "Administration Department",
    members: [
      { name: "Saptorshi Tupur Saha", role: "Head", photo: null },
      { name: "Rashed uz Zamman", role: "Deputy Head", photo: null },
      { name: "Samiha Mahmud", role: "Project Coordinator", photo: null },
      { name: "Nedhi Hassan", role: "Sector Coordinator", photo: null },
      { name: "Sidratul Muntaha", role: "Squad Coordinator", photo: null },
      { name: "Shahjidul Sparsha", role: "Executive", photo: null },
    ],
  },
  {
    name: "Database Department",
    members: [
      { name: "Nishat Sultana", role: "Head", photo: null },
      { name: "Proha Marra", role: "Deputy Head", photo: null },
      { name: "Tanjila Eity", role: "Department In-Charge", photo: null },
    ],
  },
  {
    name: "Press & Publication Department",
    members: [
      { name: "Shahjidul Sparsha", role: "Head", photo: null },
      { name: "Nadira Siddika", role: "Deputy Head", photo: null },
      { name: "Arfan Khan Ahad", role: "Department In-Charge", photo: null },
    ],
  },
  {
    name: "Human Resources Department",
    members: [
      { name: "Shanto Das", role: "Head", photo: null },
      { name: "Fatema Akter Anika", role: "Deputy Head", photo: null },
      { name: "M M Ashfiqur Rahman", role: "In-Charge", photo: null },
    ],
  },
];

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function MemberCard({ name, role, photo, size = "md" }) {
  const isLg = size === "lg";
  return (
    <div>
      <div className="relative aspect-[3/3.6] rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 bg-primary/10">
        {photo ? (
          <img src={photo} alt={name} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div
            className={`absolute inset-0 flex items-center justify-center text-primary font-headline-lg font-bold ${
              isLg ? "text-[40px]" : "text-[30px]"
            }`}
          >
            {initials(name)}
          </div>
        )}
      </div>
      <div className="px-1 pt-3 text-left">
        <h4 className={`font-headline-md text-on-surface md:whitespace-nowrap ${isLg ? "text-[13px]" : "text-[13px]"}`}>{name}</h4>
        <p
          className={`font-label-caps text-orange-500 uppercase tracking-wide mt-0.5 ${
            isLg ? "text-[11px]" : "text-[10px]"
          }`}
        >
          {role}
        </p>
      </div>
    </div>
  );
}

function MemberRow({ name, role, photo }) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-outline-variant/20 last:border-0">
      <div className="w-11 h-11 rounded-full overflow-hidden bg-primary/10 shrink-0 ring-2 ring-secondary/30">
        {photo ? (
          <img src={photo} alt={name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-primary font-headline-md text-[13px] font-bold">
            {initials(name)}
          </div>
        )}
      </div>
      <div>
        <p className="font-headline-md text-[13px] text-on-surface leading-tight">{name}</p>
        <p className="font-label-caps text-[10px] text-orange-500 uppercase tracking-wide mt-0.5">{role}</p>
      </div>
    </div>
  );
}

export default function AboutPage() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    "House No. 5, Road No. 5, B Block, Banasree, Dhaka, Bangladesh"
  )}&output=embed`;

  return (
    <>
      {/* HERO / STORY */}
      <section className="py-10 md:py-14 bg-surface-container-low px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto flex flex-col items-center text-center">
          <span className="inline-block bg-secondary/15 text-secondary font-label-caps text-[10px] tracking-widest uppercase px-4 py-1.5 rounded-full mb-5">
            Youth-Led Movement
          </span>
          <h1 className="font-headline-lg text-[30px] md:text-[44px] font-bold text-on-surface leading-tight max-w-3xl">
            Empowering Youth To Create Real{" "}
            <span className="relative inline-block text-primary">
              Change
              <span className="absolute inset-x-0 -bottom-1 h-[3px] bg-secondary rounded-full"></span>
            </span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-5 max-w-xl">
            We believe that every young person has the potential to contribute, lead, and make a difference.
          </p>
          <div className="mt-10 md:mt-12 w-full max-w-4xl p-2 md:p-3 rounded-[28px] border-4 border-primary/15 bg-surface">
            <div className="grid grid-cols-3 gap-2 md:gap-3">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJYYBxcUuvs_UafXjWaCuAOcJ2mi3d63-n3_qW0a9NymcxTyMAI_uw3i3Fl0WitIJ3bZa5Oc1jFQbNb5mHf73LOAh2CYK_KQ6Jk8Jv7X7ZhKQIri0ABsYlPLpmTBv9J08l17muMq0gAgI5eYt4_XhHHZ2xei9B_R-1uCXNEkWnTH8U63b-1guExGPiAr1Lt6aq5KKvzJFlhFXedJF5ciVSNWn_nRNigvigh4Cejxl3jQGEFc3o9wyU"
                alt="ASAD Blood Bank drive"
                className="w-full h-[130px] md:h-[220px] object-cover rounded-2xl"
              />
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDO_OJn1tgaU68KfIC2XTAC_4J4E9iIGv0tQUI8FOLr_PaQts9WuncrUosKrhb8aGIUjlkslzBWyD22kx17POqoOyAuDVWP3QFr4-QbG-ff7pT-muijvsSR1pxBqagMPZY4jg_qIVQcVs3o8Fb906cE-Q-f27KEecCvCod60DCtSC1kxrbdX6hTKJl_JEVYKFx6FgtiVKk9kzjHZWsffoRWpzxts9zBhtphKTb5-E0t5xWAhD8QP29z"
                alt="ASAD Charity distribution"
                className="w-full h-[130px] md:h-[220px] object-cover rounded-2xl"
              />
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCW1AINKrEwyfXxaUDFoKnacANkcmiRYRk4rRg7w5yTHzzZ4T9Tn6Z4Xn-cqbvji-cZmGheB9RtrBHVCtcEuS9RqbFDqHqjZZBv1DaFwDJ0Baw2b1TU992Z4wERz1uDr_JQd4fcEknpca3kBy4hSt8-rW8Y8QndZP8CX7Mh6bLSAbQlplrUH4XdUF56BICDnD_1pylti0bimiRsM2wkEqq7f5EPWkCNntTwo4r3YhPJfTUHlEP77fmf"
                alt="ASAD Nature & Environment project"
                className="w-full h-[130px] md:h-[220px] object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT + JOURNEY */}
      <Reveal>
        <section className="py-10 md:py-14 bg-surface-container-low px-margin-mobile md:px-margin-desktop overflow-hidden">
          <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* LEFT: about text */}
            <div>
              <h1 className="font-headline-lg text-[24px] md:text-[28px] font-bold text-primary">
                About Amar Somoy, Amar Desh
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-4">
                Amar Somoy, Amar Desh (ASAD) is a youth-led volunteer organization dedicated to empowering young people to
                create meaningful change in society. We believe that every young person has the potential to contribute,
                lead, and make a difference.
              </p>
              <p className="font-body-md text-on-surface-variant mt-3">
                Through our diverse sectors and community initiatives, we bring together passionate volunteers to work in
                areas such as education, charity, blood donation, nature &amp; environment, sports, culture, photography,
                and community development.
              </p>
            </div>

            {/* RIGHT: Our Journey */}
            <div>
              <h2 className="font-headline-lg text-[24px] md:text-[28px] font-bold text-primary text-center lg:text-left mb-6">
                Our Journey
              </h2>

              {/* DESKTOP: isometric staircase */}
              <div className="hidden md:block relative h-[260px] w-[480px] max-w-full mx-auto lg:mx-0">
                {journeyPoints.map((p, i) => (
                  <div
                    key={p.year}
                    className="absolute flex flex-col items-center"
                    style={{ left: `${i * 96}px`, bottom: `${i * 34}px` }}
                  >
                    <div className="mb-1.5 text-center w-[88px]">
                      <span className="font-headline-md text-[14px] font-bold block" style={{ color: p.mid }}>
                        {p.year}
                      </span>
                      <span className="font-body-md text-[9px] text-on-surface-variant block mt-0.5">
                        {p.title}
                      </span>
                    </div>
                    <div className="w-px h-5 mb-1" style={{ borderLeft: `2px dotted ${p.mid}` }}></div>
                    <div
                      className="w-[88px] h-9 rounded-lg"
                      style={{ background: p.mid, boxShadow: `-6px 6px 0 ${p.dark}` }}
                    ></div>
                  </div>
                ))}
              </div>

              {/* MOBILE: stacked vertically */}
              <div className="md:hidden relative pl-9 max-w-md mx-auto">
                <div className="absolute left-[15px] top-2 bottom-2 w-px bg-outline-variant/40"></div>
                {journeyPoints.map((p, i) => (
                  <div key={p.year} className="relative pb-9 last:pb-0">
                    <div
                      className="absolute -left-9 top-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-label-caps text-[10px] font-bold shadow-md"
                      style={{ background: p.mid }}
                    >
                      {i + 1}
                    </div>
                    <span className="font-headline-md text-[18px] font-bold block" style={{ color: p.mid }}>
                      {p.year}
                    </span>
                    <span className="font-body-md text-[13px] text-on-surface-variant block mt-0.5">{p.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* GET INVOLVED BANNER */}
      <Reveal>
        <section className="relative overflow-hidden bg-gradient-to-r from-primary via-primary-container to-primary">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {involvedSteps.map((step, i) => (
              <div
                key={step.title}
                className={`relative px-5 py-8 md:py-10 flex flex-col items-center text-center overflow-hidden ${
                  i > 0 ? "border-l border-white/15" : ""
                }`}
              >
                <span className="absolute inset-0 flex items-center justify-center font-headline-lg text-[80px] md:text-[100px] font-bold text-white/10 select-none">
                  {step.num}
                </span>
                <span className="material-symbols-outlined relative text-white text-[28px] mb-3">{step.icon}</span>
                <h3 className="relative font-headline-md text-[15px] md:text-[17px] font-bold text-white">
                  {step.title}
                </h3>
                <p className="relative font-body-md text-[11px] md:text-[12px] text-white/70 italic mt-2 max-w-[180px]">
                  {step.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* COMMITTEE */}
      <Reveal>
        <section id="committee" className="py-8 md:py-10 bg-surface px-margin-mobile md:px-margin-desktop scroll-mt-[73px]">
          <div className="max-w-container-max mx-auto">
            <div className="text-center mb-10">
              <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">2026 – 2027</span>
              <h2 className="font-headline-lg text-[26px] md:text-[32px] font-bold text-primary mt-2">Executive Committee</h2>
            </div>

            {/* Desktop: all 4 in one row, Chairman's card larger */}
            <div className="hidden md:flex items-center justify-center gap-6 mb-10">
              <div className="w-64">
                <MemberCard {...executiveLeadership[0]} size="lg" />
              </div>
              {executiveLeadership.slice(1).map((m) => (
                <div key={m.name} className="w-48">
                  <MemberCard {...m} />
                </div>
              ))}
            </div>
            {/* Mobile: simple grid */}
            <div className="grid grid-cols-2 gap-5 mb-10 md:hidden">
              {executiveLeadership.map((m) => (
                <MemberCard key={m.name} {...m} />
              ))}
            </div>

            {(() => {
              const adminDept = departments.find((d) => d.name === "Administration Department");
              const listDepts = departments.filter((d) => d.name !== "Administration Department");
              return (
                <>
                  <div className="mb-10">
                    <h3 className="font-headline-md text-[18px] text-primary mb-5">{adminDept.name}</h3>
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-5">
                      {adminDept.members.map((m) => (
                        <MemberCard key={`${adminDept.name}-${m.role}`} {...m} />
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {listDepts.map((dept) => (
                      <div key={dept.name}>
                        <h3 className="font-headline-md text-[18px] text-primary mb-3">{dept.name}</h3>
                        <div className="flex flex-col">
                          {dept.members.map((m) => (
                            <MemberRow key={`${dept.name}-${m.role}`} {...m} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </div>
        </section>
      </Reveal>

      <VolunteerSearch />

      {/* FOUNDER QUOTE */}
      <section className="relative bg-inverse-surface overflow-hidden px-margin-mobile md:px-margin-desktop pt-14 md:pt-0">
        <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-3 items-center lg:min-h-[440px]">
          <div className="relative z-10">
            <p className="font-headline-lg text-[22px] md:text-[30px] font-bold text-white leading-snug">
              &ldquo;Real change begins when we stop waiting for someone else to make a difference.&rdquo;
            </p>
            <div className="mt-8">
              <p className="font-headline-md text-[16px] text-white">Md Sadman Hasin Khan Jahen</p>
              <p className="font-body-md text-[14px] text-white/70 mt-1">Founder</p>
              <p className="font-body-md text-[14px] text-white/70">Amar Somoy, Amar Desh</p>
            </div>
          </div>
          <div className="relative h-[300px] md:h-[440px] flex items-end justify-center lg:justify-end">
            <div className="absolute right-4 lg:right-10 bottom-0 w-[65%] h-[80%] rounded-full bg-white/20 blur-3xl"></div>
            <img
              src="/committee/chairman-sadman-cutout2.png"
              alt="Md Sadman Hasin Khan Jahen"
              className="relative z-10 h-full w-auto max-w-full object-contain object-bottom"
            />
          </div>
        </div>
      </section>

      {/* CONTACT + MAP */}
      <Reveal>
        <section className="py-8 md:py-10 bg-surface-container-low px-margin-mobile md:px-margin-desktop">
          <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div className="flex flex-col gap-4">
              <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">Get In Touch</span>
              <h2 className="font-headline-lg text-[24px] md:text-[28px] font-bold text-primary">Connect With ASAD</h2>
              <p className="font-body-md text-[14px] text-on-surface-variant">Established 6th May 2022.</p>

              <div className="flex flex-col gap-3 mt-2">
                <a
                  href="tel:+8801793227572"
                  className="flex items-center gap-3 text-on-surface hover:text-primary transition-colors duration-200"
                >
                  <span className="material-symbols-outlined text-[20px] text-primary">call</span>
                  +880 1793-227572
                </a>
                <a
                  href="mailto:amarsomoyamardeshofficial@gmail.com"
                  className="flex items-center gap-3 text-on-surface hover:text-primary transition-colors duration-200"
                >
                  <span className="material-symbols-outlined text-[20px] text-primary">mail</span>
                  amarsomoyamardeshofficial@gmail.com
                </a>
                <div className="flex items-start gap-3 text-on-surface">
                  <span className="material-symbols-outlined text-[20px] text-primary">location_on</span>
                  <span>House No. 5, Road No. 5, B Block, Banasree, Dhaka, Bangladesh</span>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors duration-200"
                  >
                    <svg viewBox={social.viewBox} className="w-4 h-4" fill="currentColor">
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-md border border-outline-variant/30 h-[300px] md:h-[380px]">
              <iframe
                src={mapSrc}
                className="w-full h-full border-0"
                loading="lazy"
                title="ASAD Office Location"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
