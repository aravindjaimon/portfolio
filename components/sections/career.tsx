import type { Experience } from "@/lib/data";

const Career = ({ experience }: { experience: Experience[] }) => (
  <section id="experience" className="chapter" aria-labelledby="career-title">
    <h2 id="career-title" className="display title">
      Where I&apos;ve worked.
    </h2>
    <ol className="career">
      {experience.map((job) => (
        <li key={`${job.company}-${job.period}`}>
          <p className="when">{job.period}</p>
          <div>
            <h3>{job.role}</h3>
            <p className="muted">{job.company}</p>
          </div>
          <p>{job.highlights.join(" ")}</p>
        </li>
      ))}
    </ol>
  </section>
);

export default Career;
