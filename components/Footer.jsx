const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Sectors", href: "/#sectors" },
  { label: "Activities", href: "/activities" },
  { label: "Terms of Service", href: "#" },
  { label: "Privacy Policy", href: "#" },
];

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/amarsomoyamardesh" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/103729509" },
  { label: "Instagram", href: "https://www.instagram.com/amarsomoyamardesh/" },
  { label: "YouTube", href: "https://www.youtube.com/@amarsomoyamardesh3268" },
];

export default function Footer() {
  return (
    <footer className="bg-inverse-surface w-full py-14 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="flex flex-col gap-3">
          <span className="font-headline-lg text-[22px] font-black text-white">ASAD</span>
          <span className="font-body-md text-[15px] text-secondary">Amar Somoy Amar Desh</span>
          <p className="font-body-md text-[14px] text-white/60 max-w-sm mt-1">
            Empowering young people to create meaningful change in Bangladesh.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-label-caps text-[12px] text-secondary font-bold uppercase tracking-widest mb-1">
            Explore
          </span>
          {exploreLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body-md text-[14px] text-white/70 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-label-caps text-[12px] text-secondary font-bold uppercase tracking-widest mb-1">
            Contact
          </span>
          <p className="font-body-md text-[14px] text-white/70">Facebook: Amar Somoy Amar Desh</p>
          <p className="font-body-md text-[14px] text-white/70">Email: amarsomoyamardeshofficial@gmail.com</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label-caps text-[10px] text-white/80 uppercase tracking-widest border border-white/25 rounded-full px-4 py-2 hover:border-secondary hover:text-secondary transition-colors duration-200"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="border-t border-white/10 mt-10 pt-6">
          <p className="text-center font-body-md text-[13px] text-white/50">
            © 2026 Amar Somoy Amar Desh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
