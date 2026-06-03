import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Calendar } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — UbuntuCode ZA" },
      { name: "description", content: "Past projects, school partnerships and learner-built apps from UbuntuCode ZA." },
      { property: "og:title", content: "Projects — UbuntuCode ZA" },
      { property: "og:description", content: "Real work, real schools, real impact across South Africa." },
    ],
  }),
  component: ProjectsPage,
});

const projects = [
  { title: "Khayelitsha Code Club", year: "2024", place: "Cape Town", impact: "320 learners · 4 schools", desc: "A network of four after-school clubs running a 12-week Scratch + Python curriculum, with weekend showcases for parents." },
  { title: "Soweto AI for Teachers", year: "2024", place: "Johannesburg", impact: "180 educators trained", desc: "Three-day intensive co-hosted with GDE, training teachers from 22 schools on responsible AI use in CAPS subjects." },
  { title: "uMlazi Robotics Lab", year: "2023", place: "Durban", impact: "Permanent lab built", desc: "Built a 24-station micro:bit lab at Menzi High and trained 6 teachers to run weekly sessions independently." },
  { title: "MzansiData Hackathon", year: "2023", place: "National · online", impact: "412 learners · 88 teams", desc: "Grade 10–12 learners built data-driven apps using Stats SA open data. Three winning teams featured on SABC News." },
  { title: "Eastern Cape Offline Coding", year: "2022", place: "Mthatha & rural EC", impact: "9 schools, no-internet kit", desc: "Designed an offline-first coding curriculum using Raspberry Pi for schools with no reliable connectivity." },
  { title: "Mama Codes", year: "2022", place: "Pretoria", impact: "60 mothers, 60 kids", desc: "Saturday programme pairing mothers with their children to learn Scratch together — bridging the digital divide at home." },
];

function ProjectsPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-10">
        <p className="text-sm text-sage font-medium">Our track record</p>
        <h1 className="mt-2 text-5xl font-semibold tracking-tight text-foreground">Projects we&apos;ve delivered</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
          Selected work from the last five years — from township coding clubs to national hackathons and provincial teacher training.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <article key={p.title} className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition hover:border-sage/40">
            <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-sage/10 blur-2xl opacity-0 group-hover:opacity-100 transition" />
            <div className="relative">
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {p.year}</span>
                <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {p.place}</span>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-foreground">{p.title}</h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              <p className="mt-5 text-xs font-medium text-sage">{p.impact}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}