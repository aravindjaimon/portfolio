import { Hills } from "./hills";
import Image from "next/image";
import { MapPin, Mail } from "lucide-react";
import type { PersonalInfo } from "@/lib/data";

const Opening = ({ profile }: { profile: PersonalInfo }) => (
  <section className="opening" aria-labelledby="opening-title">
    <Hills />
    <div className="introduction">
      <h1 id="opening-title">{profile.headline}</h1>
      <p className="role">{profile.title} at RaftLabs</p>
      <p className="bio">{profile.intro}</p>
      <p className="available">Open to senior full-stack roles</p>
      <div className="intro-links">
        <a href={`mailto:${profile.email}`} className="email">
          <Mail size={18} />
          Get in touch
        </a>
        <a href={profile.github}>GitHub</a>
        <a href={profile.linkedin}>LinkedIn</a>
      </div>
    </div>
    <figure className="portrait">
      <Image
        src="/images/aravind.jpg"
        width={460}
        height={460}
        alt="Aravind on a misty hillside with a backpack"
        priority
      />
      <figcaption>
        <MapPin size={18} /> {profile.location}
      </figcaption>
    </figure>
  </section>
);
export default Opening;
