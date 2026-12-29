import Link from "next/link";
import { DotFigure } from "@/components/dots/dot-figure";
import { projectDiagrams } from "@/lib/dots";
import type { Project } from "@/lib/data";

/** Layout per featured project, in the order they appear in the story. */
const FEATURED = [
  { glyph: "ledger", layout: "split" },
  { glyph: "terminal", layout: "wide" },
  { glyph: "brain", layout: "split flip" },
];

const Work = ({ projects }: { projects: Project[] }) => {
  const featured = FEATURED.flatMap(({ glyph, layout }) => {
    const project = projects.find((p) => p.featured && p.glyph === glyph);
    return project ? [{ project, layout }] : [];
  });
  const others = projects.filter((p) => !p.featured);

  return (
    <div id="work">
      {featured.map(({ project, layout }) => {
        const { shape, narrow, labels } = projectDiagrams[project.glyph];
        return (
          <section
            key={project.slug}
            className={layout}
            aria-labelledby={`work-${project.slug}`}
          >
            <div className="words">
              <h2 id={`work-${project.slug}`} className="display title">
                {project.headline}
              </h2>
              <div>
                <p className="lead">{project.summary}</p>
                <p className="actions">
                  <Link href={`/projects/${project.slug}`} className="link">
                    How we did it
                    <span className="sr-only">: {project.title}</span>
                  </Link>
                </p>
              </div>
            </div>
            <DotFigure shape={shape} narrow={narrow} labels={labels} />
          </section>
        );
      })}

      <section className="chapter" aria-labelledby="others-title">
        <h2 id="others-title" className="display title">
          A few others.
        </h2>
        <ul className="others">
          {others.map((project) => (
            <li key={project.slug}>
              <h3>
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h3>
              <p>{project.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default Work;
