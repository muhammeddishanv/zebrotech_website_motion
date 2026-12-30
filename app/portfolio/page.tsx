import { seo } from "@/lib/seo"
import { ProjectsPage } from "@/components/site/projects-contact"
import { BuildCTA, SiteFooter } from "@/components/site/footer"

export const metadata = seo.portfolio

export default function PortfolioPage() {
    return (
        <div className="relative min-h-screen bg-white">
            <ProjectsPage />
            <BuildCTA />
            <SiteFooter />
        </div>
    )
}
