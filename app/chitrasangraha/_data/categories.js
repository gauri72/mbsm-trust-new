import { PROJECTS } from "../../prakalpa/_data/projects"
import { GALLERY } from "./gallery"

/* =============================================================================
   Chitrasangraha: the gallery page's categories. A category is one of the trust's 30 projects (prakalpa/_data/
   projects.js: its name comes from there) when the gallery holds that project's photos; everything else is "other".
   Each category has a short text, shown when it is chosen.
   EVENTS: an item's `album` (also the folder its files sit in: public/assets/media/chitrasangraha/<key>/) -> the
   event's name, which the viewer's caption shows, its category (a project's id, or "other"), and, if the tile
   heading should differ, tileTitle.
   TILES: the gallery shows a tile per album, in TILE_ORDER, but the smaller albums share one "इतर" tile (last; SHARED_TILES).
   Each tile's cover is its
   poster: public/assets/media/chitrasangraha/posters/<tile>.webp (originals in _originals/gallery/posters).
   Server code only: the page hands the component what it shows.
   ========================================================================== */

const EVENTS = {
    "school-kit-distribution": { title: "शालेय साहित्य वाटप", category: "school-kit-distribution" },
    "prakat-din": { title: "सद्गुरु श्री शंकर महाराज प्रकट दिन सोहळा", category: "prakat-din" },
    "ganeshotsav": { title: "गणेशोत्सव", category: "gauri-ganapati" },
    "durgashtami": { title: "दुर्गाष्टमी शंकरगीता पारायण व पालखी सोहळा", category: "shankar-gita" },
    "sankashti": { title: "संकष्ट चतुर्थी प्रसाद वाटप", category: "sankashti-khichdi" },
    "samadhi-sohala": { title: "सद्गुरु श्री शंकर महाराज समाधी सोहळा", category: "samadhi-sohala" },
    "tricycle-distribution": { title: "तीनचाकी सायकल वाटप", category: "tricycle" },
    "paduka-agaman": { title: "श्री दत्त जन्मोत्सव: पादुका दर्शन", category: "datta-jayanti" },
    "datta-jayanti": { title: "श्री दत्त जन्मोत्सव व श्री स्वामी समर्थ चरित्र कथा", tileTitle: "श्री दत्त प्रभू जयंती", category: "datta-jayanti" },
    "bhajan-sandhya": { title: "हनुमान चालीसा पठण व भजन संध्या", category: "bhajan-sandhya" },
    "gurupournima": { title: "गुरुपौर्णिमा उत्सव", category: "guru-purnima" },
    "navratri": { title: "शारदीय नवरात्र उत्सव", category: "other" },
    "shiv-katha": { title: "शिव महापुराण श्रावण कथा", category: "other" },
    "harinam-saptah": { title: "अखंड हरिनाम सप्ताह", category: "other" },
    "kedari-baba": { title: "गुरुवर्य विजयनाथ केदारी बाबा अभिष्टचिंतन सोहळा", category: "other" },
    "payi-dindi": { title: "पायी दिंडी सेवाकार्य", category: "other" },
    "sadichha-bhet": { title: "सदिच्छा भेट व सन्मान", category: "other" },
}

