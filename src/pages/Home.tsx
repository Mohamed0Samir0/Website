import { Hero } from "../components/home/Hero";
import { useSeo } from "../lib/seo";
import { ProofBar } from "../components/home/ProofBar";
import { ClientStories } from "../components/home/ClientStories";
import { LiveBuilds } from "../components/home/LiveBuilds";
import { FieldNotes } from "../components/home/FieldNotes";
import { Packages } from "../components/home/Packages";
import { WhatIDo } from "../components/home/WhatIDo";
import { HowIWork } from "../components/home/HowIWork";
import { About } from "../components/home/About";
import { BehindMHeax } from "../components/home/BehindMHeax";
import { FinalCTA } from "../components/home/FinalCTA";
import { Contact } from "../components/home/Contact";

export default function Home() {
  useSeo({
    title: "M.Heax — websites, demos & AI automation for firms that sell trust",
    description:
      "One page, a three-question intake and a booking slot — live in 72 hours for $400. You see it on staging before you pay. Websites and automation for immigration firms.",
    path: "/",
  });

  return (
    <>
      <Hero />
      <ProofBar />
      <ClientStories />
      <LiveBuilds />
      <FieldNotes />
      <Packages />
      <WhatIDo />
      <HowIWork />
      <About />
      <BehindMHeax />
      <FinalCTA />
      <Contact />
    </>
  );
}
