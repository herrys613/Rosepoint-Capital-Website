import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";

const ease = [0.22, 1, 0.36, 1] as const;

const HERO_IMG =
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1100&q=80";

interface Stat {
  prefix?: string;
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

const stats: Stat[] = [
  { prefix: "$", value: 18.4, decimals: 1, suffix: "m", label: "Assets under management" },
  { value: 1200, suffix: "+", label: "Units managed" },
  { value: 97, suffix: "%", label: "Average occupancy" },
];

export function Hero() {
  return (
    <section id="top" className="relative bg-paper">
      {/* Ambient background wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 50% at 80% 0%, rgba(201,168,106,0.10), transparent 60%), radial-gradient(45% 45% at 0% 35%, rgba(11,27,45,0.05), transparent 60%)",
        }}
      />

      <Container className="relative">
        <div className="grid gap-12 pb-12 pt-28 sm:pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:pb-16 lg:pt-36">
          {/* Left — message */}
          <div className="flex flex-col">
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.08 }}
              className="max-w-2xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.03em] text-navy-950 sm:text-6xl lg:text-[4.2rem]"
            >
              Property managed the way an owner would manage it.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.16 }}
              className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-navy-600"
            >
              Rosepoint Capital oversees residential and commercial portfolios with
              the discipline of a principal investor — protecting value, reducing
              vacancy, and keeping ownership informed at every step.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button asChild variant="primary" size="lg">
                <a href="#contact">
                  Request a consultation
                  <ArrowUpRight className="size-4" />
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Right — large image with badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-navy-900 shadow-[0_40px_80px_-50px_rgba(7,17,30,0.6)] sm:aspect-[16/12] lg:aspect-[5/4]">
              <img
                src={HERO_IMG}
                alt="A contemporary multi-residence building managed by Rosepoint Capital"
                loading="eager"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Stats — full-width row below the text and image */}
        <motion.dl
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          className="grid grid-cols-3 gap-6 border-t border-navy-100 pb-12 pt-10 sm:gap-10 lg:pb-16"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <dt className="text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl">
                <CountUp
                  value={stat.value}
                  decimals={stat.decimals}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </dt>
              <dd className="mt-1.5 text-sm leading-snug text-navy-500">
                {stat.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}

function formatNumber(n: number, decimals: number) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Animates a number from 0 up to its value the first time it scrolls into view. */
function CountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(() =>
    formatNumber(reduce ? value : 0, decimals)
  );

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(formatNumber(latest, decimals)),
    });
    return () => controls.stop();
  }, [inView, reduce, value, decimals]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
