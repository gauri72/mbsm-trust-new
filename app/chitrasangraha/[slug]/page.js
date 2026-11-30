import { notFound } from "next/navigation"
import { SITE_NAME, shareCard } from "../../_shared/_components/siteContent"
import GalleryList from "../_components/GalleryList/GalleryList"
import { ALBUMS, getAlbum, headOf, itemsOf } from "../_data/albums"

// One page for each album, made when the site is built; any other address is a 404.
// The mantra, the breadcrumb artwork, the border, the gallery strip and the closing call-to-action are the shared
// frame in app/template.js: a page only adds its own content.
export const dynamicParams = false

export const generateStaticParams = () => ALBUMS.map((album) => ({ slug: album.slug }))

export async function generateMetadata({ params }) {
    const album = getAlbum((await params).slug)
    if (!album) return {}
    const title = `${album.title} — चित्रसंग्रह — ${SITE_NAME}`
    return {
        title,
        description: album.description,
        alternates: { canonical: `/chitrasangraha/${album.slug}` },
        openGraph: shareCard(title, album.description),
    }
}

export default async function AlbumPage({ params }) {
    const album = getAlbum((await params).slug)
    if (!album) notFound()
    return <GalleryList head={headOf(album)} items={itemsOf(album)} />
}
