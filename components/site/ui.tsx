"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({
    children,
    delay = 0,
    y = 28,
    className,
}: {
    children: React.ReactNode
    delay?: number
    y?: number
    className?: string
}) {
    const reduce = useReducedMotion()
    return (
        <motion.div
            initial={reduce ? false : { opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay, ease }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

/** Small white pill/box button used across the site ("Get in Touch", "Know More", "View All") */
export function WhiteButton({
    href,
    children,
    className,
}: {
    href: string
    children: React.ReactNode
    className?: string
}) {
    return (
        <Link
            href={href}
            className={cn(
                "inline-flex items-center justify-center rounded-[6px] bg-brand min-h-10 px-5 py-2.5 text-[13px] font-medium text-white shadow-[0_8px_28px_-10px_rgba(66,133,236,0.8)] transition hover:-translate-y-px hover:bg-[#3a76d6] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white",
                className
            )}
        >
            {children}
        </Link>
    )
}

export function BlueButton({
    href,
    children,
    className,
}: {
    href: string
    children: React.ReactNode
    className?: string
}) {
    return (
        <Link
            href={href}
            className={cn(
                "inline-flex items-center justify-center rounded-[6px] bg-brand min-h-10 px-5 py-2.5 text-[13px] font-medium text-white shadow-[0_8px_28px_-10px_rgba(66,133,236,0.8)] transition hover:-translate-y-px hover:bg-[#3a76d6] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white",
                className
            )}
        >
            {children}
        </Link>
    )
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link href={href} className="group inline-flex items-center gap-2 rounded-sm text-sm font-medium text-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            {children}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
    )
}

export function SectionTitle({
    children,
    className,
    center,
}: {
    children: React.ReactNode
    className?: string
    center?: boolean
}) {
    return (
        <Reveal>
            <h2
                className={cn(
                    "font-display text-3xl leading-[1.15] tracking-[-0.01em] text-slate-900 md:text-[2.6rem]",
                    center && "text-center",
                    className
                )}
            >
                {children}
            </h2>
        </Reveal>
    )
}

/** Faint, oversized hexagon outlines used behind the hero and CTA bands */
export function HexLines({ className }: { className?: string }) {
    return (
        <svg
            aria-hidden
            className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
            viewBox="0 0 1440 800"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
        >
            <g stroke="rgba(66,133,236,0.14)" strokeWidth="1.2">
                <path d="M520 -40 L920 -40 L1120 320 L920 680 L520 680 L320 320 Z" />
                <path d="M120 120 L380 120 L510 360 L380 600 L120 600 L-10 360 Z" />
                <path d="M1060 120 L1320 120 L1450 360 L1320 600 L1060 600 L930 360 Z" />
            </g>
            <g stroke="rgba(66,133,236,0.08)" strokeWidth="1">
                <path d="M600 60 L840 60 L960 320 L840 580 L600 580 L480 320 Z" />
            </g>
        </svg>
    )
}

/** Simple cube glyph used on the solution tiles */
export function CubeIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 48 48" className={className} fill="none">
            <path d="M24 4 42 14v20L24 44 6 34V14L24 4Z" fill="white" />
            <path d="M24 24 42 14M24 24 6 14M24 24v20" stroke="#1a8fd6" strokeWidth="3" strokeLinejoin="round" />
        </svg>
    )
}
