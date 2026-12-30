import { seo } from "@/lib/seo"
import { AboutHero, Principles, Mission, InvestedInGrowth, TeamGrid } from "@/components/site/about"
import { BuildCTA, SiteFooter } from "@/components/site/footer"

export const metadata = seo.about

export default function AboutPage() {
    return (
        <div className="relative min-h-screen bg-white">
            <AboutHero />
            <Principles />
            <Mission />
            <InvestedInGrowth />
            <TeamGrid />
            <BuildCTA />
            <SiteFooter />
        </div>
    )
}
