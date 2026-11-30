import { pageMetadata } from "../_shared/_components/siteContent"
import AlbumList from "./_components/AlbumList/AlbumList"
import { filters, summaries } from "./_data/albums"

// The albums; each opens its own page (/chitrasangraha/<slug>).
// The mantra, the breadcrumb artwork, the border, the gallery strip and the closing call-to-action are the shared
// frame in app/template.js: a page only adds its own content.
export const metadata = pageMetadata("chitrasangraha", "मंगल भक्त सेवा मंडळाच्या सेवाकार्याचे फोटो, व्हिडिओ आणि वृत्तपत्रातील बातम्या.")

export default function ChitrasangrahaPage() {
    return <AlbumList albums={summaries()} filters={filters()} />
}
