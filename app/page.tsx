import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Features from "@/app/components/Features";
import Audience from "@/app/components/Audience";
import HowItWorks from "@/app/components/HowItWorks";
import CTABanner from "@/app/components/CTABanner";
import Terms from "@/app/components/Terms";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Audience />
      <HowItWorks />
      <CTABanner />
      <Terms />
      <Footer />
    </main>
  );
}
