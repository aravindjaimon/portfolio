import type { SkillGroup } from "@/lib/data";

const Tools = ({ groups }: { groups: SkillGroup[] }) => (
  <section id="skills" className="chapter" aria-labelledby="tools-title">
    <h2 id="tools-title" className="sr-only">
      What I work with
    </h2>
    <p className="display statement">
      Mostly TypeScript, with React and Next.js up front, Node behind it and AWS
      underneath. Rust for when the web just won&apos;t cut&nbsp;it.
    </p>
    <details className="all-tools">
      <summary className="link">The full list</summary>
      <dl>
        {groups.map((group) => (
          <div key={group.key}>
            <dt>{group.label}</dt>
            <dd>{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </details>
  </section>
);

export default Tools;
