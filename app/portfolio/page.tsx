import { Metadata } from "next"
import { ProjectsPage } from "@/components/site/projects-contact"
import { BuildCTA, SiteFooter } from "@/components/site/footer"

export const metadata: Metadata = {
    title: "Projects | Zybrotech",
    description: "Restaurant, healthcare, education, retail and sports software built by Zybrotech.",
}

export default function PortfolioPage() {
    return (
        <div className="relative min-h-screen bg-white">
            <ProjectsPage />
            <BuildCTA />
            <SiteFooter />
        </div>
    )
}
