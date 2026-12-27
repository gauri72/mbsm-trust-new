import { ALBUM_PAGES } from "./albums"
import { GALLERY } from "./gallery"

/* =============================================================================
   Chitrasangraha: the gallery's events and tiles.
   EVENTS: an item's `album` (also the folder its files sit in: public/assets/media/chitrasangraha/<key>/) -> the
   event's name, which the viewer's caption shows, and, if the tile heading should differ, tileTitle.
   TILES: the gallery shows a tile per album, in TILE_ORDER, but the smaller albums share one "इतर" tile (last;
   SHARED_TILES). Each tile's cover is its poster: public/assets/media/chitrasangraha/posters/<tile>.webp (originals
   in _originals/gallery/posters). A tile with a page of its own (albums.js) links to it.
   Server code only: the page hands the component what it shows.
   ========================================================================== */

const EVENTS = {
    "school-kit-distribution": { title: "शालेय साहित्य वाटप" },
    "prakat-din": { title: "सद्गुरु श्री शंकर महाराज प्रकट दिन सोहळा" },
    "ganeshotsav": { title: "गणेशोत्सव" },
    "durgashtami": { title: "दुर्गाष्टमी शंकरगीता पारायण व पालखी सोहळा" },
    "sankashti": { title: "संकष्ट चतुर्थी प्रसाद वाटप" },
    "samadhi-sohala": { title: "सद्गुरु श्री शंकर महाराज समाधी सोहळा" },
    "tricycle-distribution": { title: "तीनचाकी सायकल वाटप" },
    "paduka-agaman": { title: "श्री दत्त जन्मोत्सव: पादुका दर्शन" },
    "datta-janmotsav": { title: "श्री दत्त जन्मोत्सव व श्री स्वामी समर्थ चरित्र कथा", tileTitle: "श्री दत्त प्रभू जन्मोत्सव" },
    "bhajan-sandhya": { title: "हनुमान चालीसा पठण व भजन संध्या" },
    "gurupournima": { title: "गुरुपौर्णिमा उत्सव" },
    "navratri": { title: "शारदीय नवरात्र उत्सव" },
    "shiv-katha": { title: "शिव महापुराण श्रावण कथा" },
    "harinam-saptah": { title: "अखंड हरिनाम सप्ताह" },
    "kedari-baba": { title: "गुरुवर्य विजयनाथ केदारी बाबा अभिष्टचिंतन सोहळा" },
    "payi-dindi": { title: "पायी दिंडी सेवाकार्य" },
    "sadichha-bhet": { title: "सदिच्छा भेट व सन्मान" },
}

// tiles that several albums share: "इतर", for the smaller albums
const SHARED_TILES = [
    { key: "itar", title: "इतर", albums: ["paduka-agaman", "navratri", "shiv-katha", "harinam-saptah", "kedari-baba", "payi-dindi", "sadichha-bhet"] },
]

// the tiles in the gallery's order (an upcoming event first)
const TILE_ORDER = ["datta-janmotsav", "school-kit-distribution", "prakat-din", "ganeshotsav", "durgashtami", "sankashti",
    "samadhi-sohala", "tricycle-distribution", "bhajan-sandhya", "gurupournima", "itar"]

// an album's tile: { key, title, poster, order, href (its own page, or none) }
const tileOf = (album) => {
    const shared = SHARED_TILES.find((tile) => tile.albums.includes(album))
    const tile = shared ? { key: shared.key, title: shared.title } : { key: album, title: EVENTS[album].tileTitle ?? EVENTS[album].title }
    const order = TILE_ORDER.indexOf(tile.key)
    if (order === -1) throw new Error(`Gallery album "${album}" has no tile: add it to TILE_ORDER in categories.js`)
    const href = ALBUM_PAGES[tile.key] ? `/chitrasangraha/${tile.key}` : undefined
    return { ...tile, poster: `/assets/media/chitrasangraha/posters/${tile.key}.webp`, order, href }
}

// every item, newest first (the gallery file keeps each event's own order: an invitation, then the day),
// with its event's name and its tile
export const galleryItems = () =>
    GALLERY.map((item, index) => {
        const event = EVENTS[item.album]
        if (!event) throw new Error(`Gallery item ${item.src} has no event: add "${item.album}" to categories.js`)
        return { ...item, title: event.title, tile: tileOf(item.album), order: index }
    })
        .sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order)
        .map(({ order, ...item }) => item)
