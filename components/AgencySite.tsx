"use client";

import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Browser,
  ChartLineUp,
  Check,
  EnvelopeSimple,
  FlowArrow,
  InstagramLogo,
  Lightning,
  LinkedinLogo,
  List,
  MagnifyingGlass,
  MapPin,
  Megaphone,
  Palette,
  Phone,
  Quotes,
  Robot,
  TiktokLogo,
  X
} from "@phosphor-icons/react";
import type { ComponentType, FormEvent, MouseEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

type IconWeight = "thin" | "light" | "regular" | "bold" | "fill" | "duotone";
type IconComponent = ComponentType<{
  size?: number;
  weight?: IconWeight;
  className?: string;
}>;

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Proof", href: "#testimonials" },
  { label: "Contact", href: "#contact" }
];

const stats = [
  { value: 120, suffix: "+", label: "Campaigns Launched" },
  { value: 2.4, prefix: "$", suffix: "M+", label: "Revenue Influenced", decimals: 1 },
  { value: 38, suffix: "%", label: "Average Conversion Lift" },
  { value: 15, suffix: "+", label: "Industries Served" }
];

const services: Array<{
  icon: IconComponent;
  title: string;
  description: string;
  reveal: string;
  className: string;
}> = [
  {
    icon: Megaphone,
    title: "Paid Ads Management",
    description: "Sharper acquisition systems across Meta, Google, TikTok, and retargeting funnels.",
    reveal: "Budget mapped to intent, creative fatigue, and margin pressure.",
    className: "md:col-span-3 lg:col-span-4"
  },
  {
    icon: ChartLineUp,
    title: "Social Media Marketing",
    description: "Content engines built for demand capture, audience trust, and repeatable reach.",
    reveal: "Weekly creative cycles with hooks, angles, testing, and reporting.",
    className: "md:col-span-3 lg:col-span-2"
  },
  {
    icon: Palette,
    title: "Brand Strategy",
    description: "Positioning, visual direction, messaging, and offers that make buying feel obvious.",
    reveal: "We define what should be remembered before anything is promoted.",
    className: "md:col-span-2"
  },
  {
    icon: Browser,
    title: "Landing Page Design",
    description: "High-converting pages with premium art direction, clear UX, and fast load behavior.",
    reveal: "Every fold has a job: trust, desire, proof, or action.",
    className: "md:col-span-4 lg:col-span-2"
  },
  {
    icon: MagnifyingGlass,
    title: "SEO Growth Systems",
    description: "Search architecture, content clusters, and technical improvements that compound.",
    reveal: "Traffic quality comes first, rankings follow the plan.",
    className: "md:col-span-3 lg:col-span-2"
  },
  {
    icon: Robot,
    title: "Marketing Automation",
    description: "Lead routing, email journeys, CRM cleanup, and nurture systems that stop revenue leaks.",
    reveal: "Automations are built around sales reality, not software novelty.",
    className: "md:col-span-3 lg:col-span-4"
  }
];

const caseStudies = [
  {
    title: "Luxury Real Estate Campaign",
    category: "Paid Social, Funnel Strategy",
    result: "4.8x qualified inquiry growth in 72 days",
    metric: "31.6%",
    detail: "lower cost per booked viewing",
    image: "/images/case-luxury-real-estate.svg",
    alt: "Luxury real estate campaign board with architectural forms and conversion data"
  },
  {
    title: "E-commerce Growth Funnel",
    category: "Creative Testing, CRO",
    result: "$418K influenced from three offer paths",
    metric: "2.9x",
    detail: "return on creative spend",
    image: "/images/case-ecommerce-funnel.svg",
    alt: "E-commerce funnel image with product tiles and revenue dashboard"
  },
  {
    title: "Wedding Brand Social Launch",
    category: "Brand, Social, Landing Page",
    result: "9.4K waitlist clicks before launch week",
    metric: "44.2%",
    detail: "increase in consult requests",
    image: "/images/case-wedding-social.svg",
    alt: "Wedding brand social launch board with content cards and campaign analytics"
  }
];

