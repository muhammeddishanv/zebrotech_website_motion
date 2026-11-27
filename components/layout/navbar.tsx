"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from "next/navigation"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/portfolio" },
]

export function Navbar() {
    const pathname = usePathname()
    const [isOpen, setIsOpen] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)

    React.useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10)
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    React.useEffect(() => setIsOpen(false), [pathname])

    return (
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-100 transition-all duration-300",
                scrolled ? "bg-ink/80 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
            )}
        >
            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
                <Link href="/" className="flex items-center">
                    <Image
                        src="/zybrotech-logo.webp"
                        alt="Zybrotech"
                        width={150}
                        height={40}
                        className="h-8 w-auto object-contain brightness-0 invert"
                        priority
                    />
                </Link>

                <ul className="hidden items-center gap-10 lg:flex">
                    {navLinks.map((link) => {
                        const active = pathname === link.href
                        return (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={cn(
                                        "relative text-[15px] transition-colors",
                                        active ? "text-white" : "text-mute hover:text-white"
                                    )}
                                >
                                    {link.name}
                                    {active && (
                                        <motion.span
                                            layoutId="nav-underline"
                                            className="absolute -bottom-2 left-0 right-0 h-px bg-brand"
                                        />
                                    )}
                                </Link>
                            </li>
                        )
                    })}
                </ul>

                <Link
                    href="/contact"
                    className="hidden items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition hover:bg-brand-dark lg:inline-flex"
                >
                    Get in touch
                    <ArrowUpRight className="h-4 w-4" />
                </Link>

                <button
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    onClick={() => setIsOpen((v) => !v)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
                >
                    {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden border-t border-white/5 bg-ink/95 backdrop-blur-xl lg:hidden"
                    >
                        <ul className="flex flex-col gap-1 px-6 py-6">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={cn(
                                            "block rounded-xl px-4 py-3 text-lg",
                                            pathname === link.href ? "bg-white/5 text-white" : "text-mute"
                                        )}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                            <li className="pt-4">
                                <Link
                                    href="/contact"
                                    className="flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 font-medium text-white"
                                >
                                    Get in touch <ArrowUpRight className="h-4 w-4" />
                                </Link>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
