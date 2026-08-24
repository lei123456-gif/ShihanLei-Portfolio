import Link from "next/link";

const links = [
  ["Projects", "/projects"],
  ["Research", "/research"],
  ["Journey", "/journey"],
  ["Notes", "/notes"],
  ["About", "/about"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Shihan Lei 首页">
        <span className="brand-orbit" aria-hidden="true" />
        <span>SL.</span>
      </Link>
      <nav aria-label="主导航">
        {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <Link className="contact-link" href="/contact">Contact</Link>
      <details className="mobile-nav">
        <summary aria-label="打开导航"><span /><span /></summary>
        <div>
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <Link href="/contact">Contact</Link>
        </div>
      </details>
    </header>
  );
}
