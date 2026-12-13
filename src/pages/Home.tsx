import { Hero } from "../components/home/Hero";
import { ProofBar } from "../components/home/ProofBar";
import { FaceStrip } from "../components/home/FaceStrip";
import { ForWhom } from "../components/home/ForWhom";
import { Signs } from "../components/home/Signs";
import { LiveBuilds } from "../components/home/LiveBuilds";
import { Packages } from "../components/home/Packages";
import { HowIWork } from "../components/home/HowIWork";
import { About } from "../components/home/About";
import { FieldNotes } from "../components/home/FieldNotes";
import { Faq } from "../components/home/Faq";
import { FinalCTA } from "../components/home/FinalCTA";
import { Contact } from "../components/home/Contact";
import { useSeo } from "../lib/seo";

export default function Home() {
  useSeo({
    title: "M.Heax — one page that brings you calls, live in 3 days",
    description:
      "The 9pm client books a call — not another firm. One page, three questions, a real time on your calendar. Live in 3 days. $500. You see it first.",
    path: "/",
  });

  return (
    <>
      <Hero />
      <ProofBar />
      <FaceStrip />
      <ForWhom />
      <Signs />
      <LiveBuilds />
      <Packages />
      <HowIWork />
      <About />
      <FieldNotes />
      <Faq />
      <FinalCTA />
      <Contact />
    </>
  );
}
