import { pageMetadata } from "../_shared/_components/siteContent"
import GalleryList from "./_components/GalleryList/GalleryList"
import { galleryItems } from "./_data/categories"
import { ALBUM_PAGES } from "./_data/albums"

// The gallery: every photo, video and newspaper clipping on one page, an event a tile. The address may open one item
// (?chitra=…): a shared link; GalleryList checks it.
// The mantra, the breadcrumb artwork, the border, the gallery strip and the closing call-to-action are the shared
// frame in app/template.js: a page only adds its own content.
const galleryMetadata = pageMetadata("chitrasangraha", "मंगल भक्त सेवा मंडळाच्या सेवाकार्याचे, उत्सवांचे आणि सोहळ्यांचे फोटो, व्हिडिओ आणि वृत्तपत्रातील बातम्या.")
const preview = ALBUM_PAGES["datta-janmotsav"].shareBanner

export const metadata = {
    ...galleryMetadata,
    openGraph: { ...galleryMetadata.openGraph, images: [preview] },
    twitter: { card: "summary_large_image", images: [preview.url] },
}

export default async function ChitrasangrahaPage({ searchParams }) {
    const { chitra } = await searchParams
    return <GalleryList items={galleryItems()} initial={{ chitra }} />
}
