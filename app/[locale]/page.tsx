import { unstable_setRequestLocale } from "next-intl/server";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Timeline from "@/components/sections/Timeline";
import Projects from "@/components/sections/Projects";
import Testimonials from "@/components/sections/Testimonials";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";

export default function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);

  return (
    <>
      <Hero />
      <About />
      <Timeline />
      <Projects />
      <Testimonials />
      <Skills />
      <Contact />
    </>
  );
}
