import { Link } from "@tanstack/react-router";
import { Code2 } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-sage/15 text-sage ring-1 ring-sage/30 transition-transform group-hover:rotate-3">
            <Code2 className="h-5 w-5" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-foreground">
            Ubuntu<span className="text-sage">Code</span> ZA
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary/60"
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "rounded-full px-4 py-2 text-sm text-sage bg-secondary/80" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
          className="hidden md:inline-flex items-center rounded-full bg-sage px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
        >
          Get involved
        </Link>
      </div>
    </header>
  );
}