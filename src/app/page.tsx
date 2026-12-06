import Nav from "@/components/layout/Nav";
import SideElements from "@/components/layout/SideElements";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import LeadershipResults from "@/components/sections/LeadershipResults";
import Experience from "@/components/sections/Experience";
import CaseStudies from "@/components/sections/CaseStudies";
import MyStory from "@/components/sections/MyStory";
import TechnicalBackground from "@/components/sections/TechnicalBackground";
import Connect from "@/components/sections/Connect";

export default function Home() {
  return (
    <>
      <Nav />
      <SideElements />

      <main id="main-content">
        <Hero />
        <LeadershipResults />
        <Experience />
        <CaseStudies />
        <MyStory />
        <TechnicalBackground />
        <Connect />
      </main>

      <Footer />
    </>
  );
}
