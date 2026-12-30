const BASE = "https://www.zybrotech.in"

const data = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "LocalBusiness",
            "@id": `${BASE}/#business`,
            name: "Zybrotech Software Solutions",
            alternateName: "Zybrotech",
            url: `${BASE}/`,
            logo: `${BASE}/logo.webp`,
            image: `${BASE}/logo.webp`,
            description:
                "Software company in Kozhikode, Kerala offering website development, web app development, e-commerce website development, mobile apps and custom software.",
            email: "info@zybrotech.in",
            telephone: ["+919497839594", "+919745001366"],
            address: {
                "@type": "PostalAddress",
                streetAddress: "HiLITE Business Park, State Highway 28, Palazhi, Pantheeramkavu",
                addressLocality: "Kozhikode",
                addressRegion: "Kerala",
                postalCode: "673014",
                addressCountry: "IN",
            },
            knowsAbout: ["Website development", "Web app development", "E-commerce website development"],
            // When the profiles are live, add their real links:
            // sameAs: ["Google Business Profile link", "LinkedIn link", "Instagram link"],
        },
        {
            "@type": "WebSite",
            "@id": `${BASE}/#website`,
            name: "Zybrotech",
            url: `${BASE}/`,
            publisher: { "@id": `${BASE}/#business` },
        },
    ],
}

export function JsonLd() {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    )
}
