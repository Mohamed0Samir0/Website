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
    title: "M.Heax — Websites, product demos & AI automation",
    description:
      "Independent studio. Conversion websites, working product demos, and the AI/automation systems behind them. One page live in 14 days. Founding rate for the first two immigration firms.",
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
