import { Brand } from "./header";
import type { PersonalInfo } from "@/lib/data";

const Footer = ({ profile }: { profile: PersonalInfo }) => {
  const links = [
    { href: profile.linkedin, label: "LinkedIn" },
    { href: profile.github, label: "GitHub" },
    { href: profile.npm, label: "npm" },
    { href: "/feed.xml", label: "RSS" },
  ];

  return (
    <footer className="site-footer">
      <Brand />
      <ul>
        {links.map(({ href, label }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("/") ? undefined : "_blank"}
              rel="noopener noreferrer"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
};

export default Footer;
