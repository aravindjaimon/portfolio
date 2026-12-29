import { Hills } from "./hills";
import { ArrowUpRight } from "lucide-react";
import type { PersonalInfo } from "@/lib/data";
const Contact = ({ profile }: { profile: PersonalInfo }) => (
  <section id="contact" className="contact">
    <Hills repeat />
    <h2>What are you building?</h2>
    <p>
      I’m looking for a senior full-stack role. I prefer remote teams that work
      during the day in India. If that sounds like your team, I’d love to hear
      from you.
    </p>
    <a href={`mailto:${profile.email}`}>
      {profile.email} <ArrowUpRight />
    </a>
  </section>
);
export default Contact;
