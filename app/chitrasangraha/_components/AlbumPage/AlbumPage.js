'use client'
import { useEffect, useRef, useState } from "react"
import { SectionHead, MoreButton } from "../../../_shared/_components/Field/Field"
import field from "../../../_shared/_components/Field/Field.module.css"
import { cx } from "../../../_shared/_components/utils"
import Viewer from "../Viewer/Viewer"
import { formatDay, itemId } from "../GalleryList/helpers"
import styles from "./AlbumPage.module.css"

/* =============================================================================
   Chitrasangraha: an album's own page (/chitrasangraha/<album>), on the maroon field, top to bottom:
   - the heading, then the event's facts (dates, katha and time, place);
   - a part per day (and one for what came before it), under its name and date: the gallery's filter pills (all,
     photos, videos, live, news: the kinds it has); the day's live stream as its feature card (the picture whole
     beside a button); its photos, videos and news mixed in rows that each fill the width, the tiles of a row as
     tall as each other (DayGrid): a poster or a newspaper page whole, a tall photo or video cut to 3:4 round its
     people (its `focus`); last, its "विशेष क्षण" cards (the trust's announcements: the one line that matters, a
     link to their photos);
   - a button back to the gallery.
   The section is #chitre, a day #divas-<n>: a shared link (…#chitre, …#divas-2) opens the page on it.
   A tap on a tile opens the viewer (../Viewer) on it, stepping through the day's tiles shown, in order; a shared link
   (?chitra=<album>/<file>) opens the page on that item.
   Content: the page hands in the album's text and its parts ([album]/page.js; the text: _data/albums.js).
   Styles: AlbumPage.module.css.
   ========================================================================== */

// the kinds a day may hold: its part's list and the filter's pill
const KINDS = [
    { key: "photos", label: "फोटो", icon: "fas fa-image" },
    { key: "videos", label: "व्हिडिओ", icon: "fas fa-play" },
    { key: "live", label: "थेट प्रक्षेपण", icon: "fab fa-youtube" },
    { key: "news", label: "बातम्या", icon: "fas fa-newspaper" },
]
// a video's or a news item's stamp on its tile's corner
const STAMP = { video: "fas fa-play", press: "fas fa-newspaper" }

// the kinds mixed: one of each in turn (a photo, a video, a news item, a photo, ...)
function mix(lists) {
    const mixed = []
    for (let i = 0; i < Math.max(...lists.map((list) => list.length)); i++) {
        for (const list of lists) if (list[i]) mixed.push(list[i])
    }
    return mixed
}

/* ---- The rows: each fills the width, its tiles as tall as each other, each at its picture's shape (a `focus`ed one
   at 3:4). The tiles are split into as many rows as fit at about the screen's row height (TARGET), the rows' shares as
   even as they can be; a row that would grow too tall (a few tiles) stops at 1.6 times that height, centred ---- */
const FRAME = 10                                    // px round a picture: the gold gap and the maroon frame (CSS)
const GAP = 12                                      // px between tiles and rows (CSS)
const TARGET = [[540, 220], [900, 240], [Infinity, 270]]   // up to this width: about this row height

const shapeOf = (item) => (item.focus ? 3 / 4 : item.width / item.height)

function toRows(items, width) {
    const target = TARGET.find(([upTo]) => width <= upTo)[1]
    const total = items.reduce((sum, item) => sum + shapeOf(item), 0)
    const maxPerRow = width <= 540 ? 2 : width <= 900 ? 3 : 4
    const minRows = Math.ceil(items.length / maxPerRow)
    const count = Math.min(items.length, Math.max(minRows, Math.round((total * target + items.length * (FRAME * 2 + GAP)) / width)))
    const share = total / count

    const rows = [[]]
    let filled = 0
    items.forEach((item, index) => {
        const shape = shapeOf(item)
        // a new row once this one has its share (a tile goes where more than half of it fits)
        if (rows.at(-1).length && filled + shape / 2 > share && rows.length < count) {
            rows.push([])
            filled = 0
        }
        rows.at(-1).push({ item, index, shape })
        filled += shape
    })
    return rows.map((tiles) => {
        const shapes = tiles.reduce((sum, tile) => sum + tile.shape, 0)
        const fill = (width - tiles.length * FRAME * 2 - (tiles.length - 1) * GAP) / shapes
        return { height: Math.floor(Math.min(fill, target * 1.6)), tiles }
    })
}

