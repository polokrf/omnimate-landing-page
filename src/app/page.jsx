
import About from "@/Section/About";
import ContactUs from "@/Section/ContactUs";
import FooterCTA from "@/Section/FooterCTA";
import Hero from "@/Section/Hero";
import HowWeBuild from "@/Section/HowWeBuild";

import Service from "@/Section/Service";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Hero />
      <div className=" md:max-w-7xl w-full  md:space-y-4 space-y-2 mx-auto lg:px-6 px-3 ">
        <Service  />
        <HowWeBuild  />
        <About />
        <ContactUs />
        <FooterCTA />
      </div>
    </div>
  );
}
