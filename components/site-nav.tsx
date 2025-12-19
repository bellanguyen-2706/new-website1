import Link from "next/link";
import Image from "next/image";

const navItems = [
  { href: "/features", label: "Features" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function SiteNav() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/50">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/cq-logo.svg"
            alt="CQ"
            width={96}
            height={28}
            priority
          />
        </Link>

        {/* Center nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/features"
            className="hidden rounded-md border border-border/50 bg-background/30 px-3 py-1.5 text-sm text-foreground/90 backdrop-blur transition hover:bg-background/50 md:inline-flex"
          >
            Explore
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-semibold text-primary-foreground"
            style={{
              background: "linear-gradient(90deg, var(--cq-blue), var(--cq-mint))",
              boxShadow: "0 10px 30px color-mix(in oklch, var(--cq-blue) 22%, transparent)",
            }}
          >
            Request demo
          </Link>
        </div>
      </div>
    </header>
  );
}
