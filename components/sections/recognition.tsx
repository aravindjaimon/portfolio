import type { Achievement, Education } from "@/lib/data";

interface RecognitionProps {
  education: Education[];
  certifications: string[];
  achievements: Achievement[];
}

const Recognition = ({
  education,
  certifications,
  achievements,
}: RecognitionProps) => (
  <section className="chapter" aria-labelledby="recognition-title">
    <h2 id="recognition-title" className="display title">
      Studies and awards.
    </h2>
    <div className="facts">
      <div>
        <h3>Degrees</h3>
        <ul>
          {education.map((item) => (
            <li key={item.degree}>
              {item.degree}
              <span className="muted">
                {item.institution}, {item.year ?? item.status.toLowerCase()}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3>Recognition</h3>
        <ul>
          {achievements.map((item) => (
            <li key={item.title}>
              {item.title}
              <span className="muted">
                {item.description}. {item.detail}.
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3>Google Cloud certificates</h3>
        <ul>
          {certifications.map((name) => (
            <li key={name}>{name.replace("GCP ", "")}</li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Recognition;
