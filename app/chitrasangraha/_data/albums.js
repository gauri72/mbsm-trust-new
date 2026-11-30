import { PAGES } from "../../_shared/_components/siteContent"
import { GALLERY } from "./gallery"

/* =============================================================================
   Chitrasangraha: the albums, after the old site's gallery (https://mbsmtrust.org/our-gallery), with its addresses
   (/chitrasangraha/<slug>); the tricycle distribution, held on Durgashtami, is an album of its own. Each album
   gathers the gallery items (gallery.js) whose `album` is its `album`; its files sit in the folder named after its
   slug (public/assets/media/chitrasangraha/<slug>/). The listing page sorts the albums by `category` (the site's
   Prakalpa and Utsav pages).
   slug: the address; title: the album's name; cover: its listing picture (albums/: two from the old site, the
   tricycle one cut from its banner);
   description: one line on the listing card; intro: the paragraphs at the top of its page.
   Server code only (the pages hand the components what they need).
   ========================================================================== */

export const CATEGORIES = [
    { key: "prakalpa", label: PAGES.prakalpa.label, icon: PAGES.prakalpa.icon },
    { key: "utsav", label: PAGES.utsav.label, icon: PAGES.utsav.icon },
]

export const ALBUMS = [
    {
        slug: "school-kit-distribution",
        category: "prakalpa",
        title: "शालेय साहित्य वाटप",
        album: "शालेय साहित्य वाटप",
        cover: "/assets/media/chitrasangraha/albums/school-kit-distribution.webp",
        description: "गरजू मुलांना वह्या, दप्तरे, गणवेश आणि शालेय साहित्य.",
        intro: [
            "शैक्षणिक सेवाकार्यांतर्गत मंगल भक्त सेवा मंडळ गरजू कुटुंबांतील मुलांना वह्या, दप्तरे, गणवेश आणि शालेय साहित्य देते.",
            "आपण ज्या समाजात राहतो, त्या समाजाचे आपण काही देणे लागतो; याच कर्तव्यभावनेतून आम्ही समाजासाठी कार्य करतो.",
        ],
    },
    {
        slug: "tricycle-distribution",
        category: "prakalpa",
        title: "तीनचाकी सायकल वाटप",
        album: "तीनचाकी सायकल वाटप",
        cover: "/assets/media/chitrasangraha/albums/tricycle-distribution.webp",
        description: "दिव्यांग गरजू व्यक्तींना तीनचाकी सायकल वाटप.",
        intro: [
            "सोमवार दि. १९ ऑक्टोबर २०२६ रोजी, दुर्गाष्टमी सोहळ्याच्या दिवशी, आदरणीय गुरुवर्य श्री विश्वेश्वर स्वामी महाराज यांच्या हस्ते दिव्यांग गरजू व्यक्तीस तीनचाकी सायकल देण्यात आली.",
            "मंगल भक्त सेवा मंडळाच्या अनेक उपक्रमांपैकी हा एक उपक्रम.",
        ],
    },
    {
        slug: "durgashtami",
        category: "utsav",
        title: "दुर्गाष्टमी",
        album: "दुर्गाष्टमी",
        cover: "/assets/media/chitrasangraha/albums/durgashtami.webp",
        description: "शंकर गीता पारायण, पालखी सोहळा, भजन, प्रवचन, आरती, दर्शन आणि महाप्रसाद.",
        intro: [
            "दुर्गाष्टमीनिमित्त मठात शंकर गीता पारायण, पालखी सोहळा, भजन, प्रवचन, आरती, दर्शन आणि महाप्रसाद झाला.",
        ],
    },
]

const categoryOf = (key) => CATEGORIES.find((category) => category.key === key)

export const getAlbum = (slug) => ALBUMS.find((album) => album.slug === slug)

// the gallery items of one album, in the gallery's order
export const itemsOf = (album) => GALLERY.filter((item) => item.album === album.album)

// how many photos, videos and clippings an album holds
const countsOf = (items) => ({
    photo: items.filter((item) => item.type === "photo").length,
    video: items.filter((item) => item.type === "video").length,
    press: items.filter((item) => item.type === "press").length,
})

// what the listing page's cards show
export const summaries = () =>
    ALBUMS.map(({ slug, category, title, cover, description, album }) => ({
        slug, title, cover, description,
        category, categoryLabel: categoryOf(category).label, categoryIcon: categoryOf(category).icon,
        counts: countsOf(itemsOf({ album })),
    }))

// the head of one album's page
export const headOf = (album) => ({
    title: album.title,
    intro: album.intro,
    categoryLabel: categoryOf(album.category).label,
    categoryIcon: categoryOf(album.category).icon,
})

// the listing page's filter: "all", then each category that has an album
export const filters = () => [
    { key: "all", label: "सर्व", icon: "fas fa-th-large" },
    ...CATEGORIES.filter(({ key }) => ALBUMS.some((album) => album.category === key)),
]
