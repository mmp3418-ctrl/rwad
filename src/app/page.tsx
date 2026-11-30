"use client";

import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Sectors } from "@/components/Sectors";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { useApp } from "@/context/AppContext";

export default function HomePage() {
  const { locale } = useApp();

  useEffect(() => {
    document.body.setAttribute("data-locale", locale);
  }, [locale]);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Sectors />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
