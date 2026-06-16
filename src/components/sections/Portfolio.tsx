import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Property {
  name: string;
  location: string;
  type: string;
  detail: string;
  image: string;
  /** Spans two columns on large screens for an editorial layout. */
  feature?: boolean;
}

const properties: Property[] = [
  {
    name: "Brookline Row",
    location: "Lincoln Park, Chicago",
    type: "Residential · 142 units",
    detail: "Stabilized at 98% occupancy within nine months of takeover.",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    feature: true,
  },
  {
    name: "The Halsted",
    location: "West Loop, Chicago",
    type: "Mixed-use · 88 units",
    detail: "Ground-floor retail fully leased.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Maple & Vine",
    location: "Evanston, IL",
    type: "Residential · 64 units",
    detail: "Repositioned with a $2.1M capital program.",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Dearborn Exchange",
    location: "The Loop, Chicago",
    type: "Commercial · 210,000 sq ft",
    detail: "Class-A office with a 94% retention rate.",
    image:
      "https://images.unsplash.com/photo-1554435493-93422e8220c8?auto=format&fit=crop&w=1200&q=80",
    feature: true,
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="scroll-mt-24 bg-paper-200 py-24 lg:py-32">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <Eyebrow>Selected portfolio</Eyebrow>
            <h2 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.025em] text-navy-950 sm:text-5xl">
              Properties we operate, owners we answer to.
            </h2>
          </div>
          <Button asChild variant="outline" size="lg" className="shrink-0">
            <a href="#contact">Discuss your property</a>
          </Button>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property, i) => (
            <motion.article
              key={property.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
                delay: (i % 3) * 0.08,
              }}
              className={cn(
                "group relative overflow-hidden rounded-3xl bg-navy-900",
                property.feature ? "lg:col-span-2" : "lg:col-span-1"
              )}
            >
              <div
                className={cn(
                  "relative overflow-hidden",
                  property.feature ? "aspect-[16/10]" : "aspect-[4/5]"
                )}
              >
                <img
                  src={property.image}
                  alt={`${property.name} — ${property.location}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/25 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-navy-950/40 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-gold-300 backdrop-blur">
                    {property.type}
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-paper">
                    {property.name}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-paper/70">
                    <MapPin className="size-3.5 text-gold-400" />
                    {property.location}
                  </p>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper/0 opacity-0 transition-all duration-500 group-hover:text-paper/75 group-hover:opacity-100">
                    {property.detail}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
