import Opening from "@/components/sections/opening";
import Work from "@/components/sections/work";
import Career from "@/components/sections/career";
import Contact from "@/components/sections/contact";
import { personalInfo, projects } from "@/lib/data";

export default function Home() {
  return (
    <main id="main-content" className="home">
      <Opening profile={personalInfo} />
      <Work projects={projects} />
      <Career />
      <Contact profile={personalInfo} />
    </main>
  );
}
