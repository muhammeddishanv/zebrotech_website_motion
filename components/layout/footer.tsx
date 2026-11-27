import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin } from "lucide-react"

const contact = {
    address: "HiLITE Business Park, State Highway 28, Palazhi, Kozhikode, Pantheeramkavu, Kerala 673014",
    email: "info@zybrotech.in",
    phones: ["+91 9497 8395 94", "+91 9745 0013 66"],
}

const usefulLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
]

export function Footer() {
    return (
        <footer className="relative border-t border-white/5 bg-ink">
            <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.4fr]">
                <div className="max-w-sm">
                    <Image
                        src="/zybrotech-logo.webp"
                        alt="Zybrotech"
                        width={160}
                        height={42}
                        className="h-9 w-auto brightness-0 invert"
                    />
                    <p className="mt-6 leading-relaxed text-mute">
                        Zybrotech builds custom software, web platforms and mobile apps that help
                        businesses run better and grow faster, from first idea to launch and beyond.
                    </p>
                </div>

                <div>
                    <h4 className="font-display text-lg text-white">Useful Links</h4>
                    <ul className="mt-6 space-y-3">
                        {usefulLinks.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} className="text-mute transition hover:text-brand">
                                    {l.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="font-display text-lg text-white">Contact Us</h4>
                    <ul className="mt-6 space-y-4 text-mute">
                        <li className="flex gap-3">
                            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                            <a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a>
                        </li>
                        <li className="flex gap-3">
                            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                            <span className="flex flex-col">
                                {contact.phones.map((p) => (
                                    <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-white">{p}</a>
                                ))}
                            </span>
                        </li>
                        <li className="flex gap-3">
                            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                            <span>{contact.address}</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/5">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-mute sm:flex-row">
                    <p>© {new Date().getFullYear()} Zybrotech. All rights reserved.</p>
                    <p>Kozhikode, Kerala</p>
                </div>
            </div>
        </footer>
    )
}