const processSteps = [
  {
    title: "Discover",
    copy: "We pressure-test your offer, margins, buying journey, audience temperature, and creative history."
  },
  {
    title: "Strategy",
    copy: "We build the campaign thesis: channels, messaging, creative angles, landing pages, and success metrics."
  },
  {
    title: "Launch",
    copy: "We ship fast with clean tracking, controlled experiments, and creative assets built to learn quickly."
  },
  {
    title: "Scale",
    copy: "We move spend toward the strongest signals, refine the funnel, and turn wins into operating rhythm."
  }
];

const benefits = [
  "Conversion-first strategy",
  "Premium creative direction",
  "Fast execution",
  "Clear reporting",
  "Built for ROI, not vanity metrics"
];

const testimonials = [
  {
    quote:
      "Corevix rebuilt our launch around proof, not noise. The campaign felt sharper within two weeks, and the lead quality changed immediately.",
    name: "Mira Velez",
    role: "Founder, LumaHaus Bridal"
  },
  {
    quote:
      "They brought the discipline our ads account was missing. Better creative, cleaner reporting, and decisions that made sense to the sales team.",
    name: "Damon Reiss",
    role: "Owner, Northline Homes"
  },
  {
    quote:
      "The site and social strategy finally matched the price point of our service. We stopped explaining our value and started booking better calls.",
    name: "Priya Malhotra",
    role: "Director, Vale & Co. Studio"
  }
];

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" }
];

const smoothEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

const pageVariants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: smoothEase }
  }
};

