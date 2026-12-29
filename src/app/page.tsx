import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectIndex from "@/components/ProjectIndex";
import SectionPlaceholder from "@/components/SectionPlaceholder";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 md:px-10">
        <Hero />
        <ProjectIndex />
        <SectionPlaceholder
          id="experience"
          index="02"
          label="EXPERIENCE & LEDGER"
          note="[Experience, Leadership, Skills & Certifications — Coming in Phase 3]"
        />
      </main>
      <Footer />
    </div>
  );
}
