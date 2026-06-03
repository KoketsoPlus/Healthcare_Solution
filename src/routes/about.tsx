import { createFileRoute } from "@tanstack/react-router";
import { Heart, Target, Globe } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — UbuntuCode ZA" },
      { name: "description", content: "Who we are and why we teach coding and AI across South Africa." },
      { property: "og:title", content: "About — UbuntuCode ZA" },
      { property: "og:description", content: "A small SA non-profit with a big mission: digital fluency for every learner and teacher." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-6 pt-20 pb-12">
        <p className="text-sm text-sage font-medium">About us</p>
        <h1 className="mt-2 text-5xl font-semibold tracking-tight text-foreground">Ubuntu means &quot;I am because we are&quot;.</h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          UbuntuCode ZA was founded in 2019 by a small group of South African educators and software engineers
          who believed that digital skills shouldn&apos;t be a privilege of postcode. We work across all nine
          provinces, with a focus on under-resourced public schools.
        </p>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          As AI reshapes classrooms worldwide, we&apos;ve added a second pillar: training the teachers who
          shape our learners. Because no AI tool is going to fix education — but the right teacher with the
          right tools just might.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 grid md:grid-cols-3 gap-6">
        {[
          { Icon: Target, title: "Mission", text: "Digital fluency for every South African learner — and the teachers guiding them." },
          { Icon: Heart, title: "Values", text: "Ubuntu, dignity, curiosity. We meet schools where they are, in their language." },
          { Icon: Globe, title: "Reach", text: "63 partner schools across Western Cape, Gauteng, KZN, Eastern Cape and Limpopo." },
        ].map(({ Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-6">
            <Icon className="h-6 w-6 text-sage" />
            <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{text}</p>
          </div>
        ))}
      </section>
    </>
  );
}