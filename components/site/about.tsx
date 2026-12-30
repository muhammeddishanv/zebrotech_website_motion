"use client"

import * as React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Compass, Handshake, Sprout } from "lucide-react"
import { team } from "./data"
import { Reveal, SectionTitle, WhiteButton, ease } from "./ui"

export function AboutHero() {
    return (
        <section className="z-glow-about relative flex min-h-[560px] items-center overflow-hidden pt-24 md:min-h-[720px]">
            <div className="z-container">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease }}
                    className="font-display text-[2.6rem] leading-[1.1] tracking-[-0.02em] text-slate-900 md:text-[4.2rem]"
                >
                    About Zybrotech, a Software Company in Kozhikode
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.15, ease }}
                    className="mt-7 max-w-[820px] text-[15px] leading-[1.8] text-slate-700"
                >
                    We are a software development company from Kozhikode, Kerala, committed to building
                    reliable, well-crafted digital products. From product strategy and design to web,
                    mobile and cloud engineering, we help startups and growing businesses turn ideas into
                    software that does real work, every day.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.25, ease }}
                    className="mt-7"
                >
                    <WhiteButton href="#team" className="px-3 py-1.5 text-[12px]">See who we are</WhiteButton>
                </motion.div>
            </div>
        </section>
    )
}

const principles = [
    { title: ["Outcomes", "Over Output"], text: "Success is measured by what works in production and delivers real value to your business." },
    { title: ["Systems,", "Not Shortcuts"], text: "We build software designed for scale, change and long-term reliability, not quick patches." },
    { title: ["Clarity", "Before Code"], text: "We define the real problem, constraints and success criteria before building anything." },
]

const pillars = [
    { title: ["Built To", "Last"], text: "Clean architecture, tested code and documentation that make your product easy to grow and maintain." },
    { title: ["Partners Over", "Vendors"], text: "We work as an extension of your team, sharing context, decisions and accountability from day one." },
]