// what each category's panel says (from the trust's own announcements of these events)
const TEXT = {
    "school-kit-distribution": "शैक्षणिक सेवाकार्यांतर्गत अहिल्यानगर जिल्ह्यातील पारनेर, नगर, पाथर्डी, राहुरी व राहाता तालुक्यांतील शाळांमधील गरजू व होतकरू विद्यार्थ्यांना वह्या, दप्तरे आणि शालेय साहित्य दिले जाते. जुलै ते ऑक्टोबर २०२६ या काळात दुर्गम भागातील जिल्हा परिषद शाळांपासून माध्यमिक विद्यालयांपर्यंत अनेक ठिकाणी हे वाटप झाले.",
    "prakat-din": "मंगळवार दि. १७ नोव्हेंबर २०२६ रोजी मठात सनई-चौघड्याच्या मंगल सुरात श्रींचा अभिषेक, श्री शंकरगीता पारायण, पाळणा, आरती, पालखी सोहळा, महाप्रसाद, दर्शन सोहळा आणि सायंकाळी सुंदरकांड भजनसंध्या झाली.",
    "gauri-ganapati": "सोमवार दि. १४ सप्टेंबर २०२६ रोजी मठात गणरायाची स्थापना व आरती झाली, उत्सवकाळात देखावा उद्घाटन सोहळा झाला. अनंत चतुर्दशीला श्री विशाल गणपतीची महाआरती करून विसर्जन मिरवणुकीतील भाविकांना खिचडी व चहाचे वाटप करण्यात आले.",
    "shankar-gita": "दर महिन्याच्या दुर्गाष्टमीला मठात सकाळी श्री शंकरगीता पारायण, दुपारी श्रींचा पालखी सोहळा, भजन-प्रवचन, आरती, दर्शन आणि महाप्रसाद होतो.",
    "sankashti-khichdi": "अहिल्यानगरचे ग्रामदैवत श्री विशाल गणपती, माळीवाडा येथे दर संकष्ट चतुर्थीला दर्शनासाठी येणाऱ्या भाविकांना प्रसाद स्वरूपात साबुदाणा खिचडीचे वाटप केले जाते.",
    "samadhi-sohala": "शुक्रवार दि. २४ एप्रिल २०२६ रोजी मठात सनई-चौघड्याच्या सुरात श्रींचा महाअभिषेक, महाआरती, पालखी सोहळा, महाप्रसाद, दर्शन सोहळा आणि दिवसभर भजन संध्या झाली; मान्यवरांचा सन्मान करण्यात आला.",
    "tricycle": "दुर्गाष्टमी सोहळ्याच्या दिवशी, सोमवार दि. १९ ऑक्टोबर २०२६ रोजी, आदरणीय गुरुवर्य श्री विश्वेश्वर स्वामी महाराज यांच्या हस्ते दिव्यांग गरजू व्यक्तीस तीनचाकी सायकल देण्यात आली.",
    "datta-jayanti": "श्री दत्त जन्मोत्सवानिमित्त नाशिक येथील श्री दत्त मंदिर देवस्थानातील महाराजांच्या पादुका व झोळी शनिवार दि. १४ नोव्हेंबर २०२६ रोजी दर्शन सोहळा व भिक्षा परिक्रमेसाठी मठात आल्या; भजने, आरती व अतिथींचा सन्मान झाला. बुधवार दि. २३ डिसेंबर २०२६ रोजी साजऱ्या होणाऱ्या जन्मोत्सवानिमित्त १७ ते २२ डिसेंबर २०२६ या काळात सायंकाळी ६ ते ९ श्री स्वामी समर्थ चरित्र कथेचे आयोजन केले आहे.",
    "bhajan-sandhya": "मंडळ भाविकांच्या घरी, मंदिरांत आणि तीर्थक्षेत्री हनुमान चालीसा पठण व भजन संध्येचे कार्यक्रम घेते; हे त्यांचे निमंत्रण.",
    "guru-purnima": "आषाढ शुद्ध पौर्णिमेला, बुधवार दि. २९ जुलै २०२६ रोजी, श्री शंकर दत्त मठात आदरणीय गुरुवर्य श्री विश्वेश्वर स्वामी महाराज यांच्या मार्गदर्शनानुसार गुरुपौर्णिमा उत्सव साजरा झाला.",
    "other": "शारदीय नवरात्र उत्सव, शिव महापुराण श्रावण कथा, अखंड हरिनाम सप्ताह, पायी दिंडी सेवाकार्य, अभिष्टचिंतन सोहळा आणि मठाला दिलेल्या सदिच्छा भेटी.",
}

// the categories in the filter's order: the projects with the most media first, then "other"
const PROJECT_ORDER = ["school-kit-distribution", "prakat-din", "gauri-ganapati", "shankar-gita", "sankashti-khichdi",
    "samadhi-sohala", "tricycle", "datta-jayanti", "bhajan-sandhya", "guru-purnima"]

const projectTitle = (id) => {
    const project = PROJECTS.find((item) => item.id === id)
    if (!project) throw new Error(`Gallery category "${id}" is not a project in prakalpa/_data/projects.js`)
    return project.title
}

// tiles that several albums share: "इतर", for the smaller albums
const SHARED_TILES = [
    { key: "itar", title: "इतर", albums: ["paduka-agaman", "navratri", "shiv-katha", "harinam-saptah", "kedari-baba", "payi-dindi", "sadichha-bhet"] },
]

// the tiles in the gallery's order (an upcoming event first)
const TILE_ORDER = ["datta-jayanti", "school-kit-distribution", "prakat-din", "ganeshotsav", "durgashtami", "sankashti",
    "samadhi-sohala", "tricycle-distribution", "bhajan-sandhya", "gurupournima", "itar"]

// an album's tile: { key, title, poster, order }
const tileOf = (album) => {
    const shared = SHARED_TILES.find((tile) => tile.albums.includes(album))
    const tile = shared ? { key: shared.key, title: shared.title } : { key: album, title: EVENTS[album].tileTitle ?? EVENTS[album].title }
    const order = TILE_ORDER.indexOf(tile.key)
    if (order === -1) throw new Error(`Gallery album "${album}" has no tile: add it to TILE_ORDER in categories.js`)
    return { ...tile, poster: `/assets/media/chitrasangraha/posters/${tile.key}.webp`, order }
}

// every item, newest first (the gallery file keeps each event's own order: an invitation, then the day),
// with its event's name, category and tile
export const galleryItems = () =>
    GALLERY.map((item, index) => {
        const event = EVENTS[item.album]
        if (!event) throw new Error(`Gallery item ${item.src} has no event: add "${item.album}" to categories.js`)
        return { ...item, title: event.title, category: event.category, tile: tileOf(item.album), order: index }
    })
        .sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order)
        .map(({ order, ...item }) => item)

// the filter: all, each project, other; each with its text
export const categories = () => [
    { key: "all", label: "सर्व", text: "मंगल भक्त सेवा मंडळाच्या प्रकल्पांचे आणि मठातील उत्सवांचे सर्व फोटो, व्हिडिओ आणि वृत्तपत्रातील बातम्या, नव्यापासून जुन्याकडे." },
    ...PROJECT_ORDER.map((key) => ({ key, label: projectTitle(key), text: TEXT[key] })),
    { key: "other", label: "इतर", text: TEXT.other },
]
