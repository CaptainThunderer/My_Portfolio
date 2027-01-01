import { Achievements } from "@/components/achievements/Achievements";
import { Certifications } from "@/components/certifications/Certifications";
import { Contact } from "@/components/contact/Contact";
import { Timeline } from "@/components/experience/Timeline";
import { Hero } from "@/components/hero/Hero";
import { Intro } from "@/components/intro/Intro";
import { Missions } from "@/components/missions/Missions";
import { Origin } from "@/components/origin/Origin";
import { Powers } from "@/components/powers/Powers";
import { ResumeSection } from "@/components/resume/ResumeSection";

export default function Home() {
  return (
    <>
      <Intro />
      <Hero />
      <Origin />
      <Powers />
      <Missions />
      <Timeline />
      <Achievements />
      <Certifications />
      <ResumeSection />
      <Contact />
    </>
  );
}
