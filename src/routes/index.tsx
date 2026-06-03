import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Code2, Sparkles, GraduationCap, Users, Rocket } from "lucide-react";
import heroImg from "@/assets/hero-kids-coding.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UbuntuCode ZA — Coding for kids, AI for teachers" },
      { name: "description", content: "A South African NGO teaching young learners to code and equipping teachers with practical AI literacy." },
      { property: "og:title", content: "UbuntuCode ZA" },
      { property: "og:description", content: "Coding classes for SA learners. AI training for SA teachers." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10 opacity-70"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,oklch(0.82_0.05_150/0.18),transparent_55%)]" />
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-sage/10 px-3 py-1 text-xs font-medium text-sage">
              <Sparkles className="h-3.5 w-3.5" /> Section 21 NPC · est. 2019
            </span>
            <h1 className="mt-6 text-5xl md:text-6xl font-semibold tracking-tight text-foreground leading-[1.05]">
              Coding for the next generation. <span className="text-sage">AI for the teachers</span> guiding them.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              UbuntuCode ZA brings hands-on coding classes to South African schools and trains teachers
              to use AI responsibly in the classroom — from Khayelitsha to Soweto.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/courses" className="inline-flex items-center gap-2 rounded-full bg-sage px-5 py-3 text-sm font-medium text-primary-foreground hover:scale-[1.02] transition">
                Explore courses <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/projects" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground hover:bg-secondary/60 transition">
                See our work
              </Link>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                { k: "12,400+", v: "Learners taught" },
                { k: "780", v: "Teachers trained" },
                { k: "63", v: "Partner schools" },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="text-2xl font-semibold text-sage">{s.k}</dt>
                  <dd className="text-xs text-muted-foreground mt-1">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-sage/15 blur-3xl" />
            <img
              src={heroImg}
              alt="South African learners coding together"
              width={1600}
              height={1100}
              className="relative rounded-3xl border border-border shadow-[var(--shadow-elegant)] object-cover aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { Icon: Code2, title: "Coding clubs", text: "Weekly after-school clubs for grades 4–12, taught in English, isiXhosa & isiZulu.", to: "/coding-clubs" as const },
            { Icon: GraduationCap, title: "Teacher AI training", text: "CPTD-accredited workshops on using AI tools responsibly in the SA curriculum.", to: "/teacher-ai-training" as const },
            { Icon: Rocket, title: "Real projects", text: "Learners ship apps that solve real community problems — and we publish them.", to: "/real-projects" as const },
          ].map(({ Icon, title, text, to }) => (
            <Link key={title} to={to} className="group block rounded-2xl border border-border bg-card p-6 transition hover:border-sage/40 hover:shadow-[var(--shadow-glow)] hover:-translate-y-0.5">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-sage/10 text-sage ring-1 ring-sage/20">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-sage">
                Learn more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl border border-border bg-card/60 p-10 md:p-14 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sage/20 blur-3xl" />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-6 items-end">
            <div>
              <Users className="h-6 w-6 text-sage" />
              <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-foreground tracking-tight max-w-2xl">
                Partner with us, sponsor a school, or volunteer your time.
              </h2>
              <p className="mt-3 text-muted-foreground max-w-xl">
                BBBEE-compliant. SARS Section 18A receipts on request.
              </p>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-medium text-primary-foreground hover:scale-[1.02] transition">
              Get in touch <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
