import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RevealGroup, revealItem } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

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

const CARD_CLASS =
  "flex h-full flex-col rounded-3xl border border-gold-500/40 bg-paper p-8";

function TestimonialBody({ t }: { t: Testimonial }) {
  return (
    <>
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
        <p className="font-semibold tracking-tight text-navy-950">{t.name}</p>
        <p className="mt-0.5 text-sm text-navy-500">{t.role}</p>
      </figcaption>
    </>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-18 bg-paper-200 py-24 lg:py-32">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>In their words</Eyebrow>
          <h2 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.025em] text-navy-950 sm:text-5xl">
            Owners stay with us because the numbers hold up.
          </h2>
        </div>

        {/* Desktop — three-up grid */}
        <RevealGroup
          className="mt-14 hidden gap-5 lg:grid lg:grid-cols-3"
          stagger={0.12}
        >
          {testimonials.map((t) => (
            <motion.figure
              key={t.name}
              variants={revealItem}
              className={cn(
                CARD_CLASS,
                "transition-shadow duration-300 hover:shadow-[0_24px_50px_-32px_rgba(7,17,30,0.35)]"
              )}
            >
              <TestimonialBody t={t} />
            </motion.figure>
          ))}
        </RevealGroup>

        {/* Mobile — single auto-advancing carousel */}
        <TestimonialCarousel />
      </Container>
    </section>
  );
}

function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div className="mt-12 lg:hidden">
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={index}
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -70 }}
            transition={{ duration: 0.5, ease }}
            className={CARD_CLASS}
          >
            <TestimonialBody t={testimonials[index]} />
          </motion.figure>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="mt-6 flex justify-center gap-2">
        {testimonials.map((t, i) => (
          <button
            key={t.name}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show testimonial ${i + 1}`}
            aria-current={i === index}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === index ? "w-6 bg-gold-500" : "w-1.5 bg-navy-200 hover:bg-navy-300"
            )}
          />
        ))}
      </div>
    </div>
  );
}
