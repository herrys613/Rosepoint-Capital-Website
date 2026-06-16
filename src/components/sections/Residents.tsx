import { motion } from "framer-motion";
import {
  CreditCard,
  Wrench,
  FileText,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { RevealGroup, revealItem } from "@/components/motion/Reveal";

interface Action {
  icon: LucideIcon;
  title: string;
  caption: string;
}

const actions: Action[] = [
  { icon: CreditCard, title: "Pay rent", caption: "Online, with autopay" },
  { icon: Wrench, title: "Request a repair", caption: "Track it to done" },
  { icon: FileText, title: "View your lease", caption: "Documents & receipts" },
  {
    icon: MessageSquare,
    title: "Message your manager",
    caption: "Get a real answer",
  },
];

export function Residents() {
  return (
    <section
      id="residents"
      className="relative scroll-mt-18 overflow-hidden bg-navy-950 py-24 text-paper lg:py-28"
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
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1fr] lg:gap-20">
          {/* Left — intro */}
          <div>
            <Eyebrow tone="light">For residents</Eyebrow>
            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-md text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl"
            >
              Everything you need, in one place.
            </motion.h2>
            <p className="mt-6 max-w-sm text-pretty text-lg leading-relaxed text-paper/65">
              The Rosepoint resident portal puts rent, repairs, and paperwork at
              your fingertips — on any device, any time.
            </p>
            <div className="mt-8">
              <Button asChild variant="gold" size="lg">
                <a href="#contact">Sign in to the portal</a>
              </Button>
            </div>
          </div>

          {/* Right — minimal underline rows */}
          <RevealGroup
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
            stagger={0.08}
          >
            {actions.map((a) => (
              <motion.a
                key={a.title}
                href="#contact"
                variants={revealItem}
                className="group flex items-center gap-5 border-b border-white/[0.08] px-6 py-5 transition-colors last:border-b-0 hover:bg-white/[0.04]"
              >
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/12 text-gold-400 transition-colors duration-300 group-hover:border-gold-500/50">
                  <a.icon className="size-5" strokeWidth={1.6} />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold tracking-tight text-paper">
                    {a.title}
                  </p>
                  <p className="text-sm text-paper/50">{a.caption}</p>
                </div>
                <ArrowRight className="ml-auto size-5 shrink-0 text-paper/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold-400" />
              </motion.a>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
