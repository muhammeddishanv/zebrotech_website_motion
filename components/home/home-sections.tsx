"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import CountUp from "react-countup"
import { motion, AnimatePresence } from "framer-motion"
import {
    ArrowUpRight, ArrowRight, Globe, Smartphone, Code2, Palette, Plus,
    Lightbulb, LayoutTemplate, Server, Rocket,
} from "lucide-react"
import { cn } from "@/lib/utils"

/* ───────────────────────── shared bits ───────────────────────── */

const reveal = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
}

function Eyebrow({ children }: { children: React.ReactNode }) {
    return (
        <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-brand-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            {children}
        </span>
    )
}

function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-medium text-white shadow-[0_10px_40px_-10px_rgba(66,133,236,0.7)] transition hover:bg-brand-dark"
        >
            {children}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
        </Link>
    )
}

function GhostButton({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-medium text-white transition hover:border-white/40 hover:bg-white/5"
        >
            {children}
        </Link>
    )
}

/* ───────────────────────── data ───────────────────────── */

const projects = [
    { title: "Restaurant Management", industry: "Food & Hospitality", image: "/restaurant_management.png", challenge: "Orders, tables and billing spread across paper and separate tools.", solution: "One POS-integrated platform for orders, tables and kitchen flow.", tags: ["POS integration", "Table management"] },
    { title: "Dental Clinic Software", industry: "Healthcare", image: "/dental_clinic.png", challenge: "Manual appointment books and scattered patient records.", solution: "Online scheduling with a unified, searchable patient record.", tags: ["Appointment scheduling", "Patient records"] },
    { title: "Education Management System", industry: "Education", image: "/software_story_1.png", challenge: "Admissions, grading and records handled by hand.", solution: "A student information system with automated grading.", tags: ["Student Info System", "Automated grading"] },
    { title: "Turf Booking System", industry: "Sports", image: "/turf_booking.png", challenge: "Slot bookings over phone calls led to clashes and no-shows.", solution: "Real-time online booking with turf management tools.", tags: ["Online booking", "Turf management"] },
]

const services = [
    { title: "Web Development", tagline: "Fast, scalable web platforms", icon: Globe, text: "Marketing sites, portals and web apps built on modern frameworks, tuned for speed and SEO." },
    { title: "Mobile Apps", tagline: "Native-feel iOS & Android", icon: Smartphone, text: "Cross-platform mobile apps that feel at home on every device and scale with your users." },
    { title: "Custom Software", tagline: "Built around your workflow", icon: Code2, text: "ERP, CRM and management systems shaped to the way your business actually runs." },
    { title: "Product Designing", tagline: "UI/UX that converts", icon: Palette, text: "Research-led interfaces and design systems that make complex products simple to use." },
]

const capabilities = [
    { name: "Strategy", icon: Lightbulb, items: [["Discovery workshops", "We map goals, users and constraints before a line of code is written."], ["Technical roadmap", "A phased plan that balances speed to market with long-term scale."], ["Cost & timeline", "Clear estimates so you always know what you are paying for."]] },
    { name: "Experience design", icon: LayoutTemplate, items: [["User research", "Interviews and analytics that tell us what users really need."], ["Wireframes & prototypes", "Clickable flows you can test before committing to build."], ["Design systems", "Reusable components that keep every screen consistent."]] },
    { name: "Product engineering", icon: Server, items: [["Frontend & mobile", "React, Next.js and cross-platform apps with smooth interactions."], ["Backend & APIs", "Secure, well-documented services that scale under load."], ["Quality assurance", "Automated and manual testing at every release."]] },
    { name: "Launch & support", icon: Rocket, items: [["Deployment", "Cloud infrastructure, CI/CD and monitoring from day one."], ["Maintenance", "Updates, security patches and performance tuning."], ["Growth iterations", "Data-driven improvements after launch."]] },
]

const faqs = [
    { q: "What services does Zybrotech offer?", a: "We build custom software, web platforms and mobile apps, and offer UI/UX product design. We cover the full journey from discovery to launch and ongoing support." },
    { q: "How long does a typical project take?", a: "Timelines depend on complexity. Discovery and design usually take 2–4 weeks, and full development generally takes 6–12 weeks." },
    { q: "How is pricing structured?", a: "Pricing is customised to your requirements, goals and complexity. We offer both project-based and retainer models." },
    { q: "Do you offer support after launch?", a: "Yes. Our support and maintenance packages keep your product updated, secure and performant as you grow." },
    { q: "How often will I get project updates?", a: "You get weekly status updates and regular sync-up meetings, so you're informed at every step." },
]

/* ───────────────────────── hero ───────────────────────── */

