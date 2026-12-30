// Per-page metadata. Do not set a canonical in layout.tsx: every page would inherit it.
import type { Metadata } from "next"

const BASE = "https://www.zybrotech.in"

// Set explicitly because a page's own openGraph object replaces the layout's.
const ogImage = { url: `${BASE}/opengraph-image.png`, width: 1200, height: 630, alt: "Zybrotech Software Solutions, Kozhikode" }

export function pageMeta(path: string, title: string, description: string): Metadata {
    const url = `${BASE}${path}`
    return {
        metadataBase: new URL(BASE),
        title: { absolute: title },
        description,
        alternates: { canonical: url },
        openGraph: { type: "website", locale: "en_IN", siteName: "Zybrotech", url, title, description, images: [ogImage] },
        twitter: { card: "summary_large_image", title, description, images: [ogImage] },
    }
}

export const seo = {
    home: pageMeta(
        "/",
        "Web & App Development Company in Kozhikode | Zybrotech",
        "Zybrotech builds websites, web apps, online stores and custom software for growing businesses. Based at HiLITE Business Park, Kozhikode, Kerala."
    ),
    services: pageMeta(
        "/services",
        "Web, App & E-commerce Development Services | Zybrotech",
        "Website development, web apps, e-commerce stores, mobile apps and custom ERP or CRM software, designed, built and supported by our Kozhikode team."
    ),
    about: pageMeta(
        "/about",
        "About Zybrotech | Software Company in Kozhikode, Kerala",
        "Meet the developers and designers behind Zybrotech, a software company in Kozhikode, Kerala building web, mobile and business software."
    ),
    portfolio: pageMeta(
        "/portfolio",
        "Our Projects | Web, App & Software Work by Zybrotech",
        "See our work: restaurant POS, turf booking, dental clinic software, an LMS, a fashion e-commerce store and business dashboards."
    ),
    contact: pageMeta(
        "/contact",
        "Contact Zybrotech | Web Development Company in Calicut",
        "Tell us about your website, web app or online store. Call +91 94978 39594 or visit HiLITE Business Park, Palazhi, Kozhikode."
    ),
}
