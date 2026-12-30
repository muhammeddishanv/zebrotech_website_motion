"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "framer-motion"
import {
    ArrowRight, Lightbulb, BrainCircuit, Bot, SearchCheck, TrendingUp, PenTool, Layers,
    MonitorSmartphone, Users, ServerCog, ShieldCheck, Gauge, Wrench, LineChart,
    Sparkles, Zap, Palette, Puzzle, BarChart3, ShoppingBag, Code2, Smartphone, Cloud,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { projects, stats, testimonials } from "./data"
import { ArrowLink, CubeIcon, HexLines, Reveal, SectionTitle, WhiteButton, ease } from "./ui"

/* ═══════════════════════════ HERO ═══════════════════════════ */

/** Renders the final number in the HTML, then counts up to it once in view. */
function Counter({ end }: { end: number }) {
    const ref = React.useRef<HTMLSpanElement>(null)
    const inView = useInView(ref, { once: true })
    const reduceMotion = useReducedMotion()

    React.useEffect(() => {
        const el = ref.current
        if (!el || !inView || reduceMotion) return
        const controls = animate(0, end, {
            duration: 2.2,
            ease: "easeOut",
            onUpdate: (v) => { el.textContent = String(Math.round(v)) },
        })
        return () => {
            controls.stop()
            el.textContent = String(end)
        }
    }, [end, inView, reduceMotion])

    return <span ref={ref}>{end}</span>
}

const heroProjects = projects.slice(0, 3)

export function HomeHero() {
    const [i, setI] = React.useState(0)
    React.useEffect(() => {
        const t = setInterval(() => setI((v) => (v + 1) % heroProjects.length), 6000)
        return () => clearInterval(t)
    }, [])
    const p = heroProjects[i]

    return (
        <section className="z-hero-bg relative overflow-hidden pt-28 md:pt-32">
            <HexLines className="opacity-70" />
            <div className="relative z-container flex flex-col items-center text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease }}
                    className="font-display text-[2.15rem] leading-[1.1] tracking-[-0.02em] text-slate-900 min-[400px]:text-[2.4rem] sm:text-6xl md:text-[4.4rem]"
                >
                    <span className="z-text-blue">Web, App &amp; Software</span>
                    {" "}<br />
                    Development Company
                    {" "}<br />
                    in Kozhikode
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.1, ease }}
                    className="mt-5 max-w-2xl font-display text-[1.15rem] leading-snug text-slate-800 md:mt-7 md:text-[1.5rem]"
                >
                    Engineering Custom Software for a Smarter, Scalable Business
                </motion.p>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.15, ease }}
                    className="mt-5 max-w-2xl text-[14.5px] leading-relaxed text-slate-700 md:mt-7 md:text-[15px]"
                >
                    We design and build web platforms, mobile apps and business software that help
                    startups and growing companies automate work, serve customers better and scale
                    with confidence.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.25, ease }}
                    className="mt-6 flex w-full flex-col items-stretch gap-3 min-[420px]:w-auto min-[420px]:flex-row min-[420px]:items-center"
                >
                    <WhiteButton href="/contact" className="h-12 min-[420px]:h-auto">Get in Touch</WhiteButton>
                    <Link
                        href="/portfolio"
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border border-slate-200 bg-white/70 px-5 text-[13px] font-medium text-slate-800 backdrop-blur transition hover:border-brand/50 hover:text-brand min-[420px]:h-auto min-[420px]:py-2.5"
                    >
                        See our work <ArrowRight className="h-4 w-4" />
                    </Link>
                </motion.div>

                {/* Case-study bento */}
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.1, delay: 0.35, ease }}
                    className="mt-10 w-full max-w-[980px] rounded-[22px] border border-slate-200 bg-white p-3 text-left shadow-[0_40px_120px_-30px_rgba(66,133,236,0.28)] md:p-4"
                >
                    <div className="rounded-[16px] border border-slate-200 bg-slate-50 p-2">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={p.slug}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                className="relative grid gap-2 md:grid-cols-[1fr_1.1fr_1.05fr] md:grid-rows-[190px_190px]"
                            >
                                {/* left column */}
                                <div className="relative rounded-xl bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)] p-4 md:row-span-2">
                                    <p className="text-[11px] text-slate-500">Industry: {p.industry}</p>
                                    <h3 className="mt-3 pr-12 font-display text-[17px] leading-snug text-slate-900">
                                        <span className="text-brand">{p.title}</span> – {p.summary.split(",")[0]}
                                    </h3>
                                    <span className="absolute right-4 top-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand/90 shadow-[0_0_30px_rgba(66,133,236,0.8)]">
                                        <span className="h-2 w-2 rounded-full bg-white" />
                                    </span>
                                    <p className="mt-5 text-[12px] text-slate-900">Outcome</p>
                                    <p className="mt-1.5 text-[11px] leading-relaxed text-brand">{p.solution}</p>
                                    <p className="mt-5 text-[12px] text-slate-900">Platform</p>
                                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">{p.platform}</p>
                                </div>

                                {/* blue tile */}
                                <div className="z-blue-tile relative overflow-hidden rounded-xl p-3">
                                    <div className="relative h-full min-h-[170px] overflow-hidden rounded-lg">
                                        <Image src={p.image} alt={p.title} fill sizes="360px" className="object-cover" priority />
                                        <div className="absolute inset-0 bg-gradient-to-b from-[#0d3f86]/85 via-transparent to-transparent" />
                                        <p className="absolute left-0 right-0 top-2.5 text-center font-display text-lg font-semibold tracking-tight text-white">{p.title}</p>
                                    </div>
                                </div>

                                {/* main challenge */}
                                <div className="relative hidden rounded-xl bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)] p-4 md:block">
                                    <p className="text-[13px] text-slate-900">Main Challenge</p>
                                    <p className="mt-3 text-[11px] leading-relaxed text-brand">{p.challenge}</p>
                                    <span className="absolute bottom-6 left-1/2 h-1 w-1 rounded-full bg-slate-400" />
                                    <span className="absolute bottom-3 right-3 h-[2px] w-2 bg-brand/80" />
                                </div>

                                {/* chips */}
                                <div className="relative hidden overflow-hidden rounded-xl bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)] p-4 md:block">
                                    <span className="absolute left-4 top-[60px] flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-slate-100">
                                        <Sparkles className="h-3 w-3 text-brand" />
                                    </span>
                                    {p.tags.map((t, k) => (
                                        <span
                                            key={t}
                                            className="absolute rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[9px] text-slate-600"
                                            style={{
                                                left: `${16 + k * 26}%`,
                                                top: `${100 + k * 22}px`,
                                                transform: `rotate(${k === 1 ? 28 : k === 2 ? -6 : 0}deg)`,
                                            }}
                                        >
                                            {t}
                                        </span>
                                    ))}
                                    <span className="absolute bottom-5 right-6 h-6 w-6 rounded-full bg-brand shadow-[0_0_20px_rgba(66,133,236,0.9)] ring-4 ring-brand/25" />
                                </div>

                                {/* our solution */}
                                <div className="relative hidden rounded-xl bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)] p-4 md:col-span-1 md:block md:pt-10">
                                    <p className="text-[13px] text-slate-900">Our Solution</p>
                                    <p className="mt-3 max-w-[260px] text-[11px] leading-relaxed text-slate-500">{p.summary}</p>
                                    <span className="absolute right-5 top-5 flex h-7 w-7 items-center justify-center rounded-full bg-brand/90 shadow-[0_0_20px_rgba(66,133,236,0.9)]">
                                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                                    </span>
                                    <span className="absolute bottom-10 right-8 h-4 w-[2px] rounded bg-brand/80" />
                                </div>

                                {/* emblem */}
                                <div className="pointer-events-none absolute left-[35%] top-[190px] hidden h-[90px] w-[90px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg ring-[6px] ring-slate-50 md:flex">
                                    <Image src="/logo.webp" alt="Zybrotech logo" width={46} height={50} className="h-11 w-auto" />
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
            <div className="h-10 md:h-14" />
        </section>
    )
}

