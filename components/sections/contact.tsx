import { ArrowUpRight } from "lucide-react";
import type { PersonalInfo } from "@/lib/data";
export default function Contact({ profile }: { profile: PersonalInfo }) {
  return (
    <section id="contact" className="contact">
      <h2>Get in touch</h2>
      <p>
        I’m interested in tech lead, senior software engineer and forward
        deployed engineer roles. I prefer remote teams that work during the day
        in India.
      </p>
      <a href={`mailto:${profile.email}`}>
        {profile.email} <ArrowUpRight />
      </a>
    </section>
  );
}
