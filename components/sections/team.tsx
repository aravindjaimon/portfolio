import { DotFigure } from "@/components/dots/dot-figure";

const Team = () => (
  <section id="story" className="split" aria-labelledby="team-title">
    <div className="words">
      <h2 id="team-title" className="display title">
        Now there are thirty of&nbsp;us.
      </h2>
      <p className="lead">
        Thirty-something, if you&apos;re counting. I picked the stack, shipped
        the first systems and have mentored more than ten of the people who came
        after me. We still work by the coding standards I set up back then.
      </p>
    </div>
    <DotFigure shape="team" />
  </section>
);

export default Team;
