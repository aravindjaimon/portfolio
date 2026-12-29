import Link from "next/link";
import { DotFigure } from "@/components/dots/dot-figure";

const RaftStack = ({ npm }: { npm: string }) => (
  <section className="split" aria-labelledby="raftstack-title">
    <div className="words">
      <h2 id="raftstack-title" className="display title">
        Starting a project used to take us days.
      </h2>
      <p className="lead">
        Same configs, same hooks, copied over from whichever repo looked best.
        So I took a week and built RaftStack, a command-line tool that does the
        lot in about 20 seconds.
      </p>
      <p className="lead">
        Everyone here uses it now. We went from two or three broken builds a
        week on main to none.
      </p>
      <p className="actions">
        <Link href="/blog/building-raftstack-cli" className="link">
          Why I built it
        </Link>
        <a
          href={npm}
          className="link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Get it on npm
        </a>
      </p>
    </div>
    <DotFigure shape="sameStart" labels={["2–3 days", "20 seconds"]} />
  </section>
);

export default RaftStack;
