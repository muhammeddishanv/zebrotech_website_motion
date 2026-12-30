import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin } from "lucide-react"
import { HexLines, WhiteButton } from "./ui"

export const contactInfo = {
    company: "Zybrotech Software Solutions",
    address: "HiLITE Business Park, State Highway 28, Palazhi, Pantheeramkavu, Kozhikode, Kerala 673014",
    email: "info@zybrotech.in",
    phones: ["+91 9497 8395 94", "+91 9745 0013 66"],
}

const usefulLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
]

const otherPages = [
    { name: "Our Process", href: "/services#process" },
    { name: "Our Team", href: "/about#team" },
]

/** Full-bleed "Let's Build With Us" band that closes every page */
export function BuildCTA() {
    return (
        <section className="z-cta-bg relative overflow-hidden">
            <HexLines />
            <div className="relative z-container flex flex-col items-center py-20 text-center md:py-36">
                <h2 className="font-display text-[3rem] leading-[0.98] min-[400px]:text-[3.4rem] tracking-[-0.03em] sm:text-7xl md:text-[7.5rem]">
                    <span className="z-text-cta block">Let&apos;s Build</span>{" "}
                    <span className="block text-white">With Us</span>
                </h2>
                <p className="mt-6 max-w-md text-[15px] md:mt-8 leading-relaxed text-white/85">
                    Ideas are easy; shipping is the hard part. Bring us yours and we&apos;ll turn it into
                    software that works, scales and lasts.
                </p>
                <WhiteButton href="/contact" className="mt-7 bg-white text-brand shadow-[0_10px_30px_-10px_rgba(15,23,42,0.4)] hover:bg-white/90">Get In Touch</WhiteButton>
            </div>
        </section>
    )
}

export function SiteFooter() {
    return (
        <footer className="border-t border-slate-200 bg-[#f5f8ff]">
            <div className="z-container grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-[1.5fr_0.6fr_0.7fr_1.1fr] md:gap-8 md:py-16">
                <div className="col-span-2 max-w-sm md:col-span-1">
                    <Image src="/zybrotech-logo.webp" alt="Zybrotech" width={220} height={40} className="h-9 w-auto" />
                    <p className="mt-6 text-[13px] leading-relaxed text-slate-700">
                        We design and engineer custom software, web platforms and mobile apps that help
                        growing businesses automate operations, serve customers better and scale with
                        confidence.
                    </p>
                </div>

                <div>
                    <h4 className="text-[13px] text-slate-900">Useful Links</h4>
                    <ul className="mt-4 space-y-1 md:mt-5 md:space-y-2">
                        {usefulLinks.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} className="inline-block py-1.5 text-[14px] text-slate-600 transition hover:text-brand md:text-[13px]">
                                    {l.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="text-[13px] text-slate-900">Other Pages</h4>
                    <ul className="mt-4 space-y-1 md:mt-5 md:space-y-2">
                        {otherPages.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} className="inline-block py-1.5 text-[14px] text-slate-600 transition hover:text-brand md:text-[13px]">
                                    {l.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="col-span-2 md:col-span-1">
                    <h4 className="text-[13px] text-slate-900">Contact Us</h4>
                    <ul className="mt-5 space-y-3 text-[13px] text-slate-700">
                        <li className="flex gap-2.5">
                            <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                            <a href={`mailto:${contactInfo.email}`} className="py-0.5 hover:text-brand">{contactInfo.email}</a>
                        </li>
                        <li className="flex gap-2.5">
                            <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                            <span className="flex flex-col">
                                {contactInfo.phones.map((p) => (
                                    <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="py-0.5 hover:text-brand">{p}</a>
                                ))}
                            </span>
                        </li>
                        <li className="flex gap-2.5">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                            <span className="leading-relaxed">{contactInfo.address}</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="z-container">
                <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 py-6 text-[12px] text-slate-500 sm:flex-row">
                    <p>© {new Date().getFullYear()} Zybrotech Software Solutions. All rights reserved.</p>
                    <p>Kozhikode, Kerala</p>
                </div>
            </div>
        </footer>
    )
}
