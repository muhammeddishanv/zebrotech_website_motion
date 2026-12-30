"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { ChevronRight, Loader2, CheckCircle2 } from "lucide-react"
import { projects, services } from "./data"
import { contactInfo } from "./footer"
import { ProjectCard } from "./home"
import { ease } from "./ui"

/* ─────────────── Projects page ─────────────── */

export function ProjectsPage() {
    return (
        <section className="relative bg-white pb-20 pt-28 md:pb-28 md:pt-32">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_70%_at_50%_0%,rgba(66,133,236,0.14),transparent)]" />
            <div className="relative z-container">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease }}
                    className="mx-auto max-w-4xl text-center font-display text-[2rem] leading-[1.2] sm:text-[2.3rem] tracking-[-0.01em] text-slate-700 md:text-[3.3rem]"
                >
                    Websites, Apps and Software
                    {" "}<br />
                    We Have Built
                </motion.h1>

                <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-20 md:grid-cols-3 md:gap-y-14">
                    {projects.map((p, k) => (
                        <div key={p.slug} id={p.slug} className="scroll-mt-28">
                            <ProjectCard p={p} delay={(k % 3) * 0.1} priority={k === 0} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ─────────────── Contact page ─────────────── */

const interests = [...services.map((s) => s.title), "Something else"]

function ContactFormInner() {
    const params = useSearchParams()
    const [state, setState] = React.useState<"idle" | "loading" | "sent" | "error">("idle")
    const [form, setForm] = React.useState({
        name: "",
        phone: "",
        email: "",
        interest: interests[0],
        message: "",
    })

    React.useEffect(() => {
        const interest = params.get("interest")
        const project = params.get("project")
        setForm((f) => ({
            ...f,
            interest: interest && interests.includes(interest) ? interest : f.interest,
            message: project ? `I'd like to know more about ${project}.` : f.message,
        }))
    }, [params])

    const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        setForm((f) => ({ ...f, [k]: e.target.value }))

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault()
        setState("loading")
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, budget: "" }),
            })
            if (!res.ok) throw new Error("Request failed")
            setState("sent")
            // Google Tag Manager: use a Custom Event trigger named "contact_form_submit"
            const w = window as Window & { dataLayer?: unknown[] }
            w.dataLayer = w.dataLayer || []
            w.dataLayer.push({ event: "contact_form_submit", interest: form.interest })
            setForm({ name: "", phone: "", email: "", interest: interests[0], message: "" })
        } catch {
            setState("error")
        }
    }

    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <input required className="z-input" autoComplete="name" placeholder="Name" value={form.name} onChange={update("name")} />
            <input className="z-input" placeholder="Phone Number" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={update("phone")} />
            <input required className="z-input" placeholder="Email" type="email" inputMode="email" autoComplete="email" value={form.email} onChange={update("email")} />
            <select className="z-input appearance-none" value={form.interest} onChange={update("interest")} aria-label="Subject">
                {interests.map((i) => (
                    <option key={i} value={i} className="bg-white">{i}</option>
                ))}
            </select>
            <textarea required className="z-input min-h-[150px] resize-y" placeholder="Message" value={form.message} onChange={update("message")} />

            <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                    type="submit"
                    disabled={state === "loading"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3.5 text-[14px] font-medium text-white transition sm:w-auto hover:bg-[#3a76d6] disabled:opacity-60"
                >
                    {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    Send message
                    <ChevronRight className="h-4 w-4" />
                </button>
                {state === "sent" && (
                    <span className="flex items-center gap-2 text-[13px] text-emerald-600">
                        <CheckCircle2 className="h-4 w-4" /> Thanks! We&apos;ll get back to you shortly.
                    </span>
                )}
                {state === "error" && (
                    <span className="text-[13px] text-red-600">
                        Something went wrong. Please email us at {contactInfo.email}.
                    </span>
                )}
            </div>
        </form>
    )
}

export function ContactSection() {
    return (
        <section className="bg-white pb-20 pt-28 md:pb-28 md:pt-36">
            <div className="z-container grid gap-12 lg:grid-cols-2 lg:gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease }}
                    className="lg:pr-6"
                >
                    <h1 className="font-display text-[2.4rem] leading-[1.15] text-slate-900 md:text-[2.9rem]">
                        Contact Zybrotech
                        {" "}<br />
                        in Kozhikode
                    </h1>
                    <p className="mt-8 text-[13px] text-slate-900 md:mt-12">{contactInfo.company}</p>
                    <p className="mt-1 max-w-md text-[14px] leading-relaxed text-slate-600">{contactInfo.address}</p>

                    <div className="mt-10 overflow-hidden rounded-[3px] bg-slate-100">
                        <iframe
                            title="Zybrotech location"
                            src="https://maps.google.com/maps?q=HiLITE%20Business%20Park%2C%20Kozhikode&z=14&output=embed"
                            className="h-[220px] w-full border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-6 min-[420px]:grid-cols-2 md:mt-10">
                        <div className="border-l border-slate-200 pl-3">
                            <p className="text-[14px] text-slate-900">General</p>
                            {contactInfo.phones.map((p) => (
                                <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block py-1 text-[14px] text-slate-600 hover:text-brand">{p}</a>
                            ))}
                        </div>
                        <div className="border-l border-slate-200 pl-3">
                            <p className="text-[14px] text-slate-900">Support</p>
                            <a href={`mailto:${contactInfo.email}`} className="block py-1 text-[14px] text-slate-600 hover:text-brand">{contactInfo.email}</a>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.1, ease }}
                    className="lg:pt-[150px]"
                >
                    <React.Suspense fallback={<div className="h-[420px]" />}>
                        <ContactFormInner />
                    </React.Suspense>
                </motion.div>
            </div>
        </section>
    )
}
