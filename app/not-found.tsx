import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main-content" className="case">
      <header>
        <p className="muted">404</p>
        <h1 className="display">Page not found</h1>
        <Link href="/" className="btn">
          Back to portfolio
        </Link>
      </header>
    </main>
  );
}
