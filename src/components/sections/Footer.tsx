import { Container } from "@/components/layout/Container";
import { Wordmark } from "@/components/brand/Wordmark";
import { NAV_LINKS } from "@/data/site";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Residential Management", href: "#services" },
      { label: "Commercial & Mixed-Use", href: "#services" },
      { label: "Investment Advisory", href: "#services" },
      { label: "Asset Management", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Services", href: "#services" },
      { label: "Residents", href: "#residents" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      // Placeholder — wire up the real portal URL later.
      { label: "Owner Login", href: "#owner-login" },
      { label: "Resident Portal", href: "#residents" },
      { label: "Maintenance Requests", href: "#residents" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-100 bg-paper">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Wordmark />
            <p className="mt-5 text-pretty text-sm leading-relaxed text-navy-500">
              Full-service property management and real estate oversight for
              owners who expect their assets to be treated like their own.
            </p>
            <nav
              className="mt-6 flex gap-4 lg:hidden"
              aria-label="Footer primary"
            >
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-sm text-navy-600 hover:text-navy-950"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-navy-600 transition-colors hover:text-navy-950"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-navy-100 pt-8 text-sm text-navy-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Rosepoint Capital, LLC. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#contact" className="hover:text-navy-900">
              Privacy Policy
            </a>
            <a href="#contact" className="hover:text-navy-900">
              Terms of Service
            </a>
            <span className="text-navy-300">
              Equal Housing Opportunity · Licensed Real Estate Broker
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