function scrollToHash(hash: string) {
  const target = document.querySelector(hash);
  target?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function AgencySite() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Navigation />
      <main>
        <Hero />
        <StatsSection />
        <ImageStudioSection />
        <ServicesSection />
        <CaseStudiesSection />
        <ProcessSection />
        <WhyUsSection />
        <TestimonialsSection />
        <CtaSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

function Navigation() {
  const [open, setOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setOpen(false);
    scrollToHash(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-30 px-4 pt-4 sm:px-6">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex max-w-[1400px] items-center justify-between rounded-[8px] border border-white/10 bg-[oklch(0.12_0.01_240_/_0.72)] px-4 py-3 shadow-[inset_0_1px_0_oklch(0.9_0.02_240_/_0.08)] backdrop-blur-2xl"
      >
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            scrollToHash("#home");
          }}
          className="group flex items-center gap-3"
          aria-label="Corevix Marketing home"
        >
          <span className="relative grid size-9 place-items-center overflow-hidden rounded-[8px] border border-[oklch(0.78_0.145_205_/_0.38)] bg-[oklch(0.78_0.145_205_/_0.1)]">
            <span className="absolute h-12 w-3 rotate-45 bg-[oklch(0.78_0.145_205_/_0.35)] blur-sm transition-transform duration-500 group-hover:translate-x-5" />
            <span className="relative text-sm font-black tracking-[-0.02em] text-[var(--text)]">C</span>
          </span>
          <span className="hidden text-sm font-semibold tracking-[-0.02em] text-[var(--text)] sm:block">
            Corevix Marketing
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => {
                event.preventDefault();
                handleLinkClick(link.href);
              }}
              className="rounded-[8px] px-4 py-2 text-sm font-medium text-[var(--muted)] transition duration-300 hover:bg-white/[0.04] hover:text-[var(--text)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <MagneticButton href="#contact" variant="compact">
            Start a Project
          </MagneticButton>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-[8px] border border-white/10 text-[var(--text)] transition hover:bg-white/[0.05] active:scale-[0.98] md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} weight="bold" /> : <List size={22} weight="bold" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 max-w-[1400px] rounded-[8px] border border-white/10 bg-[oklch(0.12_0.01_240_/_0.94)] p-2 backdrop-blur-2xl md:hidden"
          >
            {[...navLinks, { label: "Start a Project", href: "#contact" }].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="block rounded-[8px] px-4 py-3 text-base font-medium text-[var(--text)] transition hover:bg-white/[0.05]"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const words = "Marketing That Turns Attention Into Revenue".split(" ");

  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] items-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8"
    >
      <div aria-hidden="true" className="hero-field" />
      <div aria-hidden="true" className="scan-grid absolute inset-0 opacity-[0.18]" />

      <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-12 lg:grid-cols-[minmax(0,1.06fr)_minmax(360px,0.94fr)]">
        <motion.div initial="hidden" animate="show" variants={pageVariants}>
          <div className="mb-8 inline-flex items-center gap-3 rounded-[8px] border border-white/10 bg-white/[0.035] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            <span className="size-2 rounded-full bg-[var(--accent)]" />
            Campaign architecture for premium growth
          </div>

          <h1 className="max-w-[13ch] text-[clamp(3.25rem,7.2vw,7.05rem)] font-black leading-[0.9] tracking-[-0.055em] text-[var(--text)]">
            {words.map((word, index) => (
              <motion.span
                key={word}
                className="mr-[0.17em] inline-block"
                initial={{ opacity: 0, y: 34, rotateX: -28 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.82,
                  delay: 0.08 + index * 0.08,
                  ease: [0.16, 1, 0.3, 1]
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl"
          >
            We create brand strategy, paid ads, social campaigns, and conversion-focused websites for
            ambitious businesses.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.86, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <MagneticButton href="#contact">Start a Project</MagneticButton>
            <MagneticButton href="#work" tone="quiet">
              View Work
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[620px] lg:max-w-none"
        >
          <figure className="hero-image-shell relative overflow-hidden rounded-[8px] border border-white/10 bg-[oklch(0.105_0.01_240)] shadow-[0_40px_130px_oklch(0.04_0.01_240_/_0.58)]">
            <img
              src="/images/hero-command-room.svg"
              alt="Corevix campaign command room with creative boards and conversion dashboards"
              className="block aspect-[1.08] w-full object-cover"
            />
            <div className="absolute inset-x-5 bottom-5 grid gap-3 sm:grid-cols-[1fr_0.78fr]">
              <div className="rounded-[8px] border border-white/10 bg-[oklch(0.08_0.008_240_/_0.78)] p-4 shadow-[inset_0_1px_0_oklch(0.9_0.02_240_/_0.1)] backdrop-blur-xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">Live campaign room</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  Offer, creative, traffic, and conversion data aligned before spend scales.
                </p>
              </div>
              <div className="rounded-[8px] border border-white/10 bg-[oklch(0.08_0.008_240_/_0.78)] p-4 shadow-[inset_0_1px_0_oklch(0.9_0.02_240_/_0.1)] backdrop-blur-xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">Decision stack</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Media buying, landing pages, and creative tests in one operating view.</p>
              </div>
            </div>
          </figure>
        </motion.div>
      </div>

      <a
        href="#stats"
        onClick={(event) => {
          event.preventDefault();
          scrollToHash("#stats");
        }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)] transition hover:text-[var(--text)] md:flex"
      >
        Scroll
        <ArrowDown size={14} weight="bold" className="text-[var(--accent)]" />
      </a>
    </section>
  );
}

function StatsSection() {
  return (
    <section id="stats" className="relative border-y border-white/10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1400px] gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
        <Reveal>
          <p className="max-w-lg text-2xl font-semibold leading-tight tracking-[-0.03em] text-[var(--text)] sm:text-3xl">
            The scoreboard is simple: cleaner attention, better traffic, more revenue moving through the funnel.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[8px] border border-white/10 bg-white/10 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.08}>
              <div className="min-h-40 bg-[oklch(0.12_0.01_240_/_0.82)] p-5 sm:p-6">
                <AnimatedNumber {...stat} />
                <p className="mt-3 text-sm leading-5 text-[var(--muted)]">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ImageStudioSection() {
  return (
    <section className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <Reveal>
          <figure className="overflow-hidden rounded-[8px] border border-white/10 bg-[oklch(0.11_0.01_240)] shadow-[0_34px_100px_oklch(0.04_0.01_240_/_0.48)]">
            <img
              src="/images/studio-strategy-wall.svg"
              alt="Corevix strategy wall with campaign notes, content frames, conversion paths, and reporting modules"
              className="block aspect-[1.44] w-full object-cover"
              loading="lazy"
            />
          </figure>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="lg:pl-10">
            <p className="mb-5 inline-flex rounded-full border border-[oklch(0.78_0.145_205_/_0.25)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
              Visual systems
            </p>
            <h2 className="max-w-2xl text-[clamp(2.6rem,5vw,5.4rem)] font-black leading-[0.94] tracking-[-0.055em] text-[var(--text)]">
              Every campaign gets a visual world, not a recycled ad pack.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">
              We build creative boards, funnel screens, content frames, and reporting views that make the strategy
              tangible before the first dollar is spent.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Signal-first creative", "Offer-led landing pages", "Weekly testing rhythm", "Clean attribution view"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-[8px] border border-white/10 bg-white/[0.035] px-4 py-3 text-sm font-semibold text-[var(--text)]"
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader
          eyebrow="Services"
          title="Campaign systems with art direction and commercial teeth."
          copy="Corevix combines creative strategy, paid media, and conversion design so your brand does not win attention and lose the sale."
        />

        <div className="mt-12 grid auto-rows-[minmax(250px,auto)] grid-cols-1 gap-3 md:grid-cols-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudiesSection() {
  return (
    <section id="work" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeader
            eyebrow="Featured work"
            title="Proof that looks as sharp as it performs."
            copy="Three recent campaign patterns, rebuilt as cinematic case cards for the Corevix portfolio."
          />
          <Reveal className="lg:justify-self-end">
            <p className="max-w-md text-sm leading-6 text-[var(--muted)]">
              Drag horizontally on smaller screens. Each concept pairs a commercial result with the visual language
              behind the funnel.
            </p>
          </Reveal>
        </div>

        <div className="work-rail mt-12 flex gap-4 overflow-x-auto pb-6">
          {caseStudies.map((study, index) => (
            <CaseStudyCard key={study.title} study={study} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section id="process" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <SectionHeader
            eyebrow="Process"
            title="A tighter operating rhythm from first call to scale."
            copy="No mystery theater. We build a clear thesis, launch quickly, read the signal, and keep improving the system."
          />
        </div>

        <div className="relative">
          <div aria-hidden="true" className="absolute left-5 top-4 hidden h-[calc(100%-2rem)] w-px bg-white/10 md:block" />
          <div className="space-y-4">
            {processSteps.map((step, index) => (
              <ProcessStep key={step.title} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUsSection() {
  return (
    <section id="why-us" className="relative border-y border-white/10 px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <Reveal>
          <p className="max-w-4xl text-[clamp(2.8rem,7vw,6.8rem)] font-black leading-[0.9] tracking-[-0.055em] text-[var(--text)]">
            We do not chase attention. We engineer what happens after it arrives.
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="rounded-[8px] border border-white/10 bg-white/[0.035] p-5 shadow-[inset_0_1px_0_oklch(0.9_0.02_240_/_0.08)] sm:p-8">
            <p className="text-lg leading-8 text-[var(--muted)]">
              Premium brands need more than pretty campaigns. They need offers, creative, traffic, and pages that work
              together under real pressure.
            </p>
            <ul className="mt-8 space-y-3">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-3 rounded-[8px] border border-white/10 bg-[oklch(0.12_0.01_240_/_0.58)] px-4 py-3 text-sm font-semibold text-[var(--text)]"
                >
                  <Check size={18} weight="bold" className="text-[var(--accent)]" />
                  {benefit}
                </motion.li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader
          eyebrow="Client signal"
          title="Owners hire us when average marketing gets expensive."
          copy="The work is polished, but the reason clients stay is practical: faster learning, better leads, and fewer vague reports."
        />

        <div className="mt-12 grid gap-3 lg:grid-cols-[1.1fr_0.9fr_1.05fr]">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section id="cta" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-10 h-80 bg-[radial-gradient(circle_at_50%_50%,oklch(0.78_0.145_205_/_0.18),transparent_34rem)]" />
      <div className="relative mx-auto grid max-w-[1400px] gap-10 rounded-[8px] border border-white/10 bg-[oklch(0.13_0.011_240_/_0.78)] p-5 shadow-[inset_0_1px_0_oklch(0.9_0.02_240_/_0.1)] backdrop-blur-xl sm:p-8 lg:grid-cols-[1fr_0.78fr] lg:p-12">
        <Reveal>
          <div>
            <p className="mb-6 inline-flex rounded-full border border-[oklch(0.78_0.145_205_/_0.28)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
              Strategy call
            </p>
            <h2 className="max-w-4xl text-[clamp(3rem,7vw,7.1rem)] font-black leading-[0.9] tracking-[-0.055em] text-[var(--text)]">
              Ready to make your brand impossible to ignore?
            </h2>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              Bring us the offer, the bottleneck, and the growth target. We will map the campaign path worth testing
              first.
            </p>
            <div className="mt-9">
              <MagneticButton href="#contact">Book a Free Strategy Call</MagneticButton>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="grid h-full min-h-[360px] content-between overflow-hidden rounded-[8px] border border-white/10 bg-[oklch(0.095_0.008_240_/_0.64)] p-5">
            <img
              src="/images/case-ecommerce-funnel.svg"
              alt="Conversion funnel visual used by Corevix Marketing"
              className="block aspect-[1.45] w-full rounded-[8px] border border-white/10 object-cover"
              loading="lazy"
            />
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[8px] border border-white/10 bg-white/[0.035] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">Scope</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Campaign, funnel, creative, and reporting.</p>
              </div>
              <div className="rounded-[8px] border border-white/10 bg-white/[0.035] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">Pace</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">First test path mapped within one call.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    window.setTimeout(() => {
      setStatus("sent");
      window.setTimeout(() => setStatus("idle"), 2600);
    }, 850);
  };

  return (
    <section id="contact" className="relative px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
      <div className="mx-auto grid max-w-[1400px] gap-4 lg:grid-cols-[0.92fr_1.08fr]">
        <Reveal>
          <form onSubmit={handleSubmit} className="h-full rounded-[8px] border border-white/10 bg-[oklch(0.11_0.01_240_/_0.86)] p-5 shadow-[inset_0_1px_0_oklch(0.9_0.02_240_/_0.08)] sm:p-7">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-2xl font-black tracking-[-0.04em] text-[var(--text)]">Contact Corevix</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  Tell us what needs to grow. We will reply with a practical next step.
                </p>
              </div>
              <FlowArrow size={24} weight="duotone" className="text-[var(--accent)]" />
            </div>

            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-[var(--text)]">Name</span>
                  <input className="form-input" name="name" placeholder="Your name" required />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-[var(--text)]">Company</span>
                  <input className="form-input" name="company" placeholder="Brand or business" required />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[var(--text)]">Work email</span>
                <input className="form-input" name="email" type="email" placeholder="you@company.com" required />
                <span className="mt-2 block text-xs text-[var(--muted-soft)]">Frontend demo only. No message is sent.</span>
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-[var(--text)]">Project type</span>
                  <select className="form-input" name="project" defaultValue="Paid ads and funnel">
                    <option>Paid ads and funnel</option>
                    <option>Brand strategy</option>
                    <option>Social media growth</option>
                    <option>Website conversion</option>
                    <option>Marketing automation</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-[var(--text)]">Monthly budget</span>
                  <select className="form-input" name="budget" defaultValue="$5K to $12K">
                    <option>$3K to $5K</option>
                    <option>$5K to $12K</option>
                    <option>$12K to $25K</option>
                    <option>$25K+</option>
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[var(--text)]">What needs to grow?</span>
                <textarea
                  className="form-input min-h-28 resize-none"
                  name="message"
                  placeholder="Paid ads, funnel, brand, or social growth"
                  required
                />
              </label>
            </div>

            <button
              type="submit"
              className="mesh-button relative mt-6 w-full overflow-hidden rounded-[8px] px-5 py-4 text-sm font-black tracking-[-0.01em] transition duration-300 active:translate-y-[1px] disabled:cursor-wait disabled:opacity-75"
              disabled={status === "sending"}
            >
              <span className="relative">
                {status === "idle" ? "Submit Strategy Brief" : status === "sending" ? "Preparing Brief" : "Brief Received"}
              </span>
            </button>
          </form>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="grid h-full gap-4">
            <div className="overflow-hidden rounded-[8px] border border-white/10 bg-[oklch(0.11_0.01_240_/_0.86)] shadow-[inset_0_1px_0_oklch(0.9_0.02_240_/_0.08)]">
              <div className="flex flex-col justify-between gap-5 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:p-6">
                <div>
                  <p className="text-2xl font-black tracking-[-0.04em] text-[var(--text)]">Chicago studio, global campaigns</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    Remote-first strategy calls with a central operating base.
                  </p>
                </div>
                <div className="grid gap-2 text-sm text-[var(--muted)]">
                  <span className="flex items-center gap-2">
                    <EnvelopeSimple size={16} className="text-[var(--accent)]" />
                    hello@corevix.marketing
                  </span>
                  <span className="flex items-center gap-2">
                    <Phone size={16} className="text-[var(--accent)]" />
                    +1 (312) 847-1928
                  </span>
                </div>
              </div>
              <iframe
                title="Corevix Marketing map"
                className="h-[360px] w-full grayscale invert-[0.92] contrast-[1.08] saturate-[0.55]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-87.755%2C41.80%2C-87.55%2C41.96&layer=mapnik&marker=41.8781%2C-87.6298"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ["Response", "Within 1 business day"],
                ["Best fit", "Growth-stage brands"],
                ["Focus", "Revenue over vanity"]
              ].map(([label, value]) => (
                <div key={label} className="rounded-[8px] border border-white/10 bg-white/[0.035] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">{label}</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-[8px] border border-[oklch(0.78_0.145_205_/_0.38)] bg-[oklch(0.78_0.145_205_/_0.1)] text-sm font-black">
              C
            </span>
            <span className="text-lg font-black tracking-[-0.04em]">Corevix Marketing</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-[var(--muted)]">
            We build digital campaigns that move attention, traffic, and revenue.
          </p>
          <div className="mt-6 flex gap-2">
            {[
              { icon: InstagramLogo, label: "Instagram" },
              { icon: LinkedinLogo, label: "LinkedIn" },
              { icon: TiktokLogo, label: "TikTok" }
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#home"
                onClick={(event) => event.preventDefault()}
                aria-label={label}
                className="grid size-10 place-items-center rounded-[8px] border border-white/10 text-[var(--muted)] transition hover:border-[oklch(0.78_0.145_205_/_0.42)] hover:text-[var(--accent)]"
              >
                <Icon size={18} weight="bold" />
              </a>
            ))}
          </div>
        </div>

        <FooterColumn title="Quick links" links={footerLinks} />
        <FooterColumn
          title="Services"
          links={[
            { label: "Paid Ads", href: "#services" },
            { label: "Brand Strategy", href: "#services" },
            { label: "Landing Pages", href: "#services" },
            { label: "Automation", href: "#services" }
          ]}
        />

        <div>
          <p className="text-sm font-bold text-[var(--text)]">Contact</p>
          <div className="mt-5 space-y-3 text-sm text-[var(--muted)]">
            <p className="flex items-center gap-3">
              <EnvelopeSimple size={16} className="text-[var(--accent)]" />
              hello@corevix.marketing
            </p>
            <p className="flex items-center gap-3">
              <Phone size={16} className="text-[var(--accent)]" />
              +1 (312) 847-1928
            </p>
            <p className="flex items-center gap-3">
              <MapPin size={16} className="text-[var(--accent)]" />
              Remote studio, global campaigns
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1400px] flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[var(--muted-soft)] sm:flex-row">
        <p>Copyright 2026 Corevix Marketing. All rights reserved.</p>
        <p>Frontend-only demo site.</p>
      </div>
    </footer>
  );
}

function MagneticButton({
  children,
  href,
  tone = "accent",
  variant = "default"
}: {
  children: ReactNode;
  href: string;
  tone?: "accent" | "quiet";
  variant?: "default" | "compact";
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const translateX = useTransform(x, [-60, 60], [-8, 8]);
  const translateY = useTransform(y, [-40, 40], [-5, 5]);

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("#")) {
      event.preventDefault();
      scrollToHash(href);
    }
  };

  const base =
    "group relative inline-flex items-center justify-center overflow-hidden rounded-[8px] border text-sm font-black tracking-[-0.01em] transition duration-300 active:translate-y-[1px]";
  const size = variant === "compact" ? "px-4 py-2.5" : "px-6 py-4";
  const color =
    tone === "accent"
      ? "mesh-button border-transparent"
      : "border-white/10 bg-white/[0.035] text-[var(--text)] hover:border-[oklch(0.78_0.145_205_/_0.42)]";

  return (
    <motion.a
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{ x: translateX, y: translateY }}
      className={`${base} ${size} ${color}`}
      whileHover={{ scale: 1.015 }}
      transition={{ type: "spring", stiffness: 210, damping: 20 }}
    >
      <span className="relative z-[1] flex items-center gap-2">
        {children}
        <ArrowUpRight size={variant === "compact" ? 14 : 17} weight="bold" />
      </span>
    </motion.a>
  );
}

function SectionHeader({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <Reveal>
      <div>
        <p className="mb-5 inline-flex rounded-full border border-[oklch(0.78_0.145_205_/_0.25)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
          {eyebrow}
        </p>
        <h2 className="max-w-4xl text-[clamp(2.7rem,6vw,6rem)] font-black leading-[0.92] tracking-[-0.055em] text-[var(--text)]">
          {title}
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">{copy}</p>
      </div>
    </Reveal>
  );
}

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  decimals = 0
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) {
      return;
    }

    const controls = animate(0, value, {
      duration: 1.65,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(latest)
    });

    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="text-4xl font-black tracking-[-0.06em] text-[var(--text)] sm:text-5xl">
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function ServiceCard({
  service,
  index
}: {
  service: (typeof services)[number];
  index: number;
}) {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className={`group relative overflow-hidden rounded-[8px] border border-white/10 bg-[oklch(0.135_0.01_240_/_0.82)] p-6 shadow-[inset_0_1px_0_oklch(0.9_0.02_240_/_0.08)] ${service.className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 20% 0%, oklch(0.78 0.145 205 / 0.16), transparent 18rem)"
        }}
      />
      <div className="relative flex h-full min-h-[210px] flex-col justify-between gap-8">
        <div className="flex items-start justify-between gap-5">
          <span className="grid size-12 place-items-center rounded-[8px] border border-[oklch(0.78_0.145_205_/_0.26)] bg-[var(--accent-soft)] text-[var(--accent)]">
            <Icon size={25} weight="duotone" />
          </span>
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted-soft)]">
            0{index + 1}
          </span>
        </div>

        <div>
          <h3 className="text-2xl font-black tracking-[-0.04em] text-[var(--text)]">{service.title}</h3>
          <p className="mt-4 max-w-xl text-sm leading-6 text-[var(--muted)]">{service.description}</p>
          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
            <p className="overflow-hidden pt-0 text-sm leading-6 text-[var(--accent)] transition duration-500 group-hover:pt-5">
              {service.reveal}
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function CaseStudyCard({ study, index }: { study: (typeof caseStudies)[number]; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group min-w-[86vw] scroll-ml-4 scroll-m-4 snap-start overflow-hidden rounded-[8px] border border-white/10 bg-[oklch(0.13_0.01_240_/_0.82)] shadow-[inset_0_1px_0_oklch(0.9_0.02_240_/_0.08)] md:min-w-[560px] lg:min-w-[620px]"
    >
      <div className="relative h-80 overflow-hidden border-b border-white/10 bg-[oklch(0.09_0.01_240)]">
        <img
          src={study.image}
          alt={study.alt}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.06_0.008_240_/_0.72)] via-transparent to-transparent" />
        <div className="absolute bottom-5 right-5 rounded-[8px] border border-white/10 bg-[oklch(0.08_0.008_240_/_0.74)] p-4 shadow-[inset_0_1px_0_oklch(0.9_0.02_240_/_0.1)] backdrop-blur-xl">
          <p className="text-4xl font-black tracking-[-0.07em] text-[var(--text)]">{study.metric}</p>
          <p className="mt-2 max-w-36 text-xs leading-4 text-[var(--muted)]">{study.detail}</p>
        </div>
        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-[oklch(0.08_0.008_240_/_0.72)] px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--text)] backdrop-blur-xl">
          <Lightning size={14} weight="duotone" className="text-[var(--accent)]" />
          Campaign visual
        </div>
      </div>
      <div className="p-6 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">{study.category}</p>
        <h3 className="mt-4 text-3xl font-black tracking-[-0.05em] text-[var(--text)]">{study.title}</h3>
        <p className="mt-4 text-base leading-7 text-[var(--muted)]">{study.result}</p>
        <a
          href="#contact"
          onClick={(event) => {
            event.preventDefault();
            scrollToHash("#contact");
          }}
          className="mt-6 inline-flex items-center gap-2 text-sm font-black text-[var(--text)] transition hover:text-[var(--accent)]"
        >
          View Case Study
          <ArrowUpRight size={16} weight="bold" />
        </a>
      </div>
    </motion.article>
  );
}

function ProcessStep({ step, index }: { step: (typeof processSteps)[number]; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, x: 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="relative grid gap-5 rounded-[8px] border border-white/10 bg-[oklch(0.13_0.01_240_/_0.72)] p-5 shadow-[inset_0_1px_0_oklch(0.9_0.02_240_/_0.08)] md:grid-cols-[4rem_1fr] md:p-7"
    >
      <div className="relative z-[1] grid size-11 place-items-center rounded-[8px] border border-[oklch(0.78_0.145_205_/_0.32)] bg-[var(--accent-soft)] text-sm font-black text-[var(--accent)]">
        {String(index + 1).padStart(2, "0")}
      </div>
      <div>
        <h3 className="text-3xl font-black tracking-[-0.05em] text-[var(--text)]">{step.title}</h3>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--muted)]">{step.copy}</p>
      </div>
    </motion.article>
  );
}

function TestimonialCard({
  testimonial,
  index
}: {
  testimonial: (typeof testimonials)[number];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.72, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5 }}
      className="rounded-[8px] border border-white/10 bg-[oklch(0.13_0.01_240_/_0.78)] p-6 shadow-[inset_0_1px_0_oklch(0.9_0.02_240_/_0.08)] sm:p-7"
    >
      <Quotes size={32} weight="duotone" className="text-[var(--accent)]" />
      <p className="mt-7 text-lg leading-8 text-[var(--text)]">{testimonial.quote}</p>
      <div className="mt-8 border-t border-white/10 pt-5">
        <p className="font-black tracking-[-0.03em] text-[var(--text)]">{testimonial.name}</p>
        <p className="mt-1 text-sm text-[var(--muted)]">{testimonial.role}</p>
      </div>
    </motion.article>
  );
}

function FooterColumn({ title, links }: { title: string; links: Array<{ label: string; href: string }> }) {
  return (
    <div>
      <p className="text-sm font-bold text-[var(--text)]">{title}</p>
      <div className="mt-5 space-y-3">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(event) => {
              event.preventDefault();
              scrollToHash(link.href);
            }}
            className="block text-sm text-[var(--muted)] transition hover:text-[var(--accent)]"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
