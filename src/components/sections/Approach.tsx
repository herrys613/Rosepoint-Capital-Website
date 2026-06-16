import { motion } from "framer-motion";
import { Compass, Eye, Scale } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RevealGroup, revealItem } from "@/components/motion/Reveal";

const APPROACH_IMG =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80";

interface Principle {
  icon: LucideIcon;
  title: string;
  description: string;
}

const principles: Principle[] = [
  {
    icon: Scale,
    title: "An owner's economics",
    description:
      "Every recommendation is weighed against the return it delivers. We spend the asset's money the way we'd spend our own.",
  },
  {
    icon: Eye,
    title: "Full transparency",
    description:
      "Owners see the same numbers we do — real-time statements, clear reporting, and no surprises at month-end.",
  },
  {
    icon: Compass,
    title: "Long-term stewardship",
    description:
      "We manage for the value of the asset in ten years, not the convenience of this quarter. Maintenance is an investment, not a cost.",
  },
];

export function Approach() {
  return (
    <section
      id="approach"
      className="relative scroll-mt-24 overflow-hidden bg-navy-950 py-24 text-paper lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 60% at 80% 10%, rgba(201,168,106,0.10), transparent 55%)",
        }}
      />

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
          <div>
            <Eyebrow tone="light">Our approach</Eyebrow>
            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl"
            >
              The difference is that we think like principals, not vendors.
            </motion.h2>
            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-paper/65">
              Rosepoint was founded by operators who own real estate themselves.
              That perspective shapes how we manage every property we touch — with
              judgment, restraint, and a clear eye on what protects value over time.
            </p>

            <RevealGroup className="mt-12 space-y-px" stagger={0.12}>
              {principles.map((p) => (
                <motion.div
                  key={p.title}
                  variants={revealItem}
                  className="group flex gap-5 border-t border-white/10 py-7 first:border-t-0"
                >
                  <span className="mt-0.5 inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-gold-400 transition-colors duration-300 group-hover:border-gold-500/40">
                    <p.icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-paper">
                      {p.title}
                    </h3>
                    <p className="mt-2 max-w-md text-pretty leading-relaxed text-paper/60">
                      {p.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </RevealGroup>
          </div>

          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:sticky lg:top-28"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] border border-white/10">
              <img
                src={APPROACH_IMG}
                alt="A refined residential interior maintained under Rosepoint Capital management"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/5 to-transparent" />
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-pretty text-[15px] leading-relaxed text-paper/80">
                "They run our buildings the way we would on our best day — and
                they do it every day."
              </p>
              <p className="mt-4 text-sm font-medium text-gold-400">
                Private ownership group · 9 properties
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
