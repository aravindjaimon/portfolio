"use client";

import { useState } from "react";
import type { PersonalInfo } from "@/lib/data";

const Contact = ({ profile }: { profile: PersonalInfo }) => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="contact"
      aria-labelledby="contact-title"
      data-dot-fill
    >
      <h2 id="contact-title" className="display">
        Say hello.
      </h2>
      <p className="lead">
        I&apos;m in Kerala, India. If you&apos;re building something at scale,
        or the team to build it, I&apos;d like to hear about it.
      </p>
      <p className="actions">
        <a href={`mailto:${profile.email}`} className="btn btn-large">
          {profile.email}
        </a>
        <button type="button" onClick={copyEmail} className="link">
          {copied ? "Email copied" : "Copy email"}
        </button>
      </p>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email copied" : ""}
      </span>
    </section>
  );
};

export default Contact;
