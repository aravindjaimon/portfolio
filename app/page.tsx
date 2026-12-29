import { DotField } from "@/components/dots/dot-field";
import Opening from "@/components/sections/opening";
import Team from "@/components/sections/team";
import Work from "@/components/sections/work";
import RaftStack from "@/components/sections/raftstack";
import Tools from "@/components/sections/tools";
import Career from "@/components/sections/career";
import Recognition from "@/components/sections/recognition";
import Contact from "@/components/sections/contact";
import {
  achievements,
  certifications,
  education,
  experience,
  personalInfo,
  projects,
  skillGroups,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      <DotField />
      <main id="main-content" className="home">
        <Opening profile={personalInfo} />
        <Team />
        <Work projects={projects} />
        <RaftStack npm="https://www.npmjs.com/package/@raftlabs/raftstack" />
        <Tools groups={skillGroups} />
        <Career experience={experience} />
        <Recognition
          education={education}
          certifications={certifications}
          achievements={achievements}
        />
        <Contact profile={personalInfo} />
      </main>
    </>
  );
}
