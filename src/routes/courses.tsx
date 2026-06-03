import { createFileRoute } from "@tanstack/react-router";
import { Clock, Users, BookOpen } from "lucide-react";
import teachersImg from "@/assets/teachers-ai.jpg";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — UbuntuCode ZA" },
      { name: "description", content: "Coding classes for South African learners and AI training for teachers." },
      { property: "og:title", content: "Courses — UbuntuCode ZA" },
      { property: "og:description", content: "From Scratch to Python, plus CPTD-accredited AI training for educators." },
    ],
  }),
  component: CoursesPage,
});

const kidsCourses = [
  { title: "Scratch Storytellers", grades: "Grades 4–6", weeks: "8 weeks", desc: "Animated stories and games using Scratch — first taste of logic and loops." },
  { title: "Web Builders", grades: "Grades 7–9", weeks: "10 weeks", desc: "HTML, CSS and a sprinkle of JavaScript. Learners ship a personal site by the end." },
  { title: "Python Problem Solvers", grades: "Grades 8–10", weeks: "12 weeks", desc: "Python fundamentals through real-world South African data sets." },
  { title: "App Lab", grades: "Grades 10–12", weeks: "14 weeks", desc: "Mobile-first apps with React Native. Capstone presented to community partners." },
  { title: "Robotics & micro:bit", grades: "Grades 5–8", weeks: "8 weeks", desc: "Physical computing with BBC micro:bit. No internet required — works offline." },
  { title: "Cyber Smart", grades: "Grades 6–12", weeks: "4 weeks", desc: "Online safety, passwords, scams, deepfakes. POPIA-aligned." },
];

const teacherCourses = [
  { title: "AI in the Classroom 101", hours: "12 hours", level: "Foundations", desc: "Prompting, lesson planning with AI, and what tools are safe for learner data." },
  { title: "Marking & Feedback with AI", hours: "8 hours", level: "Intermediate", desc: "Use AI as a co-marker without losing your professional voice." },
  { title: "AI for CAPS Subjects", hours: "16 hours", level: "Subject-specific", desc: "Tracks for Maths, Natural Sciences, EMS, and Languages." },
  { title: "Ethics, Bias & POPIA", hours: "6 hours", level: "All teachers", desc: "Practical policy: what to allow, what to block, what to teach." },
];

function CoursesPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-10">
        <p className="text-sm text-sage font-medium">Our programmes</p>
        <h1 className="mt-2 text-5xl font-semibold tracking-tight text-foreground">Courses we offer</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
          Two parallel tracks: hands-on coding for learners, and practical AI literacy for the teachers shaping them.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="h-5 w-5 text-sage" />
          <h2 className="text-2xl font-semibold text-foreground">For learners</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {kidsCourses.map((c) => (
            <article key={c.title} className="rounded-2xl border border-border bg-card p-6 transition hover:border-sage/40 hover:-translate-y-0.5">
              <h3 className="text-lg font-semibold text-foreground">{c.title}</h3>
              <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {c.grades}</span>
                <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {c.weeks}</span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="h-5 w-5 text-sage" />
              <h2 className="text-2xl font-semibold text-foreground">For teachers</h2>
            </div>
            <p className="text-muted-foreground max-w-xl">
              CPTD-accredited workshops, delivered on-site or online. We meet teachers where they are —
              no jargon, no shame, just practical tools that respect classroom realities.
            </p>
          </div>
          <img
            src={teachersImg}
            alt="South African teachers learning AI tools"
            width={1400}
            height={1000}
            loading="lazy"
            className="rounded-2xl border border-border object-cover aspect-[4/3]"
          />
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {teacherCourses.map((c) => (
            <article key={c.title} className="rounded-2xl border border-border bg-card p-6 transition hover:border-sage/40">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">{c.title}</h3>
                <span className="text-xs rounded-full bg-sage/10 text-sage px-2.5 py-1 border border-sage/20">{c.level}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {c.hours} · CPTD points
              </p>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}