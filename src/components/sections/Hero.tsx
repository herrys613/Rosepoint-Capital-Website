import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/eyebrow";

const ease = [0.22, 1, 0.36, 1] as const;

const HERO_IMG =
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1100&q=80";

const trust = [
  { value: "$1.4B", label: "Assets under management" },
  { value: "3,200+", label: "Units managed" },
  { value: "97%", label: "Average occupancy" },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-paper pt-30 pb-20 sm:pt-34 lg:pt-40 lg:pb-28"
    >
      {/* Ambient background wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 85% 0%, rgba(201,168,106,0.10), transparent 60%), radial-gradient(50% 45% at 0% 30%, rgba(11,27,45,0.05), transparent 60%)",
        }}
      />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left — message */}
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <Eyebrow>Property Management &amp; Real Estate</Eyebrow>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.08 }}
              className="mt-6 text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.03em] text-navy-950 sm:text-6xl lg:text-[4.4rem]"
            >
              Property managed the way an owner would manage it.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.16 }}
              className="mt-7 max-w-md text-pretty text-lg leading-relaxed text-navy-600"
            >
              Rosepoint Capital oversees residential and commercial portfolios
              with the discipline of a principal investor — protecting value,
              reducing vacancy, and keeping ownership informed at every step.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.24 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button asChild variant="primary" size="lg">
                <a href="#contact">
                  Request a consultation
                  <ArrowUpRight className="size-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#services">Explore our services</a>
              </Button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-7 inline-flex items-center gap-2 text-sm text-navy-500"
            >
              <ShieldCheck className="size-4 text-gold-600" />
              Licensed, bonded, and trusted by owners since 2003.
            </motion.p>
          </div>

          {/* Right — image + floating stat */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.15 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-navy-900 shadow-[0_40px_80px_-40px_rgba(7,17,30,0.55)]">
              <img
                src={HERO_IMG}
                alt="A contemporary multi-residence building managed by Rosepoint Capital"
                loading="eager"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent"
              />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-navy-950/45 px-5 py-4 backdrop-blur-md">
                <p className="text-sm font-medium text-paper">
                  Brookline Row — Lincoln Park
                </p>
                <p className="mt-0.5 text-xs text-paper/65">
                  142 residences · Under Rosepoint management since 2016
                </p>
              </div>
            </div>

            {/* Floating credibility chip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.55 }}
              className="absolute -left-4 top-10 hidden rounded-2xl border border-navy-100 bg-paper/95 px-5 py-4 shadow-[0_24px_50px_-28px_rgba(7,17,30,0.5)] backdrop-blur sm:block"
            >
              <p className="text-3xl font-semibold tracking-tight text-navy-950">
                97%
              </p>
              <p className="mt-1 text-xs leading-snug text-navy-500">
                Average occupancy
                <br />
                across the portfolio
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Trust row */}
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.5 }}
          className="mt-16 grid grid-cols-3 gap-6 border-t border-navy-100 pt-8 sm:max-w-xl lg:mt-20"
        >
          {trust.map((item) => (
            <div key={item.label}>
              <dt className="text-2xl font-semibold tracking-tight text-navy-950 sm:text-3xl">
                {item.value}
              </dt>
              <dd className="mt-1 text-xs leading-snug text-navy-500 sm:text-sm">
                {item.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
