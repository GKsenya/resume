import type { Metadata } from "next";
import { Certificates } from "../GregorStarkov/certificates";
import { Education } from "../GregorStarkov/education";
import { Experience } from "../GregorStarkov/experience";
import { ExperienceBeforeIT } from "../GregorStarkov/experienceBeforeIT";
import { Feedback } from "../GregorStarkov/feedback";
import { Introduce } from "../GregorStarkov/introduce";
import { Navigation } from "../GregorStarkov/navigation";
import { Skills } from "../GregorStarkov/skills";

export const metadata: Metadata = {
  title: "Старков Георгий | ios-разработчик",
};

export default function LegacyGeorgiyStarkovPage() {
  return (
    <main>
      <Navigation />
      <Introduce />
      <Skills />
      <Experience />
      <ExperienceBeforeIT />
      <Education />
      <Certificates />
      <Feedback />
    </main>
  );
}
