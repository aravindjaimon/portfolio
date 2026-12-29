import Journey from "./journey";
import { experience } from "@/lib/data";
export default function Career() {
  return (
    <>
      <Journey jobs={[...experience].reverse()} />
      <section className="split" id="story">
        <h2>How I work</h2>
        <div className="steps">
          <p>
            I like to follow a feature from the React screen to the background
            job that runs hours later. That’s where I work with QA to find edge
            cases.
          </p>
          <p>
            One question I keep coming back to is{" "}
            <em>“What could change while this job is waiting in a queue?”</em>{" "}
            Take an account scheduled for deletion. A payout could still be
            pending when the job runs. I worked on the cancellation notice
            people saw in the app and the checks that stopped the job and
            recorded why.
          </p>
        </div>
      </section>
    </>
  );
}