export function HomeHero() {
    const [index, setIndex] = React.useState(0)
    React.useEffect(() => {
        const t = setInterval(() => setIndex((i) => (i + 1) % projects.length), 5000)
        return () => clearInterval(t)
    }, [])
    const p = projects[index]

    return (
        <section className="relative overflow-hidden pt-36 pb-24 md:pt-44">
            <div className="hero-glow pointer-events-none absolute inset-0 -z-10" />
            <div className="grid-lines pointer-events-none absolute inset-0 -z-10" />

            <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.05fr_1fr]">
                <div>
                    <motion.div {...reveal}><Eyebrow>Software development studio</Eyebrow></motion.div>
                    <motion.h1
                        {...reveal}
                        transition={{ ...reveal.transition, delay: 0.1 }}
                        className="mt-6 font-display text-4xl leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[4.2rem]"
                    >
                        Engineering custom software <span className="text-gradient">with scalability in mind</span>
                    </motion.h1>
                    <motion.p
                        {...reveal}
                        transition={{ ...reveal.transition, delay: 0.2 }}
                        className="mt-6 max-w-xl text-lg leading-relaxed text-mute"
                    >
                        We help businesses build robust digital products with modern technologies,
                        guiding you from concept to deployment.
                    </motion.p>
                    <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.3 }} className="mt-10 flex flex-wrap gap-4">
                        <PrimaryButton href="/contact">Get in Touch</PrimaryButton>
                        <GhostButton href="/portfolio">See our work</GhostButton>
                    </motion.div>
                </div>

                {/* rotating case-study card */}
                <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.25 }} className="relative">
                    <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-brand/20 blur-3xl" />
                    <div className="card-surface overflow-hidden rounded-[2rem] p-5 backdrop-blur-xl">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={p.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-panel">
                                    <Image src={p.image} alt={p.title} fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" priority />
                                </div>
                                <div className="mt-5 flex items-center justify-between gap-4">
                                    <div>
                                        <span className="text-xs uppercase tracking-[0.18em] text-brand-soft">Industry · {p.industry}</span>
                                        <h3 className="mt-1 font-display text-2xl text-white">{p.title}</h3>
                                    </div>
                                    <Link href="/portfolio" aria-label="View project" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand">
                                        <ArrowUpRight className="h-5 w-5" />
                                    </Link>
                                </div>
                                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                    <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                                        <p className="text-xs font-medium uppercase tracking-wider text-mute">Main challenge</p>
                                        <p className="mt-2 text-sm leading-relaxed text-white/85">{p.challenge}</p>
                                    </div>
                                    <div className="rounded-xl border border-brand/20 bg-brand/[0.07] p-4">
                                        <p className="text-xs font-medium uppercase tracking-wider text-brand-soft">Our solution</p>
                                        <p className="mt-2 text-sm leading-relaxed text-white/85">{p.solution}</p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                        <div className="mt-5 flex gap-2">
                            {projects.map((_, i) => (
                                <button
                                    key={i}
                                    aria-label={`Show project ${i + 1}`}
                                    onClick={() => setIndex(i)}
                                    className={cn("h-1.5 rounded-full transition-all", i === index ? "w-8 bg-brand" : "w-3 bg-white/20")}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

/* ───────────────────────── intro + stats ───────────────────────── */

// NOTE: placeholder figures — replace with Zybrotech's real numbers.
const stats = [
    { value: 3, suffix: "+", label: "Years of experience" },
    { value: 9, suffix: "+", label: "Products delivered" },
    { value: 4, suffix: "", label: "Core service lines" },
    { value: 10, suffix: "+", label: "Team members" },
    { value: 100, suffix: "%", label: "Client satisfaction" },
]

export function IntroStats() {
    return (
        <section className="relative py-24">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid items-end gap-10 lg:grid-cols-2">
                    <motion.div {...reveal}>
                        <Eyebrow>Who we are</Eyebrow>
                        <h2 className="mt-6 font-display text-3xl leading-tight text-white md:text-5xl">
                            A product team that turns ideas into <span className="text-gradient">working software</span>
                        </h2>
                    </motion.div>
                    <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
                        <p className="text-lg leading-relaxed text-mute">
                            Based in Kozhikode, Zybrotech designs and engineers web platforms, mobile apps and
                            business software for growing companies. We stay with you from the first workshop
                            to long after launch.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <PrimaryButton href="/about">About Us</PrimaryButton>
                            <GhostButton href="/services">Our services</GhostButton>
                        </div>
                    </motion.div>
                </div>

                <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/8 bg-white/8 md:grid-cols-5">
                    {stats.map((s, i) => (
                        <motion.div
                            key={s.label}
                            {...reveal}
                            transition={{ ...reveal.transition, delay: i * 0.08 }}
                            className={cn("bg-ink p-8 text-center", i === stats.length - 1 && "col-span-2 md:col-span-1")}
                        >
                            <div className="font-display text-4xl text-white md:text-5xl">
                                <CountUp end={s.value} duration={2.2} enableScrollSpy scrollSpyOnce />
                                <span className="text-brand">{s.suffix}</span>
                            </div>
                            <p className="mt-2 text-sm text-mute">{s.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ───────────────────────── services ───────────────────────── */

export function ServicesGrid() {
    return (
        <section className="relative py-24">
            <div className="mx-auto max-w-7xl px-6">
                <motion.div {...reveal} className="mx-auto max-w-2xl text-center">
                    <Eyebrow>Our services</Eyebrow>
                    <h2 className="mt-6 font-display text-3xl text-white md:text-5xl">What we build for you</h2>
                    <p className="mt-4 text-mute">End-to-end product development, from the first sketch to production.</p>
                </motion.div>

                <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {services.map((s, i) => (
                        <motion.div
                            key={s.title}
                            {...reveal}
                            transition={{ ...reveal.transition, delay: i * 0.08 }}
                            className="card-surface group relative flex flex-col overflow-hidden rounded-3xl p-8 transition hover:-translate-y-1 hover:border-brand/40"
                        >
                            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand/0 blur-3xl transition group-hover:bg-brand/25" />
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-dark shadow-[0_10px_30px_-8px_rgba(66,133,236,0.7)]">
                                <s.icon className="h-7 w-7 text-white" />
                            </div>
                            <h3 className="mt-8 font-display text-2xl text-white">{s.title}</h3>
                            <p className="mt-2 flex items-center gap-2 font-medium text-brand-soft">
                                {s.tagline} <ArrowRight className="h-4 w-4" />
                            </p>
                            <p className="mt-4 flex-1 leading-relaxed text-mute">{s.text}</p>
                            <Link href="/services" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white hover:text-brand">
                                View All <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ───────────────────────── product marquee ───────────────────────── */

const marqueeItems = [
    { label: "Restaurant POS", image: "/restaurant_management.png" },
    { label: "Dental Lab Suite", image: "/dental_lab.png" },
    { label: "Wholesale Distribution", image: "/portfolio_mockup_1.png" },
    { label: "Construction Management", image: "/portfolio_mockup_2.png" },
    { label: "Jewelry E-commerce", image: "/portfolio_mockup_4.png" },
    { label: "Turf Booking", image: "/turf_booking.png" },
]

export function ProductMarquee() {
    const loop = [...marqueeItems, ...marqueeItems]
    return (
        <section className="relative overflow-hidden py-24">
            <div className="mx-auto max-w-7xl px-6">
                <motion.div {...reveal} className="grid gap-8 lg:grid-cols-2 lg:items-end">
                    <div>
                        <Eyebrow>Software we ship</Eyebrow>
                        <h2 className="mt-6 font-display text-3xl text-white md:text-5xl">
                            Smart systems that <span className="text-gradient">run your business</span>
                        </h2>
                    </div>
                    <ul className="space-y-3 text-mute">
                        {["Automate repetitive workflows", "Real-time dashboards and reporting", "Secure, cloud-ready architecture"].map((t) => (
                            <li key={t} className="flex items-center gap-3">
                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand/15 text-brand"><ArrowRight className="h-3.5 w-3.5" /></span>
                                {t}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>

            <div className="relative mt-16 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
                <div className="animate-marquee flex w-max gap-6">
                    {loop.map((m, i) => (
                        <div key={i} className="card-surface w-[340px] shrink-0 overflow-hidden rounded-3xl p-3 md:w-[420px]">
                            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-panel">
                                <Image src={m.image} alt={m.label} fill sizes="420px" className="object-cover" />
                            </div>
                            <p className="px-3 pb-2 pt-4 font-display text-lg text-white">{m.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mx-auto mt-14 flex max-w-7xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
                <p className="max-w-xl text-mute">Have a process that could run itself? Tell us about it and we&apos;ll show you what&apos;s possible.</p>
                <PrimaryButton href="/contact">Know More</PrimaryButton>
            </div>
        </section>
    )
}

/* ───────────────────────── capabilities tabs ───────────────────────── */

export function Capabilities() {
    const [active, setActive] = React.useState(0)
    const cap = capabilities[active]
    return (
        <section className="relative py-24">
            <div className="mx-auto max-w-7xl px-6">
                <motion.div {...reveal} className="mx-auto max-w-2xl text-center">
                    <Eyebrow>Capabilities</Eyebrow>
                    <h2 className="mt-6 font-display text-3xl text-white md:text-5xl">How we deliver</h2>
                </motion.div>

                <div className="mt-12 flex flex-wrap justify-center gap-2">
                    {capabilities.map((c, i) => (
                        <button
                            key={c.name}
                            onClick={() => setActive(i)}
                            className={cn(
                                "rounded-full px-6 py-3 text-sm font-medium transition",
                                i === active ? "bg-brand text-white" : "border border-white/10 text-mute hover:text-white"
                            )}
                        >
                            {c.name}
                        </button>
                    ))}
                </div>

                <div className="card-surface mt-10 grid overflow-hidden rounded-[2rem] lg:grid-cols-2">
                    <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden bg-gradient-to-br from-brand-dark/40 via-ink to-ink p-10">
                        <div className="grid-lines absolute inset-0" />
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={cap.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="relative flex flex-col items-center text-center"
                            >
                                <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-brand to-brand-dark shadow-[0_20px_60px_-10px_rgba(66,133,236,0.8)]">
                                    <cap.icon className="h-12 w-12 text-white" />
                                </div>
                                <p className="mt-6 font-display text-3xl text-white">{cap.name}</p>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    <div className="p-8 md:p-12">
                        <AnimatePresence mode="wait">
                            <motion.ul
                                key={cap.name}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="divide-y divide-white/8"
                            >
                                {cap.items.map(([h, t]) => (
                                    <li key={h} className="py-6 first:pt-0 last:pb-0">
                                        <h4 className="font-display text-xl text-white">{h}</h4>
                                        <p className="mt-2 leading-relaxed text-mute">{t}</p>
                                    </li>
                                ))}
                            </motion.ul>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    )
}

/* ───────────────────────── projects ───────────────────────── */

export function ProjectsGrid() {
    return (
        <section className="relative py-24">
            <div className="mx-auto max-w-7xl px-6">
                <motion.div {...reveal} className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <Eyebrow>Our projects</Eyebrow>
                        <h2 className="mt-6 font-display text-3xl text-white md:text-5xl">Work we&apos;re proud of</h2>
                    </div>
                    <GhostButton href="/portfolio">View All Works</GhostButton>
                </motion.div>

                <div className="mt-14 grid gap-6 md:grid-cols-3">
                    {projects.slice(0, 3).map((p, i) => (
                        <motion.div key={p.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }}>
                            <Link href="/portfolio" className="card-surface group block overflow-hidden rounded-3xl p-3 transition hover:border-brand/40">
                                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-panel">
                                    <Image src={p.image} alt={p.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                                    <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-xs text-white backdrop-blur">{p.industry}</span>
                                </div>
                                <div className="p-4">
                                    <h3 className="flex items-center justify-between font-display text-xl text-white">
                                        {p.title}
                                        <ArrowUpRight className="h-5 w-5 text-mute transition group-hover:rotate-45 group-hover:text-brand" />
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-mute">{p.solution}</p>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ───────────────────────── FAQ ───────────────────────── */

export function FAQ() {
    const [open, setOpen] = React.useState<number | null>(0)
    return (
        <section className="relative py-24">
            <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.4fr]">
                <motion.div {...reveal}>
                    <Eyebrow>FAQ</Eyebrow>
                    <h2 className="mt-6 font-display text-3xl text-white md:text-5xl">Got questions? We&apos;ve got answers</h2>
                </motion.div>
                <div className="space-y-3">
                    {faqs.map((f, i) => (
                        <div key={f.q} className={cn("card-surface overflow-hidden rounded-2xl transition", open === i && "border-brand/30")}>
                            <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-6 text-left">
                                <span className="font-medium text-white">{f.q}</span>
                                <Plus className={cn("h-5 w-5 shrink-0 text-brand transition-transform", open === i && "rotate-45")} />
                            </button>
                            <AnimatePresence initial={false}>
                                {open === i && (
                                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                                        <p className="px-6 pb-6 leading-relaxed text-mute">{f.a}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ───────────────────────── final CTA ───────────────────────── */

export function FinalCTA() {
    return (
        <section className="relative px-6 py-24">
            <motion.div
                {...reveal}
                className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-brand/20 bg-gradient-to-br from-brand-dark/50 via-ink to-ink px-8 py-20 text-center md:py-28"
            >
                <div className="hero-glow absolute inset-0" />
                <div className="relative">
                    <h2 className="mx-auto max-w-3xl font-display text-4xl leading-tight text-white md:text-6xl">
                        Let&apos;s build <span className="text-gradient">something great</span> together
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-lg text-mute">
                        Tell us about your idea and we&apos;ll get back within one business day.
                    </p>
                    <div className="mt-10 flex justify-center">
                        <PrimaryButton href="/contact">Get In Touch</PrimaryButton>
                    </div>
                </div>
            </motion.div>
        </section>
    )
}
