import { seo } from "@/lib/seo"
import { ServicesHero, ServicesList, WorkProcess } from "@/components/site/services"
import { BuildCTA, SiteFooter } from "@/components/site/footer"

export const metadata = seo.services

export default function ServicesPage() {
    return (
        <div className="relative min-h-screen bg-white">
            <ServicesHero />
            <ServicesList />
            <WorkProcess />
            <BuildCTA />
            <SiteFooter />
        </div>
    )
}
