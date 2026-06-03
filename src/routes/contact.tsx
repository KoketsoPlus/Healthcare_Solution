import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — UbuntuCode ZA" },
      { name: "description", content: "Get in touch to partner, sponsor or volunteer with UbuntuCode ZA." },
      { property: "og:title", content: "Contact — UbuntuCode ZA" },
      { property: "og:description", content: "Partner with us, sponsor a school, or volunteer your time." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-20 pb-24 grid md:grid-cols-[1fr_1fr] gap-12">
      <div>
        <p className="text-sm text-sage font-medium">Get in touch</p>
        <h1 className="mt-2 text-5xl font-semibold tracking-tight text-foreground">Let&apos;s build something.</h1>
        <p className="mt-4 text-muted-foreground">
          Whether you&apos;re a school, a funder, a teacher, or a developer wanting to give a Saturday — we&apos;d love to hear from you.
        </p>
        <ul className="mt-8 space-y-4 text-sm">
          <li className="flex items-center gap-3 text-muted-foreground"><Mail className="h-4 w-4 text-sage" /> hello@ubuntucode.org.za</li>
          <li className="flex items-center gap-3 text-muted-foreground"><Phone className="h-4 w-4 text-sage" /> +27 21 555 0144</li>
          <li className="flex items-center gap-3 text-muted-foreground"><MapPin className="h-4 w-4 text-sage" /> 18 Loop Street, Cape Town · 8001</li>
        </ul>
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); alert("Thanks! We'll be in touch shortly."); }}
        className="rounded-2xl border border-border bg-card p-6 space-y-4"
      >
        <div>
          <label className="text-xs font-medium text-muted-foreground">Name</label>
          <input required className="mt-1 w-full rounded-lg bg-background border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:border-sage" />
        </div>
        <div>
          <label className="text-xs font-medium text-muted-foreground">Email</label>
          <input required type="email" className="mt-1 w-full rounded-lg bg-background border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:border-sage" />
        </div>
        <div>
          <label className="text-xs font-medium text-muted-foreground">I&apos;m reaching out as a…</label>
          <select className="mt-1 w-full rounded-lg bg-background border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:border-sage">
            <option>School / educator</option>
            <option>Funder / sponsor</option>
            <option>Volunteer</option>
            <option>Parent / learner</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-muted-foreground">Message</label>
          <textarea required rows={4} className="mt-1 w-full rounded-lg bg-background border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:border-sage" />
        </div>
        <button type="submit" className="w-full rounded-full bg-sage px-5 py-3 text-sm font-medium text-primary-foreground hover:scale-[1.01] transition">
          Send message
        </button>
      </form>
    </section>
  );
}