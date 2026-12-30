import { seo } from "@/lib/seo"
import { ContactSection } from "@/components/site/projects-contact"
import { BuildCTA, SiteFooter } from "@/components/site/footer"

export const metadata = seo.contact

export default function ContactPage() {
    return (
        <div className="relative min-h-screen bg-white">
            <ContactSection />
            <BuildCTA />
            <SiteFooter />
        </div>
    )
}
