import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { Mark } from "../mark";

export function Brand() {
  return (
    <Link href="/" className="brand" rel="home">
      <Mark />
      {siteConfig.name}
    </Link>
  );
}

export default function Header() {
  return (
    <header className="site-header">
      <Brand />
      <nav aria-label="Primary">
        <Link href="/#work">Work</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/blog">Writing</Link>
        <Link href="/#contact" className="contact-link">
          Get in touch <ArrowUpRight size={18} aria-hidden />
        </Link>
      </nav>
    </header>
  );
}
