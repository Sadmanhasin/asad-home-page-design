export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant/30">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 w-full max-w-container-max mx-auto">
        <a
          className="font-display-mobile text-display-mobile font-extrabold text-primary tracking-tighter hover:scale-[1.02] transition-transform duration-200"
          href="#"
        >
          ASAD
        </a>
        <div className="hidden md:flex items-center gap-gutter font-label-caps text-label-caps">
          <a className="text-primary border-b-2 border-primary pb-1" href="#">
            Home
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-low px-2 py-1 rounded-DEFAULT duration-200"
            href="#"
          >
            About
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-low px-2 py-1 rounded-DEFAULT duration-200"
            href="#"
          >
            Sectors
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-low px-2 py-1 rounded-DEFAULT duration-200"
            href="#"
          >
            Projects
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-low px-2 py-1 rounded-DEFAULT duration-200"
            href="#"
          >
            Announcements
          </a>
        </div>
        <button className="bg-primary text-on-primary font-label-caps text-label-caps px-6 py-3 rounded-DEFAULT hover:bg-primary-container transition-all duration-200 hover:scale-[1.02] shadow-sm">
          Become a Volunteer
        </button>
      </div>
    </nav>
  );
}
