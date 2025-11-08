import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Steps from "@/components/Steps";
import WaitlistCTA from "@/components/WaitlistCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Steps />
      <WaitlistCTA />
    </>
  );
}
