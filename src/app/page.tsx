import { Hero } from "@/components/sections/Hero";
import { Flagship } from "@/components/sections/Flagship";
import { Audiences } from "@/components/sections/Audiences";
import { Problem } from "@/components/sections/Problem";
import { Services } from "@/components/sections/Services";
import { Platforms } from "@/components/sections/Platforms";
import { Solution } from "@/components/sections/Solution";
import { Why } from "@/components/sections/Why";
import { Team } from "@/components/sections/Team";
import { Vision } from "@/components/sections/Vision";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="-mt-24">
      <Hero />
      <Flagship />
      <Audiences />
      <Problem />
      <Services />
      <Platforms />
      <Solution />
      <Why />
      <Team />
      <Vision />
      <Contact />
    </main>
  );
}
