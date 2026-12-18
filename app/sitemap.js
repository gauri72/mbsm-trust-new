import { PAGES, SITE_URL } from "./_shared/_components/siteContent"
import { ARTICLES } from "./lekh/_data/articles"
import { ALBUM_PAGES } from "./chitrasangraha/_data/albums"

// /sitemap.xml: the pages of the site, straight from the list in siteContent.js, then the articles and the albums' pages
export default function sitemap() {
    const pages = Object.values(PAGES).map((page) => ({
        url: `${SITE_URL}${page.href === "/" ? "" : page.href}`,
        changeFrequency: "monthly",
        priority: page.href === "/" ? 1 : 0.8,
    }))
    const articles = ARTICLES.map((article) => ({
        url: `${SITE_URL}${PAGES.lekh.href}/${article.id}`,
        lastModified: article.date,
        changeFrequency: "yearly",
        priority: 0.6,
    }))
    const albums = Object.keys(ALBUM_PAGES).map((album) => ({
        url: `${SITE_URL}${PAGES.chitrasangraha.href}/${album}`,
        changeFrequency: "weekly",
        priority: 0.6,
    }))
    return [...pages, ...articles, ...albums]
}
