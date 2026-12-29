import { DotFigure } from "@/components/dots/dot-figure";
import type { PersonalInfo } from "@/lib/data";

const Opening = ({ profile }: { profile: PersonalInfo }) => (
  <section className="opening" aria-labelledby="opening-title">
    <div className="opening-words">
      <h1 id="opening-title" className="display">
        {profile.headline}
      </h1>
      <p className="lead">{profile.intro}</p>
      <p className="actions">
        <a href={`mailto:${profile.email}`} className="btn">
          Email me
        </a>
        <a href="#work" className="link">
          See my work
        </a>
      </p>
    </div>
    <DotFigure shape="one" className="opening-dot" />
  </section>
);

export default Opening;
