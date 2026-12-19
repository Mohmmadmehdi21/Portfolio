import React from "react";
import { Preloader } from "@/components/sections/Preloader";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Philosophy } from "@/components/sections/Philosophy";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Achievements } from "@/components/sections/Achievements";
import { Journey } from "@/components/sections/Journey";
import { BeyondCoding } from "@/components/sections/BeyondCoding";
import { Exploring } from "@/components/sections/Exploring";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <Hero />
      <About />
      <Philosophy />
      <Skills />
      <Projects />
      <Achievements />
      <Journey />
      <BeyondCoding />
      <Exploring />
      <Contact />
    </>
  );
}
