import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, Clock, CheckCircle2, ShieldCheck, BookOpenCheck, Users2, Award } from "lucide-react";
import teachersImg from "@/assets/teachers-ai.jpg";

export const Route = createFileRoute("/teacher-ai-training")({
  head: () => ({
    meta: [
      { title: "Teacher AI Training — UbuntuCode ZA" },
      { name: "description", content: "Practical, CPTD-accredited AI training for South African teachers. Lesson planning, marking, ethics and POPIA." },
      { property: "og:title", content: "Teacher AI Training — UbuntuCode ZA" },
      { property: "og:description", content: "Equip your staff with responsible, classroom-ready AI skills aligned to CAPS." },
    ],
  }),
  component: TeacherAIPage,
});

const modules = [
  { n: "01", t: "Foundations of AI", h: "4 hours", d: "What AI actually is (and isn&apos;t), how language models work in plain English, and the tools shaping classrooms today." },
  { n: "02", t: "Lesson Planning with AI", h: "6 hours", d: "Generate lesson plans, worksheets, and differentiated activities aligned to CAPS — without losing your professional voice." },
  { n: "03", t: "Marking & Feedback", h: "5 hours", d: "Use AI as a co-marker for rubric-based assessment. Faster turnaround, fairer feedback, your final say." },
  { n: "04", t: "Subject Tracks", h: "8 hours", d: "Choose Maths, Natural Sciences, Languages, or EMS. Subject-specific prompts, exemplars and pitfalls." },
  { n: "05", t: "Ethics, Bias & POPIA", h: "4 hours", d: "What you may share, what you must not, and how to talk to learners about responsible AI use." },
  { n: "06", t: "Capstone & Certification", h: "3 hours", d: "Build one full AI-assisted unit for your class. Present, refine, get certified." },
];

function TeacherAIPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-70" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,oklch(0.82_0.05_150/0.18),transparent_55%)]" />
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-16 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-sage/10 px-3 py-1 text-xs font-medium text-sage">
              <Award className="h-3.5 w-3.5" /> SACE & CPTD accredited
            </span>
            <h1 className="mt-6 text-5xl md:text-6xl font-semibold tracking-tight text-foreground leading-[1.05]">
              Teacher <span className="text-sage">AI Training</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              A practical 30-hour programme that turns South African educators into confident,
              responsible users of AI — in the classroom, in the marking pile, and in the staffroom.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-sage px-5 py-3 text-sm font-medium text-primary-foreground hover:scale-[1.02] transition">
                Enrol your school <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/courses" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground hover:bg-secondary/60 transition">
                Browse all courses
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-sage/15 blur-3xl" />
            <img
              src={teachersImg}
              alt="South African teachers in an AI training workshop"
              width={1600}
              height={1100}
              loading="lazy"
              className="relative rounded-3xl border border-border shadow-[var(--shadow-elegant)] object-cover aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { Icon: GraduationCap, t: "Who it&apos;s for", d: "Primary and secondary teachers in any subject — no prior tech background required." },
            { Icon: Clock, t: "Time commitment", d: "30 hours total. Run as 5 full days, weekly evenings, or weekend cohorts." },
            { Icon: ShieldCheck, t: "POPIA-safe", d: "Every tool we recommend respects learner data. We teach what to use — and what to avoid." },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-6">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-sage/10 text-sage ring-1 ring-sage/20">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground" dangerouslySetInnerHTML={{ __html: t }} />
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: d }} />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex items-center gap-3 mb-8">
          <BookOpenCheck className="h-5 w-5 text-sage" />
          <h2 className="text-3xl font-semibold text-foreground">How the course is structured</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {modules.map((m) => (
            <article key={m.n} className="rounded-2xl border border-border bg-card p-6 transition hover:border-sage/40">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-sage">Module {m.n}</p>
                  <h3 className="mt-1 text-lg font-semibold text-foreground">{m.t}</h3>
                </div>
                <span className="text-xs rounded-full bg-sage/10 text-sage px-2.5 py-1 border border-sage/20 whitespace-nowrap inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {m.h}
                </span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: m.d }} />
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl border border-border bg-card p-10 md:p-14">
          <div className="flex items-center gap-3 mb-6">
            <Users2 className="h-5 w-5 text-sage" />
            <h2 className="text-2xl font-semibold text-foreground">What you&apos;ll walk away with</h2>
          </div>
          <ul className="grid md:grid-cols-2 gap-x-10 gap-y-4">
            {[
              "A full toolkit of AI prompts mapped to your subject and grade",
              "10 ready-to-use lesson plans co-built with AI",
              "A marking workflow that saves 3–5 hours a week",
              "Clear school policy templates for AI and POPIA",
              "12 CPTD points on completion",
              "Lifetime access to UbuntuCode&apos;s teacher community",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle2 className="h-5 w-5 text-sage flex-shrink-0 mt-0.5" />
                <span dangerouslySetInnerHTML={{ __html: item }} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border border-sage/30 bg-gradient-to-br from-sage/15 via-card to-card p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground">Bring this to your staffroom</h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            We deliver on-site at your school, online for distributed teams, or as district-wide cohorts.
          </p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-medium text-primary-foreground hover:scale-[1.02] transition">
            Request a quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}