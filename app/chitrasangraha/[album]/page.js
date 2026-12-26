import { notFound } from "next/navigation"
import { pageTitle, shareCard } from "../../_shared/_components/siteContent"
import AlbumPage from "../_components/AlbumPage/AlbumPage"
import { ALBUM_PAGES } from "../_data/albums"
import { galleryItems } from "../_data/categories"

// An album's own page (/chitrasangraha/<album>), for each album in albums.js; any other address is a 404. The
// address may open one item (?chitra=<album>/<file>): a shared link; AlbumPage checks it.
// The mantra, the breadcrumb artwork, the border, the gallery strip and the closing call-to-action are the shared
// frame in app/template.js: a page only adds its own content.
export const dynamicParams = false

export const generateStaticParams = () => Object.keys(ALBUM_PAGES).map((album) => ({ album }))

export async function generateMetadata({ params, searchParams }) {
    const { album } = await params
    const page = ALBUM_PAGES[album]
    if (!page) return {}
    const { divas } = await searchParams
    const share = page.shares[divas - 1] ?? page.shareImage ?? page.shareBanner ?? page.shares.at(-1)
    const title = `${page.label} — ${pageTitle("chitrasangraha")}`
    return {
        title,
        description: page.description,
        alternates: { canonical: `/chitrasangraha/${album}` },
        openGraph: { ...shareCard(title, page.description), images: [share] },
        twitter: { card: "summary_large_image", images: [share.url] },
    }
}

const DAY = 24 * 60 * 60 * 1000

// the parts of the page, in order: what came before the event, then each of its days that has something; each with
// its photos, videos, newspaper items and live streams, oldest first, and its highlights (their photos as items)
function content(page, items) {
    const { start, before, names } = page.days
    const dayOf = (iso) => Math.min(Math.round((Date.parse(iso) - Date.parse(start)) / DAY), names.length - 1)
    const live = page.live.map((stream) => ({
        type: "youtube",
        src: `https://www.youtube-nocookie.com/embed/${stream.id}`,
        watch: `https://www.youtube.com/watch?v=${stream.id}`,
        thumb: stream.thumb,
        heading: stream.heading ?? "कथेचे थेट प्रक्षेपण",
        detail: stream.detail ?? "",
        posterPosition: stream.posterPosition ?? "bottom",
        width: 1280,                                      // the thumbnail's size (YouTube's, 16:9)
        height: 720,
        title: page.eventLines.join(" "),
        date: stream.date,
    }))

    const parts = [{ key: "before", name: before, day: -1 }, ...names.map((name, day) => ({ key: `divas-${day + 1}`, name, day }))]
    return parts
        .map((part) => {
            const inPart = (item) => (part.day === -1 ? dayOf(item.date) < 0 : dayOf(item.date) === part.day)
            const own = items.filter(inPart)
            const date = part.day === -1 ? null : new Date(Date.parse(start) + part.day * DAY).toISOString().slice(0, 10)
            const photos = own.filter((item) => item.type === "photo")
            const photoOrder = page.photoOrder?.[date]
            if (photoOrder) {
                const ranks = new Map(photoOrder.map((file, index) => [file, index]))
                photos.sort((a, b) => {
                    const id = (item) => item.src.slice(item.src.lastIndexOf("/") + 1).replace(/\.webp$/, "")
                    return (ranks.get(id(a)) ?? Infinity) - (ranks.get(id(b)) ?? Infinity)
                })
            }
            return {
                key: part.key,
                name: part.name,
                date,
                photos,
                videos: own.filter((item) => item.type === "video"),
                news: own.filter((item) => item.type === "press"),
                live: live.filter(inPart).map((stream) => ({ ...stream, label: `${part.name}: ${stream.heading}. ${stream.detail}` })),
                closing: page.closing?.date === date ? page.closing : null,
                highlights: page.highlights.filter(inPart).map((highlight) => ({
                    ...highlight,
                    photos: highlight.photos.map((file) => {
                        const item = items.find((one) => one.src.endsWith(`/${file}.webp`))
                        if (!item) throw new Error(`Album page: no photo "${file}" for a highlight`)
                        return item
                    }),
                })),
            }
        })
        .filter((part) => part.photos.length + part.videos.length + part.news.length + part.live.length > 0)
}

export default async function AlbumRoute({ params, searchParams }) {
    const { album } = await params
    const page = ALBUM_PAGES[album]
    if (!page) notFound()
    const { chitra } = await searchParams
    const items = galleryItems()
        .filter((item) => item.album === album)
        .sort((a, b) => a.date.localeCompare(b.date))
    return <AlbumPage album={album} page={page} parts={content(page, items)} initial={chitra} />
}
