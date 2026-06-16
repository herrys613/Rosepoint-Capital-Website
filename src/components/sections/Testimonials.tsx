import { motion } from "framer-motion";

import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RevealGroup, revealItem } from "@/components/motion/Reveal";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "We moved three buildings to Rosepoint after years of mediocre management. Within a year our occupancy was up, our reporting was finally legible, and I stopped getting calls at midnight.",
    name: "Daniel Whitaker",
    role: "Owner · 312-unit residential portfolio",
  },
  {
    quote:
      "What stands out is the judgment. They don't just execute — they tell us when something isn't worth doing. That candor has saved us real money.",
    name: "Priya Raman",
    role: "Managing Partner, Raman Holdings",
  },
  {
    quote:
      "Our property had been neglected for a decade. Rosepoint built a capital plan, ran it on schedule, and the asset appraises for materially more than it did three years ago.",
    name: "Marcus Bell",
    role: "Private owner · Evanston",
  },
];

export function Testimonials() {
  return (
    <section className="bg-paper-200 py-24 lg:py-32">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>In their words</Eyebrow>
          <h2 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.025em] text-navy-950 sm:text-5xl">
            Owners stay with us because the numbers hold up.
          </h2>
        </div>

        <RevealGroup
          className="mt-14 grid gap-5 lg:grid-cols-3"
          stagger={0.12}
        >
          {testimonials.map((t) => (
            <motion.figure
              key={t.name}
              variants={revealItem}
              className="flex h-full flex-col rounded-3xl border border-navy-100 bg-paper p-8 transition-shadow duration-300 hover:shadow-[0_24px_50px_-32px_rgba(7,17,30,0.35)]"
            >
              <span
                aria-hidden="true"
                className="font-serif text-5xl leading-none text-gold-500"
              >
                &ldquo;
              </span>
              <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-navy-700">
                {t.quote}
              </blockquote>
              <figcaption className="mt-7 border-t border-navy-100 pt-5">
                <p className="font-semibold tracking-tight text-navy-950">
                  {t.name}
                </p>
                <p className="mt-0.5 text-sm text-navy-500">{t.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
