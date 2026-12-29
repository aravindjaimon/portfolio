import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/config";

const Header = () => (
  <header className="site-header">
    <Link href="/" rel="home">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <path
            key={i}
            d="M16 1v30"
            transform={`rotate(${30 * i} 16 16)`}
            stroke="#ef672d"
            strokeWidth="4"
          />
        ))}
      </svg>
      {siteConfig.name}
    </Link>
    <nav aria-label="Primary">
      <Link href="/#work">Work</Link>
      <Link href="/#experience">About</Link>
      <Link href="/blog">Writing</Link>
      <Link href="/#contact">
        Contact <ArrowUpRight size={17} />
      </Link>
    </nav>
  </header>
);

export default Header;
