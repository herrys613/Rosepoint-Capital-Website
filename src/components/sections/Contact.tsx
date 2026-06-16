import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Check,
  ChevronDown,
} from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/data/site";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const UNIT_OPTIONS = [
  "1–10 units",
  "11–50 units",
  "51–200 units",
  "200+ units",
  "Commercial / mixed-use",
];

const details = [
  { icon: Phone, label: "Call", value: CONTACT.phone, href: "tel:+13125550148" },
  {
    icon: Mail,
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
  { icon: MapPin, label: "Office", value: CONTACT.address, href: undefined },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-18 overflow-hidden bg-navy-950 py-24 text-paper lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(45% 55% at 15% 100%, rgba(201,168,106,0.12), transparent 55%)",
        }}
      />

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          {/* Left — invitation + details */}
          <div>
            <Eyebrow tone="light">Start the conversation</Eyebrow>
            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.8, ease }}
              className="mt-6 max-w-lg text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.025em] sm:text-5xl"
            >
              Let's talk about what your property could be doing.
            </motion.h2>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-paper/65">
              Tell us a little about your portfolio. We'll follow up within one
              business day to schedule a consultation — no pressure, no obligation.
            </p>

            <dl className="mt-12 space-y-6">
              {details.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-gold-400">
                    <item.icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-[0.18em] text-paper/45">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-[15px] text-paper/85">
                      {item.href ? (
                        <a
                          href={item.href}
                          className="transition-colors hover:text-gold-400"
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm sm:p-9"
          >
            {submitted ? (
              <div className="flex h-full min-h-80 flex-col items-center justify-center text-center">
                <span className="inline-flex size-14 items-center justify-center rounded-full bg-gold-500 text-navy-950">
                  <Check className="size-7" />
                </span>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                  Thank you — we'll be in touch.
                </h3>
                <p className="mt-3 max-w-sm text-pretty text-paper/65">
                  A member of our team will reach out within one business day to
                  arrange your consultation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="name" label="Full name" placeholder="Your name" required />
                  <Field
                    id="company"
                    label="Company"
                    placeholder="Your company"
                  />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    id="email"
                    label="Email"
                    type="email"
                    placeholder="your.email@example.com"
                    required
                  />
                  <Field
                    id="phone"
                    label="Phone"
                    type="tel"
                    placeholder="Your phone number"
                  />
                </div>

                <SelectField
                  id="units"
                  name="units"
                  label="Portfolio size"
                  placeholder="Select a range"
                  options={UNIT_OPTIONS}
                />

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-paper/80"
                  >
                    How can we help?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about your property and what you're looking for."
                    className="w-full resize-none rounded-xl border border-white/12 bg-navy-900/60 px-4 py-3 text-paper placeholder:text-paper/35 outline-none transition-colors focus:border-gold-500/60"
                  />
                </div>

                <Button type="submit" variant="gold" size="lg" className="w-full">
                  Request a consultation
                  <ArrowRight className="size-4" />
                </Button>
                <p className="text-center text-xs text-paper/40">
                  We respect your privacy. Your details are never shared.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
}

function Field({ id, label, ...props }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-paper/80"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        className="h-12 w-full rounded-xl border border-white/12 bg-navy-900/60 px-4 text-paper placeholder:text-paper/35 outline-none transition-colors focus:border-gold-500/60"
        {...props}
      />
    </div>
  );
}

interface SelectFieldProps {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  options: string[];
}

/** Custom, fully-styleable dropdown (replaces the native <select>). */
function SelectField({ id, name, label, placeholder, options }: SelectFieldProps) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  // Close when clicking outside.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const choose = (opt: string) => {
    setValue(opt);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "Escape":
        setOpen(false);
        break;
      case "ArrowDown":
        e.preventDefault();
        if (!open) setOpen(true);
        else setActive((a) => Math.min(a + 1, options.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(options[active]);
        else setOpen(true);
        break;
    }
  };

  return (
    <div ref={ref} className="relative">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-paper/80"
      >
        {label}
      </label>
      <input type="hidden" name={name} value={value} />

      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKeyDown}
        className={cn(
          "flex h-12 w-full items-center justify-between rounded-xl border bg-navy-900/60 px-4 text-left outline-none transition-colors",
          open ? "border-gold-500/60" : "border-white/12 hover:border-white/25",
          value ? "text-paper" : "text-paper/35"
        )}
      >
        <span>{value || placeholder}</span>
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-paper/50 transition-transform duration-300",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease }}
            className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-white/12 bg-navy-900 p-1.5 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)]"
          >
            {options.map((opt, i) => {
              const selected = opt === value;
              return (
                <li key={opt}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => choose(opt)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                      i === active ? "bg-white/[0.06] text-paper" : "text-paper/75"
                    )}
                  >
                    {opt}
                    {selected && <Check className="size-4 text-gold-400" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
