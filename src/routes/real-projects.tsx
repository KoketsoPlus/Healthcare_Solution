import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Calendar, Users, Hospital, Smartphone, Code2, CheckCircle2, Quote } from "lucide-react";
import hospitalImg from "@/assets/hospital-app.jpg";

export const Route = createFileRoute("/real-projects")({
  head: () => ({
    meta: [
      { title: "Real Projects — UbuntuCode ZA" },
      { name: "description", content: "Inside LindaQueue: a mobile app UbuntuCode ZA built to manage queues at South African public hospitals." },
      { property: "og:title", content: "Real Projects — UbuntuCode ZA" },
      { property: "og:description", content: "How our learners and team shipped LindaQueue, a hospital queue app used by 14 clinics." },
      { property: "og:image", content: hospitalImg },
    ],
  }),
  component: RealProjectsPage,
});

function RealProjectsPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-70" style={{ background: "var(--gradient-hero)" }} />
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-12">
          <p className="text-sm font-medium text-sage">Featured project · 2024</p>
          <h1 className="mt-3 text-5xl md:text-6xl font-semibold tracking-tight text-foreground leading-[1.05] max-w-3xl">
            <span className="text-sage">LindaQueue</span> — a mobile app for public hospitals
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl">
            Built in partnership with the Western Cape Department of Health, LindaQueue lets patients
            book a slot, hold their place in line from home, and get an SMS when it&apos;s nearly their turn.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-10">
        <div className="relative rounded-3xl border border-border overflow-hidden">
          <img
            src={hospitalImg}
            alt="LindaQueue mobile app for public hospitals"
            width={1600}
            height={1100}
            className="object-cover w-full aspect-[16/9]"
          />
        </div>
        <div className="mt-8 grid sm:grid-cols-4 gap-4">
          {[
            { Icon: Hospital, k: "14", v: "Public clinics live" },
            { Icon: Users, k: "62,000+", v: "Patients served" },
            { Icon: Smartphone, k: "4.6★", v: "Play Store rating" },
            { Icon: Calendar, k: "11 months", v: "From idea to launch" },
          ].map(({ Icon, k, v }) => (
            <div key={v} className="rounded-2xl border border-border bg-card p-5">
              <Icon className="h-5 w-5 text-sage" />
              <p className="mt-3 text-2xl font-semibold text-foreground">{k}</p>
              <p className="text-xs text-muted-foreground mt-1">{v}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">The problem</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              At public clinics in the Cape Flats, patients regularly arrive at 4am to queue for a
              consultation, only to be turned away by 11am. Mothers with infants, elderly patients,
              and shift workers were the most affected. Paper-based queues and lost files compounded
              the wait. The Department needed a low-data, multilingual solution that worked on the
              entry-level Android phones most patients actually carry.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">What we built</h2>
            <ul className="mt-4 space-y-3">
              {[
                "A patient-facing Android app in English, isiXhosa and Afrikaans, under 6MB.",
                "An offline-first queue board for nurses on Android tablets at reception.",
                "An SMS fallback for patients without smartphones — same queue, same place.",
                "An admin dashboard for clinic managers to see live wait times across departments.",
                "POPIA-compliant patient records, hosted in South Africa.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-5 w-5 text-sage flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">How we worked</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              The build team paired three senior UbuntuCode engineers with eight Grade 11–12 learners
              from our App Lab programme. Learners owned real tickets: the SMS reminder service,
              the language switcher, and the accessibility audit all shipped under their names.
              We ran weekly user-testing sessions at Mitchells Plain Community Health Centre,
              with patients and nurses as co-designers.
            </p>
          </div>

          <div className="rounded-2xl border border-sage/30 bg-sage/5 p-6">
            <Quote className="h-6 w-6 text-sage" />
            <p className="mt-3 text-foreground italic leading-relaxed">
              &ldquo;Before LindaQueue I&apos;d leave the house at 5am with my baby on my back.
              Now I see my number on the phone and walk in when it&apos;s nearly my turn. It gave
              me my mornings back.&rdquo;
            </p>
            <p className="mt-3 text-sm text-muted-foreground">— Nokuthula M., patient, Mitchells Plain</p>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 sticky top-24">
            <h3 className="text-sm font-semibold text-foreground">Project snapshot</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-muted-foreground">Client</dt>
                <dd className="text-foreground">WC Dept. of Health</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Location</dt>
                <dd className="text-foreground inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-sage" /> Western Cape, ZA</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Stack</dt>
                <dd className="text-foreground inline-flex items-center gap-1"><Code2 className="h-3.5 w-3.5 text-sage" /> React Native · Supabase · Twilio</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Team</dt>
                <dd className="text-foreground">3 engineers · 8 learners · 2 nurses</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Launched</dt>
                <dd className="text-foreground">August 2024</dd>
              </div>
            </dl>
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <h2 className="text-2xl font-semibold text-foreground">More of our work</h2>
        <p className="mt-2 text-muted-foreground">Browse every project we&apos;ve shipped — from township coding clubs to national hackathons.</p>
        <Link to="/projects" className="mt-5 inline-flex items-center gap-2 rounded-full bg-sage px-5 py-3 text-sm font-medium text-primary-foreground hover:scale-[1.02] transition">
          See all projects <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-10">
        <div className="rounded-3xl border border-sage/30 bg-gradient-to-br from-sage/15 via-card to-card p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground">Have a project for us?</h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            We partner with government, NGOs, and community organisations to build tech that matters.
          </p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-medium text-primary-foreground hover:scale-[1.02] transition">
            Start a conversation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}