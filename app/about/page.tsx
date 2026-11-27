import { Metadata } from "next"
import { AboutHero, Principles, Mission, InvestedInGrowth, TeamGrid } from "@/components/site/about"
import { BuildCTA, SiteFooter } from "@/components/site/footer"

export const metadata: Metadata = {
    title: "About Us | Zybrotech",
    description: "Learn more about Zybrotech, our principles, our mission and the team building software for growing businesses.",
}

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