// the width a grid has, followed as the window changes (0 until it is known)
function useWidth(ref) {
    const [width, setWidth] = useState(0)
    useEffect(() => {
        const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)))
        observer.observe(ref.current)
        return () => observer.disconnect()
    }, [ref])
    return width
}

// a tile: the picture, `height` tall, in the gallery's frame (a gold gap, a thick maroon frame); whole at its own shape,
// or, a tall one with a `focus` (gallery.js), cut to 3:4 round what matters in it; a video or a news item has its round
// stamp on the frame's top corner (clear of the faces); under the mouse the picture zooms slowly
function Tile({ item, shape, height, onOpen }) {
    const stamp = STAMP[item.type]
    const src = item.type === "video" ? item.thumb : item.src   // a video: its poster
    return (
        <button type="button" className={styles.tile} onClick={onOpen} aria-label={item.label ?? item.title} lang="mr">
            <span className={styles.frame} style={{ width: Math.floor(shape * height), height }}>
                <img src={src} alt="" width={item.width} height={item.height} loading="lazy" decoding="async" style={item.focus && { objectPosition: item.focus }} />
            </span>
            {stamp && <span className={styles.stamp} aria-hidden="true"><i className={stamp}></i></span>}
        </button>
    )
}

// a live stream: the shared invitation-style poster with its short session title, then a YouTube link and action
function Feature({ item, onOpen }) {
    return (
        <article className={cx(field.card, styles.feature, "wow fadeInUp")} lang="mr">
            <button type="button" className={styles.featurePic} onClick={onOpen} aria-label={`${item.label}, YouTube`}>
                {item.thumb ? (
                    <>
                        <img src={item.thumb} alt="" width={item.width} height={item.height} loading="lazy" decoding="async" />

                    </>
                ) : (
                    <span className={styles.featurePlaceholder} aria-hidden="true">
                        <i className="fab fa-youtube"></i>
                        <span>थेट प्रक्षेपण पाहा</span>
                    </span>
                )}
            </button>
            <div className={styles.featureText}>
                <span className={styles.featureTag}><i className="fab fa-youtube" aria-hidden="true"></i>YouTube</span>
                <button type="button" className="pill-btn pill-btn--maroon" onClick={onOpen}>
                    <span>थेट पाहा</span>
                    <i className="fas fa-play" aria-hidden="true"></i>
                </button>
            </div>
        </article>
    )
}

// a "विशेष क्षण" card: a star medal, the one line, and a link that opens its photos
function Highlight({ highlight, onOpen }) {
    return (
        <div className={cx(styles.highlight, "wow fadeInUp")} lang="mr">
            <span className={styles.highlightMedal} aria-hidden="true"><i className="fas fa-hand-holding-heart"></i></span>
            <p className={styles.highlightText}>
                <span className={styles.highlightLabel}>विशेष क्षण</span>
                {highlight.text}
            </p>
            {highlight.photos.length > 0 && (
                <button type="button" className={styles.highlightLink} onClick={onOpen}>
                    <span>फोटो पाहा</span>
                    <i className="fas fa-arrow-right" aria-hidden="true"></i>
                </button>
            )}
        </div>
    )
}

