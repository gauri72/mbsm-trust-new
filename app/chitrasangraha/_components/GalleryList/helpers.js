import { toMarathiDigits } from "../../../_shared/_components/utils"

/* =============================================================================
   Chitrasangraha: the gallery's helpers: dates and counts in Marathi, an item's id in a shared link, and the
   tiles (an album's photos, videos and clippings; the smaller albums share one "इतर" tile).
   ========================================================================== */

const MONTHS = ["जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून", "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर"]

// the kinds of item, in the order the page names them
const KINDS = [
    { key: "photo", label: "फोटो", icon: "fa-image" },
    { key: "video", label: "व्हिडिओ", icon: "fa-video" },
    { key: "press", label: "बातम्या", icon: "fa-newspaper" },
]

// "2026-08-04" -> "४ ऑगस्ट २०२६" (as the lekh pages write a date)
export function formatDate(iso) {
    const [year, month, day] = iso.split("-").map(Number)
    return `${toMarathiDigits(day)} ${MONTHS[month - 1]} ${toMarathiDigits(year)}`
}

const WEEKDAYS = ["रविवार", "सोमवार", "मंगळवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"]

// "2026-12-17" -> "गुरुवार, १७ डिसेंबर २०२६"
export const formatDay = (iso) => `${WEEKDAYS[new Date(`${iso}T00:00:00Z`).getUTCDay()]}, ${formatDate(iso)}`

// the viewer's caption: the item's own label, or the event's name (a clipping: "a newspaper report" on it); and the date
export function caption(item) {
    const name = item.label ?? (item.type === "press" ? `${item.title}: वृत्तपत्रातील बातमी` : item.title)
    return `${name} · ${formatDate(item.date)}`
}

// how many of each kind: [{ key, label, icon, count }], only the kinds there are
export const kindCounts = (items) =>
    KINDS.map((kind) => ({ ...kind, count: items.filter((item) => item.type === kind.key).length }))
        .filter(({ count }) => count > 0)

// "१४७ फोटो · ४४ व्हिडिओ · ६ बातम्या"
export const countLine = (items) =>
    kindCounts(items).map(({ count, label }) => `${toMarathiDigits(count)} ${label}`).join(" · ")

// an item's id in a shared link: its folder and file name, "prakat-din/photo-003"
export const itemId = (item) => item.src.replace(/^.*\/chitrasangraha\//, "").replace(/\.\w+$/, "")

// the items (newest first) as their tiles (an album, or the albums sharing "इतर"), in the tiles' order:
// { key, title, poster, order, items }
export function groupTiles(items) {
    const tiles = new Map()
    for (const item of items) {
        if (!tiles.has(item.tile.key)) tiles.set(item.tile.key, { ...item.tile, items: [] })
        tiles.get(item.tile.key).items.push(item)
    }
    return [...tiles.values()].sort((a, b) => a.order - b.order)
}

// what the viewer steps through for an item opened from a shared link: its tile's items
export const viewerSet = (items, item) => items.filter((other) => other.tile.key === item.tile.key)
