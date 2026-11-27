import { Metadata } from "next"
import { ContactSection } from "@/components/site/projects-contact"
import { BuildCTA, SiteFooter } from "@/components/site/footer"

export const metadata: Metadata = {
    title: "Contact | Zybrotech",
    description: "Talk to Zybrotech about your next web, mobile or custom software project.",
}

export default function ContactPage() {
    return (
        <div className="relative min-h-screen bg-white">
            <ContactSection />
            <BuildCTA />
            <SiteFooter />
        </div>
    )
}
