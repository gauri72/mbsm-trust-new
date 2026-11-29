import { pageMetadata } from "../_shared/_components/siteContent"
import GalleryList from "./_components/GalleryList/GalleryList"

// The mantra, the breadcrumb artwork, the border, the gallery strip and the closing call-to-action are the shared
// frame in app/template.js: a page only adds its own content.
export const metadata = pageMetadata("chitrasangraha", "मंगल भक्त सेवा मंडळाच्या सेवाकार्याचे फोटो, व्हिडिओ आणि वृत्तपत्रातील बातम्या.")

export default function ChitrasangrahaPage() {
    return <GalleryList />
}
