"use client";

import { useState } from "react";

function deliver(previous = { attempts: 0, paid: new Set<string>() }) {
  const paid = new Set(previous.paid);
  paid.add("sample-referral");
  return { attempts: previous.attempts + 1, paid };
}

export default function ReferralDemo({ question }: { question: string }) {
  // A single sample referral can be delivered more than once.
  const [{ attempts, paid }, setLedger] = useState(() => deliver());

  return (
    <figure className="referral-demo">
      <figcaption>{question}</figcaption>
      <p className="simulation-note">
        Simulation of one referral delivered repeatedly. No real payments are
        made.
      </p>
      <dl aria-live="polite" aria-atomic="true">
        <div>
          <dt>Deliveries</dt>
          <dd key={attempts}>{attempts}</dd>
        </div>
        <div>
          <dt>Commissions</dt>
          <dd>{paid.size}</dd>
        </div>
      </dl>
      <div className="demo-actions">
        <button type="button" onClick={() => setLedger(deliver)}>
          Retry delivery
        </button>
        <button type="button" onClick={() => setLedger(deliver())}>
          Reset demo
        </button>
      </div>
    </figure>
  );
}
