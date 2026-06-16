import { motion } from "framer-motion";
import {
  Building2,
  Landmark,
  LineChart,
  Wrench,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RevealGroup, revealItem } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
}

const services: Service[] = [
  {
    icon: Building2,
    title: "Residential Management",
    description:
      "Full-service management for apartment communities, condominiums, and single-family portfolios — leasing, tenant relations, and day-to-day operations.",
    points: ["Leasing & renewals", "Maintenance coordination", "Resident services"],
  },
  {
    icon: Landmark,
    title: "Commercial & Mixed-Use",
    description:
      "Hands-on operation of office, retail, and mixed-use assets, with lease administration and capital planning built around long-term performance.",
    points: ["Lease administration", "CAM reconciliation", "Capital planning"],
  },
  {
    icon: LineChart,
    title: "Investment Advisory",
    description:
      "Acquisition, disposition, and underwriting support grounded in local market data — so every decision is measured against the return it produces.",
    points: ["Acquisition diligence", "Underwriting", "Disposition strategy"],
  },
  {
    icon: Wrench,
    title: "Asset & Financial Management",
    description:
      "Institutional-grade accounting and reporting that gives owners a clear, current view of performance across the entire portfolio.",
    points: ["Monthly reporting", "Budgeting & forecasting", "Owner statements"],
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-paper py-24 lg:py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-end">
          <div>
            <Eyebrow>What we do</Eyebrow>
            <h2 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.025em] text-navy-950 sm:text-5xl">
              A complete operating partner for property owners.
            </h2>
          </div>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-navy-600 lg:pb-2">
            Most owners don't need another vendor — they need a partner who
            treats the asset as their own. We bring management, advisory, and
            reporting under one accountable roof.
          </p>
        </div>

        <RevealGroup
          className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-navy-100 bg-navy-100 sm:grid-cols-2"
          stagger={0.1}
        >
          {services.map((service) => (
            <motion.article
              key={service.title}
              variants={revealItem}
              className="group relative flex flex-col bg-paper p-8 transition-colors duration-300 hover:bg-paper-200 lg:p-10"
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "inline-flex size-12 items-center justify-center rounded-xl",
                    "bg-navy-900 text-gold-400 transition-transform duration-300 group-hover:-translate-y-0.5"
                  )}
                >
                  <service.icon className="size-5.5" strokeWidth={1.6} />
                </span>
                <ArrowUpRight className="size-5 text-navy-300 transition-all duration-300 group-hover:text-gold-600" />
              </div>

              <h3 className="mt-7 text-xl font-semibold tracking-tight text-navy-950">
                {service.title}
              </h3>
              <p className="mt-3 text-pretty leading-relaxed text-navy-600">
                {service.description}
              </p>

              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="inline-flex items-center gap-2 text-sm text-navy-500"
                  >
                    <span className="size-1 rounded-full bg-gold-500" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
