import Hero from "../sections/Hero";
import Showreel from "../sections/Showreel";
import Services from "../sections/Services";
import WhyChooseUs from "../sections/WhyChooseUs";
import Testimonials from "../sections/Testimonials";
import Process from "../sections/Process";
import CTA from "../sections/CTA";
import Clients from "../sections/Clients";
import ClientLogoMarquee from "../components/ClientLogoMarquee";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientLogoMarquee />
      <Showreel />
      <Services />
      <WhyChooseUs />
      <Clients />
      <Testimonials />
      <Process />
      <CTA bgClassName="bg-[#F0EEE8]" />
    </>
  );
}
