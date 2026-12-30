"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Zap, Palette, Puzzle, BarChart3 } from "lucide-react"
import { cn } from "@/lib/utils"
import { services } from "./data"
import { Reveal, SectionTitle, ease } from "./ui"

export function ServicesHero() {
    return (
        <section className="z-glow-page relative overflow-hidden pt-24">
            <div className="z-container flex min-h-[300px] flex-col items-center justify-center text-center md:min-h-[420px]">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease }}
                    className="max-w-4xl font-display text-[2.2rem] leading-[1.1] tracking-[-0.02em] text-slate-900 md:text-[3.8rem]"
                >
                    Website, Web App &amp; E-commerce Development Services
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.15, ease }}
                    className="mt-6 text-[15px] leading-relaxed text-slate-700 md:mt-14"
                >
                    Build Your Digital Future: Reliable,
                    {" "}<br />
                    Scalable and Beautifully Crafted
                </motion.p>
            </div>
        </section>
    )
}

const panels = [
    { title: ["Turning Ideas", "Into Impact"], sub: "Scalable, secure, and built to last." },
    { title: ["Solutions That", "Scale."], sub: "Focused on outcomes, not just deliverables." },
    { title: ["Built Around", "Your Business"], sub: "Software that fits the way you work." },
]

export function ServicesList() {
    const [active, setActive] = React.useState(0)
    const panel = panels[Math.min(Math.floor(active / 2), panels.length - 1)]

    return (
        <section className="bg-white pb-20 md:pb-28">
            <div className="z-container">
                <div className="border-t border-slate-200" />
                <div className="grid gap-10 pt-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
                    <ul>
                        {services.map((s, k) => (
                            <Reveal key={s.title} delay={k * 0.05}>
                                <li
                                    onMouseEnter={() => setActive(k)}
                                    className={cn(
                                        "group cursor-default border-b border-slate-200 py-7 transition",
                                        active === k ? "opacity-100" : "opacity-100 lg:opacity-70 lg:hover:opacity-100"
                                    )}
                                >
                                    <Link href={`/contact?interest=${encodeURIComponent(s.title)}`} className="block">
                                        <div className="flex items-start justify-between gap-6">
                                            <h3 className="text-[15px] font-semibold text-slate-900">{s.title}</h3>
                                            <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 -rotate-45 text-slate-900 transition group-hover:rotate-0 group-hover:text-brand" />
                                        </div>
                                        <p className="mt-3 max-w-md text-[13px] leading-[1.75] text-slate-500">{s.text}</p>
                                    </Link>
                                </li>
                            </Reveal>
                        ))}
                    </ul>

                    <div className="hidden lg:block">
                        <div className="sticky top-24">
                            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#121316] p-1.5">
                                <div className="grid h-[460px] grid-cols-[0.45fr_1fr] gap-0 overflow-hidden rounded-lg bg-[#1a1b1f]">
                                    <div className="relative border-r border-white/10 bg-[linear-gradient(180deg,#3d5fd6_0%,#5f86e6_45%,#9aa7c4_100%)]">
                                        <div className="absolute inset-y-0 right-0 w-[30%] bg-gradient-to-l from-black/40 to-transparent" />
                                    </div>
                                    <div className="relative flex flex-col items-center justify-center px-6">
                                        <div className="w-full rounded-[6px] border border-white/10 bg-[#222327] px-6 py-10 text-center">
                                            <motion.div
                                                key={panel.title.join()}
                                                initial={{ opacity: 0, y: 14 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.5, ease }}
                                            >
                                                <p className="font-display text-[1.9rem] leading-tight text-white/90">
                                                    {panel.title[0]}
                                                    {" "}<br />
                                                    {panel.title[1]}
                                                </p>
                                                <p className="mt-6 text-[13px] leading-relaxed text-white/55">{panel.sub}</p>
                                            </motion.div>
                                        </div>
                                        <div className="absolute bottom-6 flex gap-2 rounded-full bg-[#121316] p-2">
                                            {[Zap, Palette, Puzzle, BarChart3].map((I, k) => (
                                                <span key={k} className="flex h-9 w-9 items-center justify-center rounded-full bg-[#26272c]">
                                                    <I className="h-4 w-4 text-[#ffd34d]" />
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

/* ─────────────── Work process timeline ─────────────── */

const steps = [
    { title: "Requirement Gathering", text: "Through detailed conversations we understand your goals, users and constraints, so we capture exactly what the product needs to do." },
    { title: "Assumption Validation", text: "We test the riskiest assumptions early with quick research and data, making sure we're building the right thing before we build it right." },
    { title: "Feature Finalization", text: "Together we prioritise the features that matter most for launch and plan the rest into a clear, phased roadmap." },
    { title: "UX Definition", text: "We map user journeys and information architecture so every screen has a clear purpose and every flow feels natural." },
    { title: "Wireframing", text: "Low-fidelity layouts let us agree on structure and content quickly, before investing in visual design." },
    { title: "Prototyping", text: "High-fidelity, clickable prototypes bring the product to life so you can test and refine it with real users." },
    { title: "Software Development", text: "Our engineers build in short agile sprints with code reviews, automated tests and regular demos you can see and use." },
    { title: "User Acceptance Testing", text: "Real users validate the product against your requirements, and we polish every detail before a smooth go-live." },
]

export function WorkProcess() {
    const ref = React.useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] })
    const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

    return (
        <section id="process" className="scroll-mt-20 bg-white pb-20 md:pb-28 pt-10">
            <div className="z-container">
                <SectionTitle className="text-[2.4rem] md:text-[4.2rem]">Our Work Process</SectionTitle>

                <div ref={ref} className="relative mt-12 md:mt-20">
                    {/* center line */}
                    <div className="absolute bottom-0 left-4 top-0 w-px bg-slate-100 md:left-1/2" />
                    <motion.div style={{ height: fill }} className="absolute left-4 top-0 w-px bg-brand md:left-1/2" />

                    <div className="space-y-10 md:space-y-0">
                        {steps.map((s, k) => {
                            const left = k % 2 === 0
                            return (
                                <div key={s.title} className="relative grid items-center md:min-h-[230px] md:grid-cols-2">
                                    <span className="absolute left-4 top-1/2 z-10 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_18px_rgba(66,133,236,0.9)] ring-2 ring-brand/60 md:left-1/2" />
                                    <Reveal
                                        className={cn(
                                            "pl-12 md:pl-0",
                                            left ? "md:pr-20" : "md:col-start-2 md:row-start-1 md:pl-14"
                                        )}
                                    >
                                        <span className="inline-block rounded-[3px] bg-brand/10 px-2 py-1 text-[11px] font-medium text-brand">Step {k + 1}</span>
                                        <h3 className="mt-4 font-display text-[1.45rem] text-slate-900">{s.title}</h3>
                                        <p className="mt-3 max-w-md text-[13px] leading-[1.8] text-slate-500">{s.text}</p>
                                    </Reveal>
                                    <div
                                        className={cn(
                                            "hidden items-center justify-center md:flex",
                                            left ? "md:col-start-2 md:row-start-1" : "md:col-start-1 md:row-start-1"
                                        )}
                                    >
                                        <ProcessVisual variant={k} />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

const palettes = [
    ["#4285ec", "#8b7bff", "#22d3ee"],
    ["#ec4899", "#8b7bff", "#4285ec"],
    ["#10b981", "#4285ec", "#22d3ee"],
    ["#4285ec", "#8b7bff", "#ec4899"],
    ["#f59e0b", "#4285ec", "#8b7bff"],
    ["#8b7bff", "#ec4899", "#06b6d4"],
    ["#10b981", "#f59e0b", "#4285ec"],
    ["#4285ec", "#06b6d4", "#8b7bff"],
]

const r2 = (n: number) => Math.round(n * 100) / 100

function ProcessVisual({ variant }: { variant: number }) {
    const [a, b, c] = palettes[variant % palettes.length]
    const id = `pv-${variant}`
    const kind = variant % 3

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, ease }}
            className="relative h-40 w-56"
        >
            <div className="absolute inset-0 rounded-full blur-3xl" style={{ background: `${b}22` }} />
            <svg viewBox="0 0 220 160" className="relative h-full w-full" style={{ filter: `drop-shadow(0 0 8px ${b})` }}>
                <defs>
                    <linearGradient id={id} x1="0" x2="1">
                        <stop offset="0" stopColor={c} stopOpacity="0.1" />
                        <stop offset="0.5" stopColor={a} />
                        <stop offset="1" stopColor={b} stopOpacity="0.2" />
                    </linearGradient>
                </defs>
                {kind === 0 &&
                    Array.from({ length: 22 }).map((_, k) => (
                        <path
                            key={k}
                            d={`M10 ${r2(80 + Math.sin(k) * 4)} C 60 ${80 - 40 + k * 2}, 110 ${r2(80 + 30 - k * 2.2)}, 210 ${r2(78 + Math.cos(k) * 3)}`}
                            stroke={`url(#${id})`}
                            strokeWidth="0.9"
                            fill="none"
                            opacity={r2(0.35 + (k % 5) * 0.12)}
                        >
                            <animate attributeName="d" dur={`${5 + (k % 4)}s`} repeatCount="indefinite"
                                values={`M10 80 C 60 ${40 + k * 2}, 110 ${r2(110 - k * 2.2)}, 210 80;M10 80 C 60 ${110 - k * 2}, 110 ${r2(45 + k * 2.2)}, 210 80;M10 80 C 60 ${40 + k * 2}, 110 ${r2(110 - k * 2.2)}, 210 80`} />
                        </path>
                    ))}
                {kind === 1 &&
                    Array.from({ length: 26 }).map((_, k) => (
                        <path
                            key={k}
                            d={`M${60 + k * 2} 140 C ${70 + k * 2} 90, ${140 - k} 70, ${170 - k * 0.5} ${20 + k * 2}`}
                            stroke={`url(#${id})`}
                            strokeWidth="0.8"
                            fill="none"
                            opacity={r2(0.3 + (k % 6) * 0.1)}
                        >
                            <animateTransform attributeName="transform" type="rotate" dur="12s" repeatCount="indefinite"
                                values={`0 110 80;${k % 2 ? 6 : -6} 110 80;0 110 80`} />
                        </path>
                    ))}
                {kind === 2 && (
                    <g className="z-spin-slow" style={{ transformOrigin: "110px 80px" }}>
                        {Array.from({ length: 72 }).map((_, k) => {
                            const ang = (k / 72) * Math.PI * 2
                            const r1 = 18
                            const rr = 46 + (k % 4) * 8
                            return (
                                <line
                                    key={k}
                                    x1={r2(110 + Math.cos(ang) * r1)}
                                    y1={r2(80 + Math.sin(ang) * r1)}
                                    x2={r2(110 + Math.cos(ang) * rr)}
                                    y2={r2(80 + Math.sin(ang) * rr)}
                                    stroke={k % 3 ? a : b}
                                    strokeWidth="0.7"
                                    opacity={r2(0.25 + (k % 5) * 0.12)}
                                />
                            )
                        })}
                        <circle cx="110" cy="80" r="14" fill="#fff" />
                    </g>
                )}
            </svg>
        </motion.div>
    )
}
