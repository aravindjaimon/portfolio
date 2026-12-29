import Link from "next/link";
import { siteConfig } from "@/lib/config";

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Career", href: "/#experience" },
  { label: "Blog", href: "/blog" },
];

const Header = () => (
  <header className="site-header">
    <Link href="/" rel="home">
      {siteConfig.name}
    </Link>
    <nav aria-label="Primary">
      {navLinks.map((link) => (
        <Link key={link.label} href={link.href}>
          {link.label}
        </Link>
      ))}
    </nav>
  </header>
);

export default Header;