/* ═══════════════════════════ INTRO + STATS ═══════════════════════════ */

export function IntroStats() {
    return (
        <section className="bg-white py-24 md:py-28">
            <div className="z-container">
                <div className="grid gap-10 md:grid-cols-2">
                    <SectionTitle className="md:text-[3.1rem]">
                        Innovation begins
                        {" "}<br />
                        here
                    </SectionTitle>
                    <Reveal delay={0.1}>
                        <p className="text-[14px] leading-relaxed text-slate-700">
                            Engineering custom software for scalable growth. From product strategy and
                            UI/UX to web, mobile and cloud, we help businesses of every size, from
                            startups to established enterprises, with technology tailored to how they work.
                        </p>
                        <div className="mt-6 flex flex-col items-start gap-3">
                            <ArrowLink href="/about">Know more about us</ArrowLink>
                            <ArrowLink href="/services">Explore our services</ArrowLink>
                        </div>
                    </Reveal>
                </div>

                <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:mt-24 md:grid-cols-5 md:gap-0 md:gap-y-12">
                    {stats.map((s, k) => (
                        <Reveal key={s.label.join()} delay={k * 0.08} className={cn("rounded-xl border border-slate-200 bg-[#f5f8ff] p-4 md:rounded-none md:border-0 md:bg-transparent md:p-0", k === stats.length - 1 && "col-span-2 sm:col-span-1")}>
                            <p className="font-display text-[2rem] leading-none text-brand md:text-[2.4rem]">
                                <Counter end={s.value} />
                                {s.suffix}
                            </p>
                            <p className="mt-3 text-[14px] leading-snug text-slate-900 md:mt-4 md:text-[17px]">
                                {s.label[0]}
                                {" "}<br />
                                {s.label[1]}
                            </p>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ═══════════════════════════ SOLUTIONS ═══════════════════════════ */

const solutions = [
    {
        title: ["Custom Software", "Solutions"],
        tagline: "Tailored. Automated. Efficient.",
        text: "We build ERP, CRM, POS and management systems around your real workflows, so repetitive work runs itself and your team gets clear, live data.",
    },
    {
        title: ["Web & Mobile", "Applications"],
        tagline: "Scalable. Secure. Reliable.",
        text: "We design and develop high-performing web platforms and cross-platform mobile apps engineered for speed, security and long-term scalability.",
    },
    {
        title: ["Growth", "Partnership"],
        tagline: "Launch. Improve. Scale.",
        text: "We stay on after launch as your technology partner, handling support, performance and new features so your product keeps pace with your business.",
    },
]

export function Solutions() {
    return (
        <section className="bg-white pb-16 md:pb-24">
            <div className="z-container">
                <SectionTitle>Solutions designed for you</SectionTitle>
                <div className="no-scrollbar -mx-6 mt-8 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 md:mx-0 md:mt-10 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
                    {solutions.map((s, k) => (
                        <Reveal key={s.tagline} delay={k * 0.1} className="w-[84%] shrink-0 snap-start md:w-auto">
                            <div className="flex h-full flex-col rounded-[6px] border border-slate-200 bg-white shadow-[0_12px_32px_-20px_rgba(15,23,42,0.3)] p-2.5">
                                <div className="z-blue-tile flex h-[106px] items-center justify-between rounded-[4px] px-5">
                                    <p className="font-display text-[17px] leading-snug text-white">
                                        {s.title[0]}
                                        {" "}<br />
                                        {s.title[1]}
                                    </p>
                                    <CubeIcon className="h-9 w-9" />
                                </div>
                                <div className="flex flex-1 flex-col px-3 pb-4 pt-6 md:pt-12">
                                    <p className="flex items-center gap-2 text-[14px] text-slate-900">
                                        <ArrowRight className="h-3 w-3" /> {s.tagline}
                                    </p>
                                    <p className="mt-5 flex-1 text-[11.5px] leading-[1.75] text-slate-500">{s.text}</p>
                                    <WhiteButton href="/services" className="mt-6 self-start px-4 py-2 text-[12px] md:mt-8">
                                        View All
                                    </WhiteButton>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ═══════════════════════════ FEATURED PRODUCT ═══════════════════════════ */

export function FeaturedProduct() {
    return (
        <section className="bg-white pb-20 md:pb-28">
            <div className="z-container">
                <SectionTitle>Our Flagship Solution</SectionTitle>
                <Reveal delay={0.1}>
                    <div className="relative mt-8 overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(70%_120%_at_85%_60%,#4285ec_0%,#2b55eb_45%,#1e3a8a_100%)] shadow-[0_30px_60px_-30px_rgba(43,85,235,0.6)] p-6 md:p-10">
                        <div className="grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
                            <div>
                                <h3 className="font-display text-3xl leading-tight text-white md:text-[2.4rem]">
                                    Restaurant Management
                                    {" "}<br />
                                    Suite
                                </h3>
                                <p className="mt-5 flex items-center gap-2 text-[14px] text-white">
                                    <ArrowRight className="h-3 w-3" /> Fast. Connected. Reliable.
                                </p>
                                <p className="mt-4 max-w-md text-[12.5px] leading-[1.8] text-white/60">
                                    Our POS-integrated platform brings orders, tables, kitchen display and
                                    billing into one real-time system, built to keep service moving on
                                    your busiest nights.
                                </p>
                                <Link
                                    href="/portfolio"
                                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-[11px] text-white/80 transition hover:border-white/40"
                                >
                                    <span className="h-1 w-1 rounded-full bg-white" /> Explore
                                </Link>
                            </div>
                            <div className="flex justify-center">
                                <Orb />
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}

function Orb() {
    return (
        <div className="relative h-52 w-52 md:h-60 md:w-60">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_40%,#5a3fd8_0%,#2a1f8a_45%,#0f0d3a_75%)] shadow-[0_0_80px_rgba(90,70,230,0.55)] ring-2 ring-[#6f62ff]/40" />
            <div className="z-orb-anim absolute inset-0 flex items-center justify-center gap-[3px]">
                {Array.from({ length: 28 }).map((_, k) => {
                    const h = 10 + Math.round(Math.sin(k * 0.55) ** 2 * 60 * (1 - Math.abs(k - 14) / 16))
                    return (
                        <span
                            key={k}
                            className="w-[3px] rounded-full bg-gradient-to-b from-white via-[#c9b8ff] to-[#7b6bff]"
                            style={{
                                height: h,
                                animation: `z-wave ${1.2 + (k % 5) * 0.2}s ease-in-out ${k * 0.05}s infinite`,
                                opacity: 0.55 + (h / 70) * 0.45,
                            }}
                        />
                    )
                })}
            </div>
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.25),transparent_45%)]" />
        </div>
    )
}

/* ═══════════════════════════ ENGINEERING AT SCALE ═══════════════════════════ */

const nodes = [
    { label: "Business Dashboards", icon: BarChart3 },
    { label: "Workflow Automation", icon: ServerCog },
    { label: "Mobile Experiences", icon: Smartphone },
]

export function EngineeringScale() {
    return (
        <section className="relative overflow-hidden bg-white pb-16 md:pb-24 pt-6">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(50%_80%_at_50%_0%,rgba(66,133,236,0.12),transparent)]" />
            <div className="relative z-container">
                <SectionTitle center className="md:text-[2.8rem]">
                    Engineering Smart Software
                    {" "}<br />
                    At Every Scale
                </SectionTitle>

                <Reveal delay={0.1}>
                    <div className="relative mx-auto mt-12 max-w-[920px] overflow-hidden rounded-2xl border border-slate-200 bg-[linear-gradient(180deg,#eef4ff_0%,#ffffff_70%)] px-4 pb-8 pt-8 [--z-off1:0] [--z-off2:0] md:px-6 md:pb-10 md:pt-12 md:[--z-off1:6%] md:[--z-off2:-4%]">
                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7fb0ff]/70 to-transparent" />
                        <p className="absolute right-8 top-6 hidden max-w-[170px] text-[11px] leading-relaxed text-slate-500 md:block">
                            Systems designed to connect, automate and report
                        </p>
                        <div className="relative flex flex-col items-center gap-4 md:gap-10">
                            {nodes.map((n, k) => (
                                <motion.div
                                    key={n.label}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.15 * k, ease }}
                                    className="relative w-full max-w-[390px]"
                                    style={{ marginLeft: k === 1 ? "var(--z-off1)" : k === 2 ? "var(--z-off2)" : 0 }}
                                >
                                    {/* connectors */}
                                    <svg className="absolute -left-24 top-1/2 hidden h-16 w-24 -translate-y-1/2 md:block" viewBox="0 0 96 64" fill="none">
                                        <path d="M0 10 H40 L56 32 H96" stroke="rgba(66,133,236,0.45)" className="z-dash" />
                                    </svg>
                                    <svg className="absolute -right-24 top-1/2 hidden h-16 w-24 -translate-y-1/2 md:block" viewBox="0 0 96 64" fill="none">
                                        <path d="M0 32 H40 L56 54 H96" stroke="rgba(66,133,236,0.45)" className="z-dash" />
                                    </svg>
                                    <span className="absolute -left-32 top-0 hidden h-8 w-8 items-center justify-center rounded-[6px] border border-slate-200 bg-white md:flex">
                                        <Sparkles className="h-3.5 w-3.5 text-slate-600" />
                                    </span>
                                    <span className="absolute -right-32 bottom-0 hidden h-8 w-8 items-center justify-center rounded-[6px] border border-slate-200 bg-white md:flex">
                                        <Sparkles className="h-3.5 w-3.5 text-slate-600" />
                                    </span>

                                    <div className="rounded-xl border border-[#4d7fd6]/40 bg-white p-1.5 shadow-[0_10px_40px_-14px_rgba(66,133,236,0.45)]">
                                        <div className="flex items-center gap-5 rounded-lg border border-slate-200 bg-gradient-to-b from-white to-[#f5f8ff] px-4 py-4 md:px-5 md:py-6">
                                            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand/10">
                                                <n.icon className="h-6 w-6 text-brand" />
                                            </span>
                                            <span className="font-display text-lg text-slate-900">{n.label}</span>
                                            <span className="z-pulse-dot ml-auto h-1.5 w-1.5 rounded-full bg-brand" />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={0.1} className="mx-auto mt-12 max-w-3xl text-center">
                    <p className="text-[14px] leading-relaxed text-slate-700">
                        We design and build custom dashboards, automated workflows and high-performing web
                        and mobile apps that improve customer experience and boost results.
                    </p>
                    <WhiteButton href="/services" className="mt-5 px-3 py-1.5 text-[12px]">Know More</WhiteButton>
                </Reveal>
            </div>
        </section>
    )
}

/* ═══════════════════════════ CAPABILITIES ═══════════════════════════ */

const capabilityTabs = [
    {
        name: "Strategy",
        items: [
            { icon: Lightbulb, title: "Product strategy", text: "We shape a focused product vision and an adaptable roadmap that aligns user needs with business goals, so what we build is set up to succeed." },
            { icon: BrainCircuit, title: "Design thinking", text: "Workshops and rapid prototyping that put real users at the centre, speeding up product decisions and reducing costly rework." },
            { icon: Bot, title: "Automation strategy", text: "We find the repetitive, manual work in your operations and design systems that take it off your team's plate." },
            { icon: SearchCheck, title: "Technical audit", text: "A clear review of your existing software, infrastructure and code, highlighting risks and the quickest wins." },
            { icon: TrendingUp, title: "Commerce strategy", text: "Grow online revenue with conversion-focused storefronts, smarter catalogues and smooth checkout journeys." },
        ],
    },
    {
        name: "Experience design",
        items: [
            { icon: Users, title: "User research", text: "Interviews and analytics that reveal what your users actually need, not what we assume they need." },
            { icon: PenTool, title: "Wireframes & prototypes", text: "Clickable flows you can test with real users before a single line of production code is written." },
            { icon: Layers, title: "Design systems", text: "Reusable, documented components that keep every screen consistent and every new feature faster to ship." },
            { icon: MonitorSmartphone, title: "Responsive UI", text: "Interfaces that look and work beautifully on every screen, from phones to wide desktop dashboards." },
        ],
    },
    {
        name: "Unified commerce",
        items: [
            { icon: ShoppingBag, title: "E-commerce storefronts", text: "Fast, premium online stores with curated product pages, upsells and simple checkout." },
            { icon: Puzzle, title: "POS & integrations", text: "Connect point-of-sale, inventory, payments and accounting so data flows without double entry." },
            { icon: LineChart, title: "Sales analytics", text: "Live dashboards that show what is selling, where and when, so you can act on it the same day." },
        ],
    },
    {
        name: "Product engineering",
        items: [
            { icon: Code2, title: "Frontend & mobile", text: "React, Next.js, Angular and cross-platform mobile apps with smooth, accessible interactions." },
            { icon: ServerCog, title: "Backend & APIs", text: "Secure, well-documented services and databases designed to scale under real-world load." },
            { icon: ShieldCheck, title: "Quality assurance", text: "Automated and manual testing at every release, so updates ship without surprises." },
            { icon: Cloud, title: "Cloud & DevOps", text: "CI/CD pipelines, monitoring and infrastructure that keep your product fast and available." },
            { icon: Wrench, title: "Maintenance & support", text: "Ongoing updates, security patches and performance tuning long after launch." },
        ],
    },
]

export function Capabilities() {
    const [active, setActive] = React.useState(0)
    const tab = capabilityTabs[active]

    return (
        <section className="bg-[#f5f8ff] py-16 md:py-24">
            <div className="z-container">
                <SectionTitle className="max-w-4xl md:text-[2.9rem]">
                    Our capabilities are designed to solve your problems
                </SectionTitle>

                <Reveal delay={0.1}>
                    <div className="no-scrollbar -mx-6 mt-8 flex gap-2 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:px-0">
                        {capabilityTabs.map((t, k) => (
                            <button
                                key={t.name}
                                onClick={() => setActive(k)}
                                className={cn(
                                    "shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[12.5px] transition",
                                    k === active ? "border-brand bg-brand text-white" : "border-slate-200 bg-white text-slate-700 hover:border-brand/50 hover:text-brand"
                                )}
                            >
                                {t.name}
                            </button>
                        ))}
                    </div>
                </Reveal>

                <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.15fr_1fr]">
                    <AnimatePresence mode="wait">
                        <motion.ul
                            key={tab.name}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -16 }}
                            transition={{ duration: 0.45, ease }}
                        >
                            {tab.items.map((it) => (
                                <li key={it.title} className="border-b border-slate-200 py-6 first:pt-0">
                                    <h4 className="flex items-center gap-3 text-[16px] text-slate-900">
                                        <it.icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                                        {it.title}
                                    </h4>
                                    <p className="mt-2 text-[12.5px] leading-[1.75] text-slate-500">{it.text}</p>
                                </li>
                            ))}
                        </motion.ul>
                    </AnimatePresence>

                    <Reveal delay={0.15} className="lg:sticky lg:top-24">
                        <Collage />
                    </Reveal>
                </div>
            </div>
        </section>
    )
}

function Collage() {
    return (
        <div className="relative aspect-[1/1.1] overflow-hidden rounded-lg bg-[#2b2c31]">
            <div className="absolute left-0 top-[4%] h-[38%] w-[45%] overflow-hidden rounded-r-2xl border border-white/30 bg-[#3a3b40] p-4">
                <div className="flex gap-2">
                    {[0, 1, 2].map((k) => (
                        <span key={k} className="h-3 w-3 rounded-full bg-white/70" />
                    ))}
                </div>
                <div className="mt-6 space-y-2">
                    {[["#417ec4", "#5c6b8f"], ["#9aa6bd", "#e05a6a"], ["#d9a93a", "#d8d8d8"], ["#4f6ba8", "#4f6ba8"]].map((c, k) => (
                        <div key={k} className="flex gap-1.5">
                            <span className="h-2.5 w-10 rounded-full" style={{ background: c[0] }} />
                            <span className="h-2.5 w-8 rounded-full" style={{ background: c[1] }} />
                        </div>
                    ))}
                </div>
            </div>
            <div className="absolute right-0 top-0 h-[42%] w-[42%] overflow-hidden bg-[#0d1117] p-3 font-mono text-[8px] leading-[1.6] text-[#6aa1ff]">
                <div className="mb-2 flex gap-2 text-white/50">
                    <span className="rounded bg-brand px-1.5 text-white">&lt;/&gt;</span> Sidebar.tsx
                </div>
                <p>import &#123; Menu &#125; from &quot;./menu&quot;</p>
                <p>import &#123; Icon &#125; from &quot;./icons&quot;</p>
                <p className="mt-2">export const Sidebar = () =&gt; (</p>
                <p>&nbsp;&nbsp;&lt;aside className=&quot;side&quot;&gt;</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;&lt;Menu items=&#123;nav&#125; /&gt;</p>
                <p>&nbsp;&nbsp;&lt;/aside&gt;</p>
                <p>)</p>
            </div>
            <div className="absolute bottom-0 left-0 h-[38%] w-[46%] overflow-hidden">
                <Image src="/portfolio_mockup_4.png" alt="Avant Fashion Store e-commerce website" fill sizes="240px" className="object-cover object-top" />
            </div>
            <div className="absolute bottom-[22%] left-[25%] w-[44%] overflow-hidden rounded-xl bg-white shadow-2xl">
                <div className="relative h-24 bg-[linear-gradient(135deg,#9ec5ff,#5b7fe0,#c4d8ff)]">
                    <span className="absolute right-3 top-3 h-4 w-12 rounded-full bg-white" />
                </div>
                <div className="p-3">
                    <p className="text-[7px] font-semibold text-black/60">overline</p>
                    <p className="text-[14px] font-semibold text-black">Headline</p>
                    <span className="mt-2 inline-block rounded bg-[#2340d8] px-3 py-1 text-[8px] text-white">Button</span>
                </div>
            </div>
            <div className="absolute right-[6%] top-[28%] h-[70%] w-[18%] bg-[repeating-linear-gradient(90deg,#3c5aa8_0_6px,#2b2c31_6px_14px)] opacity-80" />
            <div className="absolute bottom-[6%] right-[4%] flex gap-2 rounded-full bg-[#1d1e22] p-2 shadow-xl">
                {[Zap, Palette, Puzzle, Gauge].map((I, k) => (
                    <span key={k} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2c2d33]">
                        <I className="h-3.5 w-3.5 text-[#ffd34d]" />
                    </span>
                ))}
            </div>
            <svg className="absolute left-[16%] top-[56%] h-6 w-6 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 11 21 3l-8 18-2-8-8-2Z" />
            </svg>
            <svg className="absolute right-[26%] top-[60%] h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M4 3l7 17 2.5-7.5L21 10 4 3Z" />
            </svg>
            
        </div>
    )
}

/* ═══════════════════════════ PROJECTS ═══════════════════════════ */

export function ProjectCard({ p, delay = 0, priority = false }: { p: (typeof projects)[number]; delay?: number; priority?: boolean }) {
    return (
        <Reveal delay={delay}>
            <Link href={`/portfolio#${p.slug}`} className="group block">
                <div className="rounded-[6px] border border-slate-200 bg-white p-1.5">
                    <div className="z-project-tile relative aspect-square overflow-hidden rounded-[4px] p-[11%]">
                        <div className="relative h-full w-full overflow-hidden rounded-lg shadow-[0_25px_50px_-15px_rgba(0,0,0,0.6)] transition duration-700 group-hover:scale-[1.04]">
                            <Image src={p.image} alt={p.title} fill sizes="(min-width:768px) 33vw, 85vw" className="object-cover" priority={priority} />
                        </div>
                    </div>
                </div>
                <p className="mt-4 text-[11px] uppercase tracking-wider text-brand md:mt-6">{p.industry}</p>
                <h3 className="mt-2 font-display text-[22px] md:text-[26px] text-slate-900 transition group-hover:text-brand">{p.title}</h3>
                <p className="mt-4 line-clamp-2 text-[12.5px] leading-[1.75] text-slate-500">{p.summary}</p>
            </Link>
        </Reveal>
    )
}

export function ProjectsPreview() {
    return (
        <section className="bg-white py-16 md:py-24">
            <div className="z-container">
                <SectionTitle center>Our Projects</SectionTitle>
                <div className="no-scrollbar -mx-6 mt-10 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 md:mx-0 md:mt-14 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
                    {projects.slice(0, 3).map((p, k) => (
                        <div key={p.slug} className="w-[84%] shrink-0 snap-start md:w-auto">
                            <ProjectCard p={p} delay={k * 0.1} />
                        </div>
                    ))}
                </div>
                <div className="mt-12 flex justify-center">
                    <WhiteButton href="/portfolio" className="px-4 py-2 text-[12px]">View All Works</WhiteButton>
                </div>
            </div>
        </section>
    )
}

/* ═══════════════════════════ INDUSTRIES GRID ═══════════════════════════ */

const industries = [
    "Food & Hospitality", "Healthcare", "Education", "Sports & Leisure",
    "Retail & Fashion", "Distribution", "Fintech", "Creative Studios",
]

export function IndustriesGrid() {
    return (
        <section className="bg-white pb-16 md:pb-24">
            <div className="z-container">
                <Reveal>
                    <p className="text-center text-[12px] text-slate-500">Industries That Run On Zybrotech Software</p>
                </Reveal>
                <div className="mx-auto mt-7 grid max-w-[860px] grid-cols-2 gap-3 md:grid-cols-4">
                    {industries.map((name, k) => (
                        <Reveal key={name} delay={k * 0.04}>
                            <div className="flex h-[64px] items-center justify-center rounded-lg md:h-[84px] border border-slate-200 bg-white px-3 text-center font-display text-[15px] tracking-tight md:text-[17px] text-slate-900 shadow-[0_1px_3px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:border-brand/60 hover:text-brand">
                                {name}
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ═══════════════════════════ TESTIMONIALS (renders only when real quotes exist) ═══════════════════════════ */

export function Testimonials() {
    const [i, setI] = React.useState(0)
    if (testimonials.length === 0) return null
    const t = testimonials[i]
    return (
        <section className="bg-white pb-16 md:pb-24">
            <div className="z-container">
                <SectionTitle center>What our impact looks like to them</SectionTitle>
                <Reveal delay={0.1}>
                    <div className="relative mx-auto mt-12 max-w-[700px] overflow-hidden rounded-[6px] border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)] shadow-[0_0_60px_-10px_rgba(40,180,200,0.25)]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -30 }}
                                className="grid md:grid-cols-[180px_1fr]"
                            >
                                <div className="flex items-center justify-center bg-gradient-to-b from-[#121433] to-[#0a0b1a] p-6 font-display text-2xl text-white">
                                    {t.company}
                                </div>
                                <div className="p-8">
                                    <p className="text-[14px] leading-relaxed text-slate-700">&ldquo;{t.quote}&rdquo;</p>
                                    <p className="mt-5 text-[11px] uppercase tracking-wider text-slate-600">{t.name}</p>
                                    <p className="mt-0.5 text-[12px] text-slate-500">{t.role}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    {testimonials.length > 1 && (
                        <div className="mt-6 flex justify-center gap-2">
                            {testimonials.map((_, k) => (
                                <button
                                    key={k}
                                    aria-label={`Show testimonial ${k + 1}`}
                                    onClick={() => setI(k)}
                                    className={cn("h-1.5 rounded-full transition-all", k === i ? "w-6 bg-brand" : "w-1.5 bg-slate-300")}
                                />
                            ))}
                        </div>
                    )}
                </Reveal>
            </div>
        </section>
    )
}
