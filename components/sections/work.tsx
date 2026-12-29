import { PayoutPreview, CheckoutPreview } from "./previews";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { skillGroups, type Project } from "@/lib/data";
import WorkDisclosure from "./work-disclosure";
import ReferralDemo from "./referral-demo";

const Work = ({ projects }: { projects: Project[] }) => {
  const payments = projects.find(
    (p) => p.slug === "enterprise-affiliate-platform"
  );
  const checkout = projects.find((p) => p.slug === "desktop-retail-management");

  return (
    <section id="work" aria-labelledby="work-title">
      <div id="featured-work" className="featured-work">
        <h2 id="work-title">Selected work</h2>
        {payments && (
          <article className="story payments">
            <Link href={`/projects/${payments.slug}`}>
              <PayoutPreview />
              <h3 id={`work-${payments.slug}`}>
                {payments.title}
                <ArrowUpRight />
              </h3>
              <p>{payments.summary}</p>
              <small>TypeScript · AWS Lambda · PostgreSQL</small>
            </Link>
          </article>
        )}
        {checkout && (
          <article className="story checkout">
            <Link href={`/projects/${checkout.slug}`}>
              <CheckoutPreview />
              <h3 id={`work-${checkout.slug}`}>
                {checkout.title}
                <ArrowUpRight />
              </h3>
              <p>{checkout.summary}</p>
              <small>React · Rust · SQLite</small>
            </Link>
          </article>
        )}
      </div>
      <p className="preview-note">Interface illustrations use sample data.</p>
      <section className="results">
        <h2>Engineering decisions</h2>
        <div className="comparisons">
          {payments && <ReferralDemo question={payments.headline} />}
          <div className="checkout">
            <h3>How fast can a till sync?</h3>
            <p>We rebuilt the desktop app in Rust and Tauri.</p>
            {/* Bounds from the desktop-retail-management case study. */}
            <table>
              <caption>
                On older machines the app could use more than 800 MB of memory
                and sometimes crash.
              </caption>
              <thead>
                <tr>
                  <td />
                  <th scope="col">Before</th>
                  <th scope="col">After</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Sync time</th>
                  <td>&gt;5 min</td>
                  <td>&lt;10 sec</td>
                </tr>
                <tr>
                  <th scope="row">Memory</th>
                  <td>&gt;800 MB</td>
                  <td>&lt;100 MB</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="story raftstack">
        <Link href="/blog/building-raftstack-cli">
          <div>
            <h3 id="raftstack-title">RaftStack CLI</h3>
            <small>TypeScript · Node.js · CLI</small>
          </div>
          <p>
            We used to start projects by copying config files from the last one.
            I built a CLI that sets up TypeScript, linting and Git hooks in
            about 20 seconds.
          </p>
          <Image
            src="/images/blog/raftstack-cover.png"
            alt="RaftStack README and installation commands in the editor"
            width={4832}
            height={2634}
            sizes="(max-width: 760px) 180vw, (max-width: 1272px) 88vw, 1120px"
          />
        </Link>
      </section>
      <WorkDisclosure name="projects">
        <summary id="others-title">
          More projects <ChevronDown size={19} />
        </summary>
        {projects
          .filter((p) => p !== payments && p !== checkout)
          .map((p) => (
            <Link
              id={`work-${p.slug}`}
              key={p.slug}
              href={`/projects/${p.slug}`}
            >
              <strong>{p.title}</strong>
              <span>{p.summary}</span>
            </Link>
          ))}
      </WorkDisclosure>
      <WorkDisclosure name="skills" className="skills">
        <summary>
          What I work with <ChevronDown size={19} />
        </summary>
        {/* A fragment inside closed details triggers native disclosure and focus. */}
        <dl id="skills" tabIndex={-1}>
          {skillGroups.map((group) => (
            <div key={group.key}>
              <dt>{group.label}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </WorkDisclosure>
    </section>
  );
};
export default Work;
