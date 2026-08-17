import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Sectors from "@/components/Sectors";
import FeaturedProjects from "@/components/FeaturedProjects";
import UpcomingProjects from "@/components/UpcomingProjects";
import Announcements from "@/components/Announcements";
import VoiceOfMovement from "@/components/VoiceOfMovement";
import VolunteerJourney from "@/components/VolunteerJourney";
import SupportMission from "@/components/SupportMission";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-[104px]">
        {/* 1. HERO SECTION */}
        <Hero />
        {/* 2. ABOUT US */}
        <About />
        {/* 3. OUR SECTORS (Bento Grid) */}
        <Sectors />
        {/* 4. FEATURED PROJECTS */}
        <FeaturedProjects />
        {/* 5. UPCOMING PROJECTS + ANNOUNCEMENTS */}
        <section className="py-12 md:py-16 bg-surface-container-low px-margin-mobile md:px-margin-desktop">
          <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            <UpcomingProjects />
            <Announcements />
          </div>
        </section>
        {/* 6. VOICE OF THE MOVEMENT */}
        <VoiceOfMovement />
        {/* 7. YOUR VOLUNTEER JOURNEY */}
        <VolunteerJourney />
        {/* 8. SUPPORT OUR MISSION */}
        <SupportMission />
      </main>
      <Footer />
    </>
  );
}
