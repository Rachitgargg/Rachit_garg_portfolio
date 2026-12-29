import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectIndex from "@/components/ProjectIndex";
import ExperienceLedger from "@/components/ExperienceLedger";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 md:px-10">
        <Hero />
        <ProjectIndex />
        <ExperienceLedger />
      </main>
      <Footer />
    </div>
  );
}
