import { Metadata } from "next"
import { ServicesHero, ServicesList, WorkProcess } from "@/components/site/services"
import { BuildCTA, SiteFooter } from "@/components/site/footer"

export const metadata: Metadata = {
    title: "Services | Zybrotech",
    description: "Custom software, web and mobile app development, UI/UX design, e-commerce and cloud support from Zybrotech.",
}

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
