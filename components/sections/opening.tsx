import Image from "next/image";
import { ArrowDown, MapPin, Mail } from "lucide-react";
import type { PersonalInfo } from "@/lib/data";

export default function Opening({ profile }: { profile: PersonalInfo }) {
  return (
    <section className="opening" aria-labelledby="opening-title">
      <div className="introduction">
        <div className="availability">Open to work</div>
        <h1 id="opening-title">
          {profile.name}
          <span>.</span>
        </h1>
        <p className="role">{profile.title} &amp; Tech Lead</p>
        <p className="bio">{profile.intro}</p>
        <div className="intro-links">
          <a className="btn ts-button" href="#work">
            <span>View work</span>
            <ArrowDown size={18} />
          </a>
          <a aria-label="GitHub" href={profile.github}>
            <svg
              viewBox="0 0 24 24"
              width="23"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .6A11.7 11.7 0 0 0 8.3 23.4c.6.1.8-.25.8-.56v-2.17c-3.27.7-3.96-1.4-3.96-1.4-.54-1.35-1.3-1.71-1.3-1.71-1.06-.73.08-.71.08-.71 1.18.08 1.8 1.2 1.8 1.2 1.04 1.8 2.74 1.28 3.41.98.1-.76.4-1.28.75-1.57-2.61-.3-5.35-1.3-5.35-5.8 0-1.28.46-2.33 1.21-3.15-.12-.3-.52-1.5.12-3.11 0 0 .98-.31 3.22 1.2q2.92-.8 5.86 0c2.24-1.51 3.22-1.2 3.22-1.2.64 1.61.24 2.81.12 3.11.76.82 1.21 1.87 1.21 3.15 0 4.51-2.75 5.5-5.36 5.8.43.36.8 1.07.8 2.17v3.21c0 .31.22.67.81.56A11.7 11.7 0 0 0 12 .6" />
            </svg>
          </a>
          <a aria-label="LinkedIn" href={profile.linkedin}>
            <svg
              viewBox="0 0 24 24"
              width="22"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M2 0h20q2 0 2 2v20q0 2-2 2H2q-2 0-2-2V2Q0 0 2 0M3.5 9H7v11.5H3.5zM3.2 5.3a2.05 2.05 0 1 0 4.1 0 2.05 2.05 0 1 0-4.1 0M9.4 9v11.5H13v-6c0-3.5 4.1-3.7 4.1 0v6h3.5v-6.8c0-6.3-5.6-5.7-7.6-3.1V9z"
              />
            </svg>
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email Aravind">
            <Mail size={25} />
          </a>
        </div>
      </div>
      <figure className="portrait">
        <svg className="contours" viewBox="0 0 800 500" aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => (
            <path
              key={i}
              d={`M${60 + i * 14} 520 C ${-50 + i * 9} ${315 - i * 3} ${245 + i * 8} ${435 - i * 5} ${284 + i * 12} ${209 + i * 2} S ${660 + i * 6} ${239 - i * 10} 840 ${-95 + i * 12}`}
            />
          ))}
        </svg>
        <div className="photo">
          <Image
            src="/images/aravind.jpg"
            width={480}
            height={480}
            priority
            alt="Aravind hiking in the hills"
          />
        </div>
        <svg
          className="ink"
          viewBox="0 0 400 400"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
        >
          <path strokeWidth="6" d="M37 94 12 82M57 68 41 37M84 48 82 26" />
          <path
            pathLength="1"
            strokeWidth="5"
            d="M336 204C484 153 349 307 143 344S-18 299 37 261M37 261q-9 11-13 23m13-23-26 4"
          />
        </svg>
        <figcaption>
          <MapPin size={16} />
          {profile.location}
        </figcaption>
      </figure>
    </section>
  );
}