export function Principles() {
    return (
        <section className="bg-white pb-10 pt-14 md:pt-20">
            <div className="z-container">
                <div className="grid gap-4 md:grid-cols-3">
                    {principles.map((p, k) => (
                        <Reveal key={p.title.join()} delay={k * 0.1}>
                            <div className="z-navy-card relative h-full overflow-hidden rounded-lg p-6 md:min-h-[300px] md:p-7">
                                <div className="pointer-events-none absolute -bottom-16 -right-10 h-48 w-48 rounded-full bg-[#3f6fd8]/20 blur-3xl" />
                                <h3 className="font-display text-[1.8rem] leading-[1.08] md:text-[2.1rem] tracking-[-0.02em] text-white">
                                    {p.title[0]}
                                    {" "}<br />
                                    {p.title[1]}
                                </h3>
                                <p className="mt-5 max-w-[240px] text-[13.5px] leading-relaxed text-white/80">{p.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <div className="mx-auto mt-4 grid max-w-[820px] gap-4 md:grid-cols-2">
                    {pillars.map((p, k) => (
                        <Reveal key={p.title.join()} delay={k * 0.1}>
                            <div className="z-navy-card h-full rounded-lg p-6 md:min-h-[240px] md:p-8">
                                <h3 className="font-display text-[1.9rem] leading-[1.08] md:text-[2.4rem] tracking-[-0.02em] text-white">
                                    {p.title[0]}
                                    {" "}<br />
                                    {p.title[1]}
                                </h3>
                                <p className="mt-5 max-w-[260px] text-[15px] leading-relaxed text-white/80">{p.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}

export function Mission() {
    return (
        <section className="bg-white py-16 md:py-24">
            <div className="z-container grid items-center gap-12 md:grid-cols-[1fr_1fr]">
                <Reveal>
                    <span className="inline-block rounded-[3px] bg-brand/10 px-2.5 py-1 text-[11px] text-brand">Our Mission</span>
                    <h3 className="mt-5 font-display text-2xl leading-snug text-brand md:text-[1.9rem]">
                        Empowering Businesses Through
                        {" "}<br />
                        Purposeful Technology
                    </h3>
                    <p className="mt-5 max-w-md text-[14px] leading-[1.8] text-slate-600">
                        We exist to make dependable software accessible to growing businesses: products that
                        simplify daily operations, delight customers and create lasting value for the teams
                        and communities that use them.
                    </p>
                </Reveal>
                <Reveal delay={0.1}>
                    <div className="grid grid-cols-[1.6fr_1fr] gap-2 rounded-lg border border-slate-200 bg-white p-2">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
                            <Image src="/customer_story_1.png" alt="Working with clients" fill sizes="400px" className="object-cover" />
                        </div>
                        <div className="flex items-start rounded-[6px] bg-[#f5f8ff] p-4 font-display text-[18px] leading-tight tracking-wide text-slate-600">
                            PARTNER
                            {" "}<br />
                            WITH
                            {" "}<br />
                            CLIENTS
                        </div>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
                            <Image src="/software_story_1.png" alt="Zybrotech team" fill sizes="400px" className="object-cover" />
                        </div>
                        <div className="grid grid-cols-2 gap-1 rounded-[6px] bg-[#0d2a2e] p-2">
                            <span className="rounded-full bg-[#4de39a]" />
                            <span className="rounded-full bg-[#7ee0e0]" />
                            <span className="rounded-r-full bg-[#4de39a]" />
                            <span className="rounded-tl-full bg-[#6c4ce0]" />
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}

const growth = [
    { icon: Compass, title: ["Market Driven", "Approach"], text: "We study your industry and users to build products that exceed real market needs." },
    { icon: Handshake, title: ["Selective", "Partnerships"], text: "We take on projects where we can make a real difference and commit to them fully." },
    { icon: Sprout, title: ["Young &", "Hungry"], text: "A fresh perspective and boundless energy that keep us learning and shipping fast." },
]

export function InvestedInGrowth() {
    return (
        <section className="bg-white py-14 md:py-20">
            <div className="z-container">
                <div className="grid items-center gap-10 md:grid-cols-[300px_1fr]">
                    <Reveal>
                        <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-2">
                            <div className="grid grid-cols-[1.6fr_1fr] gap-2">
                                <div className="rounded-[6px] bg-[#f5f8ff] p-3">
                                    <p className="text-[9px] text-slate-500">Monthly users</p>
                                    <div className="mt-3 flex h-16 items-end gap-1.5">
                                        {[60, 85, 45, 100, 55, 40, 70, 30, 90].map((h, k) => (
                                            <span key={k} className="w-2 rounded-[3px] bg-[#7c6cf0]" style={{ height: `${h}%` }} />
                                        ))}
                                    </div>
                                    <div className="mt-3 flex justify-between text-[10px] text-slate-500">
                                        <span>5.2k</span>
                                        <span>194</span>
                                        <span>+24%</span>
                                    </div>
                                </div>
                                <div className="relative overflow-hidden rounded-[6px]">
                                    <Image src="/brand_showcase.png" alt="" fill sizes="120px" className="object-cover" />
                                </div>
                            </div>
                            <div className="relative aspect-[2.2/1] overflow-hidden rounded-[6px]">
                                <Image src="/software_showcase.png" alt="" fill sizes="300px" className="object-cover" />
                            </div>
                        </div>
                    </Reveal>
                    <SectionTitle className="text-4xl md:text-[4.3rem] md:leading-[1.05]">
                        We&apos;re invested in
                        {" "}<br />
                        helping you grow
                    </SectionTitle>
                </div>

                <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-10">
                    {growth.map((g, k) => (
                        <Reveal key={g.title.join()} delay={k * 0.1}>
                            <g.icon className="h-6 w-6 text-slate-900" strokeWidth={1.5} />
                            <h4 className="mt-3 font-display text-[1.6rem] leading-tight text-brand">
                                {g.title[0]} {g.title[1]}
                            </h4>
                            <p className="mt-3 max-w-[260px] text-[13px] leading-relaxed text-slate-500">{g.text}</p>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}

export function TeamGrid() {
    return (
        <section id="team" className="scroll-mt-24 bg-[#f5f8ff] py-16 md:py-24">
            <div className="z-container">
                <SectionTitle>Meet Our Team</SectionTitle>
                <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
                    {team.map((m, k) => (
                        <Reveal key={m.name} delay={k * 0.08}>
                            <div className="group rounded-lg border border-slate-200 bg-white p-1.5 transition hover:border-brand/50">
                                <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-[radial-gradient(90%_80%_at_50%_10%,#1d4f96_0%,#0d2650_55%,#06122a_100%)]">
                                    <Image
                                        src={m.image}
                                        alt={m.name}
                                        fill
                                        sizes="(min-width:1024px) 20vw, 50vw"
                                        className="object-cover object-top opacity-90 mix-blend-luminosity transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100 group-hover:mix-blend-normal"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#061024] via-[#061024]/60 to-transparent" />
                                    <div className="absolute bottom-3 left-3 right-3">
                                        <p className="font-display text-[15px] text-white">{m.name}</p>
                                        <p className="text-[12px] text-white/80">{m.role}</p>
                                    </div>
                                    <div className="absolute bottom-3 right-3 opacity-60">
                                        <Image src="/logo.webp" alt="" width={18} height={20} className="h-5 w-auto grayscale brightness-200" />
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
