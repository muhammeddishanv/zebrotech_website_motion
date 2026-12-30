// Add each new page here only when it is live.
import type { MetadataRoute } from "next"

const BASE = "https://www.zybrotech.in"
const paths = ["", "/services", "/portfolio", "/about", "/contact"]

export default function sitemap(): MetadataRoute.Sitemap {
    return paths.map((path) => ({ url: `${BASE}${path || "/"}` }))
}