// a day's filter, feature (the live stream), rows and highlights
function DayGrid({ part, onOpen, videoFirst = false }) {
    const kinds = KINDS.filter(({ key }) => part[key].length > 0)
    const [kind, setKind] = useState("all")
    const gridRef = useRef(null)
    const width = useWidth(gridRef)

    const features = kind === "all" || kind === "live" ? part.live : []
    const tiles = kind === "all"
        ? videoFirst ? [...part.videos, ...part.photos, ...part.news] : mix([part.photos, part.videos, part.news])
        : kind === "live" ? [] : part[kind]
    const rows = width && tiles.length ? toRows(tiles, width) : []

    return (
        <>
            {kinds.length > 1 && (
                <div className={styles.filters} role="group" aria-label={`${part.name}: प्रकारानुसार`} lang="mr">
                    {[{ key: "all", label: "सर्व", icon: "fas fa-images" }, ...kinds].map((option) => (
                        <button
                            key={option.key}
                            type="button"
                            className={cx(styles.filter, kind === option.key && styles.active)}
                            aria-pressed={kind === option.key}
                            onClick={() => setKind(option.key)}
                        >
                            <i className={option.icon} aria-hidden="true"></i>
                            {option.label}
                        </button>
                    ))}
                </div>
            )}
            {features.map((item, index) => (
                <Feature key={item.src} item={item} onOpen={() => onOpen(features, index)} />
            ))}
            <div ref={gridRef} className={styles.rows}>
                {rows.map((row) => (
                    <div key={row.tiles[0].item.src} className={cx(styles.row, "wow fadeInUp")}>
                        {row.tiles.map(({ item, index, shape }) => (
                            <Tile key={item.src} item={item} shape={shape} height={row.height} onOpen={() => onOpen(tiles, index)} />
                        ))}
                    </div>
                ))}
            </div>
            {part.highlights.map((highlight) => (
                <Highlight key={highlight.text} highlight={highlight} onOpen={() => onOpen(highlight.photos, 0)} />
            ))}
            {part.closing && (
                <article className={cx(field.card, styles.closing, "wow fadeInUp")} lang="mr">
                    <h4 className={styles.closingTitle}>{part.closing.title}</h4>
                    <div className={styles.closingText}>
                        {part.closing.text.split(/\n\s*\n/).map((paragraph, index) => (
                            <p key={index}>{paragraph.trim()}</p>
                        ))}
                    </div>
                </article>
            )}
        </>
    )
}

export default function AlbumPage({ album, page, parts, initial }) {
    // what the viewer shows: { items, start }, or null when it is shut; a shared link opens it on its item,
    // stepping through that item's day and kind
    const [viewer, setViewer] = useState(() => {
        for (const part of parts) {
            for (const { key } of KINDS) {
                const start = part[key].findIndex((item) => item.type !== "youtube" && itemId(item) === initial)
                if (start !== -1) return { items: part[key], start }
            }
        }
        return null
    })

    // an opened item's ?chitra= is dropped once read, so a reload shows the page
    useEffect(() => {
        if (initial) window.history.replaceState(null, "", window.location.pathname)
    }, [initial])

    // a link to a day (#divas-2) jumps there before the rows above it are laid out, which then push it down: keep the
    // page on it as the section grows, until the visitor scrolls, taps or types
    const sectionRef = useRef(null)
    useEffect(() => {
        const target = document.getElementById(window.location.hash.slice(1))
        if (!target) return
        const observer = new ResizeObserver(() => target.scrollIntoView({ behavior: "instant" }))
        observer.observe(sectionRef.current)
        const stop = new AbortController()
        const release = () => { observer.disconnect(); stop.abort() }
        for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) {
            window.addEventListener(type, release, { passive: true, signal: stop.signal })
        }
        return release
    }, [])

    return (
        <section ref={sectionRef} className={cx(field.field, styles.album)} id="chitre">
            <div className="container">
                <SectionHead label={page.label} title={page.title} />

                {/* the event's facts: each line centred on a phone and tablet, side by side from desktop */}
                <ul className={cx(styles.facts, "wow fadeInUp")} lang="mr">
                    {page.facts.map((fact) => (
                        <li key={fact.text}>
                            <i className={fact.icon} aria-hidden="true"></i>
                            <span>{fact.text}</span>
                        </li>
                    ))}
                </ul>

                {parts.map((part) => (
                    <section key={part.key} id={part.key} className={styles.day} aria-labelledby={`${part.key}-name`}>
                        <header className={styles.dayHead} lang="mr">
                            <h3 id={`${part.key}-name`} className={styles.dayName}>{part.name}</h3>
                            {part.date
                                ? <time className={styles.dayDate} dateTime={part.date}>{formatDay(part.date)}</time>
                                : <span className={styles.dayDate}>सप्ताहापूर्वी</span>}
                        </header>
                        <DayGrid
                            part={part}
                            videoFirst={album === "datta-janmotsav" && part.key !== "before"}
                            onOpen={(items, start) => setViewer({ items, start })}
                        />
                    </section>
                ))}

                <MoreButton href="/chitrasangraha">सर्व चित्रसंग्रह पाहा</MoreButton>
            </div>

            {viewer && (
                <Viewer
                    title={page.label}
                    items={viewer.items}
                    start={viewer.start}
                    onClose={() => setViewer(null)}
                />
            )}
        </section>
    )
}
