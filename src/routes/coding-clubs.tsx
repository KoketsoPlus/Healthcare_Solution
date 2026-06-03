import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Rocket, Palette, Bot, Gamepad2, Cpu, Heart, Star } from "lucide-react";
import kidsImg from "@/assets/kids-clubs.jpg";

export const Route = createFileRoute("/coding-clubs")({
  head: () => ({
    meta: [
      { title: "Coding Clubs for Kids — UbuntuCode ZA" },
      { name: "description", content: "Fun, colourful coding clubs for South African kids — Scratch, Python, robotics and more." },
      { property: "og:title", content: "Coding Clubs — UbuntuCode ZA" },
      { property: "og:description", content: "After-school coding adventures for grades 4–12 across South Africa." },
    ],
  }),
  component: CodingClubsPage,
});

const adventures = [
  { Icon: Palette, title: "Scratch Storytellers", age: "Ages 9–11", color: "from-pink-500/30 to-yellow-400/30", emoji: "🎨", desc: "Make cartoons, games and silly stories that move and talk!" },
  { Icon: Gamepad2, title: "Game Makers", age: "Ages 10–13", color: "from-purple-500/30 to-blue-400/30", emoji: "🎮", desc: "Design your own video games — heroes, levels and high scores." },
  { Icon: Rocket, title: "Web Builders", age: "Ages 12–15", color: "from-sky-400/30 to-emerald-400/30", emoji: "🚀", desc: "Build your very first website to show off to your family." },
  { Icon: Bot, title: "Robot Friends", age: "Ages 10–14", color: "from-orange-400/30 to-red-400/30", emoji: "🤖", desc: "Code tiny robots with micro:bit — make lights blink and wheels spin." },
  { Icon: Cpu, title: "Python Heroes", age: "Ages 13–17", color: "from-emerald-400/30 to-teal-400/30", emoji: "🐍", desc: "Real code, real superpowers. Solve puzzles using Python." },
  { Icon: Sparkles, title: "AI Explorers", age: "Ages 12–17", color: "from-fuchsia-500/30 to-indigo-400/30", emoji: "✨", desc: "Train your own little AI to recognise pictures and answer questions." },
];

function CodingClubsPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,oklch(0.82_0.15_80/0.25),transparent_55%),radial-gradient(circle_at_10%_80%,oklch(0.7_0.2_330/0.25),transparent_55%)]" />
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-12 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-sage/10 px-3 py-1 text-xs font-medium text-sage">
              <Heart className="h-3.5 w-3.5" /> For kids · Free to join
            </span>
            <h1 className="mt-5 text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.05]">
              Hey kids! <span className="text-sage">Let&apos;s build</span> something{" "}
              <span className="bg-gradient-to-r from-pink-400 via-yellow-300 to-sage bg-clip-text text-transparent">awesome</span> 🎉
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl">
              Join an UbuntuCode club at your school. Play with code, make games, build robots,
              and turn your wildest ideas into real things on the screen.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-sage px-5 py-3 text-sm font-semibold text-primary-foreground hover:scale-[1.03] transition">
                Join a club <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/courses" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground hover:bg-secondary/60 transition">
                See all courses
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-pink-400/30 via-yellow-300/30 to-sage/30 blur-2xl" />
            <img
              src={kidsImg}
              alt="Happy kids coding together"
              width={1600}
              height={1100}
              className="relative rounded-[2rem] border-4 border-sage/30 object-cover aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center">
          Pick your <span className="text-sage">adventure</span> 🌟
        </h2>
        <p className="mt-3 text-center text-muted-foreground max-w-xl mx-auto">
          Every club is hands-on, friendly, and full of cool projects you get to keep.
        </p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {adventures.map(({ Icon, title, age, color, emoji, desc }) => (
            <article
              key={title}
              className={`group relative overflow-hidden rounded-3xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-sage/50`}
            >
              <div className={`absolute inset-0 -z-10 opacity-60 bg-gradient-to-br ${color}`} />
              <div className="flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-background/70 text-sage ring-1 ring-sage/30 text-2xl">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-3xl" aria-hidden>{emoji}</span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-foreground">{title}</h3>
              <p className="mt-1 text-xs font-semibold text-sage">{age}</p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-yellow-300/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-pink-400/20 blur-3xl" />
          <h2 className="relative text-2xl md:text-3xl font-bold text-foreground">How it works 🧭</h2>
          <div className="relative mt-8 grid md:grid-cols-4 gap-6">
            {[
              { n: "1", t: "Sign up", d: "Ask a teacher or grown-up to register you — it&apos;s free." },
              { n: "2", t: "Meet your group", d: "Clubs meet once a week, after school, for an hour." },
              { n: "3", t: "Build cool stuff", d: "Every week you finish a mini project you can show off." },
              { n: "4", t: "Show & shine", d: "End of term: a big showcase for friends and family." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl bg-background/60 p-5 border border-border">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-sage text-primary-foreground font-bold">{s.n}</div>
                <h3 className="mt-3 font-semibold text-foreground">{s.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: s.d }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl bg-gradient-to-br from-sage/20 via-card to-card border border-sage/30 p-10 text-center relative overflow-hidden">
          <Star className="absolute top-6 left-8 h-6 w-6 text-yellow-300 opacity-70" />
          <Star className="absolute bottom-8 right-10 h-5 w-5 text-pink-300 opacity-70" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Ready to start? 🚀</h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Bring UbuntuCode to your school — or find a club already running near you.
          </p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-primary-foreground hover:scale-[1.03] transition">
            Join the fun <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}