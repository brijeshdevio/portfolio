import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { HowIWork } from "@/components/sections/how-i-work";
import { Navbar } from "@/components/sections/navbar";
import { ProofOfWork } from "@/components/sections/proof-of-work";
import { SelectedWork } from "@/components/sections/selected-work";
import { Stack } from "@/components/sections/stack";
import { TechStrip } from "@/components/sections/tech-strip";
import { WhatIBuild } from "@/components/sections/what-i-build";

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TechStrip />
        <SelectedWork />
        <WhatIBuild />
        <About />
        <Stack />
        <HowIWork />
        <ProofOfWork />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
