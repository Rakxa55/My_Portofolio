"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { ClientEffects } from "@/components/ClientEffects";
import { Scene } from "@/components/DynamicComponents";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <ClientEffects />
      <Navbar />
      <main className="flex-1 relative z-1">
        <Hero Scene={Scene} />
        <Stats />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
