import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 mt-32">
      <div className="mx-auto max-w-6xl px-6 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <p className="text-sm font-semibold text-foreground">UbuntuCode ZA</p>
          <p className="mt-2 text-sm text-muted-foreground max-w-xs">
            A South African NGO teaching kids to code and equipping teachers with AI literacy.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-medium text-foreground mb-3">Explore</p>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/courses" className="hover:text-sage">Courses</Link></li>
            <li><Link to="/projects" className="hover:text-sage">Projects</Link></li>
            <li><Link to="/about" className="hover:text-sage">About</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-medium text-foreground mb-3">Contact</p>
          <ul className="space-y-2 text-muted-foreground">
            <li>hello@ubuntucode.org.za</li>
            <li>Cape Town · Johannesburg · Durban</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} UbuntuCode ZA — Section 21 NPC. All rights reserved.
      </div>
    </footer>
  );
}