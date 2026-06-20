import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import ServicesOverview from "@/components/home/ServicesOverview";
import AboutSnapshot from "@/components/home/AboutSnapshot";
import WhyNubac from "@/components/home/WhyNubac";
import CtaBanner from "@/components/home/CtaBanner";
import BranchesSection from "@/components/home/BranchesSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesOverview />
        <AboutSnapshot />
        <WhyNubac />
        <CtaBanner />
        <BranchesSection />
      </main>
      <Footer />
    </>
  );
}
