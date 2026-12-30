import {
    HomeHero, IntroStats, Solutions, FeaturedProduct, EngineeringScale,
    Capabilities, ProjectsPreview, IndustriesGrid, Testimonials,
} from "@/components/site/home"
import { BuildCTA, SiteFooter } from "@/components/site/footer"
import { seo } from "@/lib/seo"

export const metadata = seo.home

export default function Home() {
    return (
        <div className="relative min-h-screen bg-white">
            <HomeHero />
            <IntroStats />
            <Solutions />
            <FeaturedProduct />
            <EngineeringScale />
            <Capabilities />
            <ProjectsPreview />
            <IndustriesGrid />
            <Testimonials />
            <BuildCTA />
            <SiteFooter />
        </div>
    )
}
