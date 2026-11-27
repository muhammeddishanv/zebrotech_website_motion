"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

export const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/portfolio" },
]

export function SiteNavbar() {
    const pathname = usePathname()
    const [open, setOpen] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)

    React.useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    React.useEffect(() => setOpen(false), [pathname])

    // Lock page scroll and allow Escape to close while the mobile menu is open
    React.useEffect(() => {
        if (!open) return
        const prev = document.body.style.overflow
        document.body.style.overflow = "hidden"
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
        window.addEventListener("keydown", onKey)
        return () => {
            document.body.style.overflow = prev
            window.removeEventListener("keydown", onKey)
        }
    }, [open])

    const isActive = (href: string) => (href === "/" ? pathname === "/" : !!pathname?.startsWith(href))
    const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white"

    return (
        <>
        <a
            href="#main-content"
            className="sr-only z-[200] rounded-md bg-brand px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
            Skip to content
        </a>
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-[100] border-b transition-[background-color,border-color] duration-300",
                scrolled || open ? "border-slate-200/80 bg-white/80 shadow-[0_1px_12px_rgba(15,23,42,0.04)] backdrop-blur-xl" : "border-transparent bg-transparent"
            )}
        >
            <nav className="z-container flex h-[60px] items-center justify-between">
                <Link href="/" className={cn("flex items-center rounded-sm", focusRing)} aria-label="Zybrotech home">
                    <Image
                        src="/zybrotech-logo.webp"
                        alt="Zybrotech"
                        width={177}
                        height={32}
                        className="h-[26px] w-auto object-contain"
                        priority
                    />
                </Link>

                <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
                    {navLinks.map((l) => {
                        const active = isActive(l.href)
                        return (
                            <li key={l.href}>
                                <Link
                                    href={l.href}
                                    aria-current={active ? "page" : undefined}
                                    className={cn(
                                        "relative block rounded-md px-3 py-2 text-[13px] transition-colors",
                                        focusRing,
                                        active ? "text-slate-900" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                                    )}
                                >
                                    {l.name}
                                    {active && (
                                        <motion.span
                                            layoutId="nav-active"
                                            className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-brand to-transparent"
                                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                        />
                                    )}
                                </Link>
                            </li>
                        )
                    })}
                </ul>

                <Link
                    href="/contact"
                    className={cn("hidden rounded-[6px] bg-brand px-4 py-2 text-[13px] font-medium text-white shadow-[0_8px_28px_-10px_rgba(66,133,236,0.8)] transition hover:-translate-y-px hover:bg-[#3a76d6] md:inline-flex", focusRing)}
                >
                    Get in touch
                </Link>

                <button
                    type="button"
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    onClick={() => setOpen((v) => !v)}
                    className={cn("flex h-10 w-10 items-center justify-center rounded-[6px] border border-slate-200 text-slate-900 transition hover:bg-slate-100 md:hidden", focusRing)}
                >
                    {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden bg-white/95 backdrop-blur-xl md:hidden"
                    >
                        <ul className="z-container flex flex-col gap-1 py-5">
                            {navLinks.map((l) => (
                                <li key={l.href}>
                                    <Link
                                        href={l.href}
                                        aria-current={isActive(l.href) ? "page" : undefined}
                                        className={cn(
                                            "flex items-center justify-between rounded-[6px] px-3 py-3 text-base transition-colors",
                                            focusRing,
                                            isActive(l.href) ? "bg-slate-100 text-slate-900" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                                        )}
                                    >
                                        {l.name}
                                        {isActive(l.href) && <span className="h-1.5 w-1.5 rounded-full bg-brand" />}
                                    </Link>
                                </li>
                            ))}
                            <li className="pt-3">
                                <Link href="/contact" className={cn("block rounded-[6px] bg-brand px-3 py-3 text-center font-medium text-white", focusRing)}>
                                    Get in touch
                                </Link>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
        </>
    )
}
