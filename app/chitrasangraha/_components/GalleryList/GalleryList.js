'use client'
import { useEffect, useRef, useState } from "react"
import { SectionHead } from "../../../_shared/_components/Field/Field"
import field from "../../../_shared/_components/Field/Field.module.css"
import { cx } from "../../../_shared/_components/utils"
import styles from "./GalleryList.module.css"

/* =============================================================================
   Chitrasangraha: the gallery, one page on the maroon field, top to bottom:
   - the heading and a short line on what the page holds and how to use it;
   - two moving strips of photos, one each way, edge to edge (a marquee, done in CSS: the <marquee> tag is
     obsolete) — a few photos of every category, each named; a tap shows that category below. They pause under the
     mouse, while a tile has the keyboard's focus, and with the "थांबवा" button; for a visitor who asks for less
     motion they stand still and scroll by hand;
   - the filter: all, each of the trust's projects the gallery has photos of, then "other" (white pills, the chosen
     one gold, as the lekh page's);
   - the chosen category's panel: its name, a line on it, how many photos / videos / clippings it holds;
   - the grid of square gold-matted pictures, newest first (24, and a button adds 24 more), each named;
   - the viewer: a picture opens large, a video plays; previous / next by buttons, the arrow keys or a swipe;
     the caption names the event and the day.
   Content: the page hands in the items and the categories (chitrasangraha/_data/categories.js).
   Styles: GalleryList.module.css.
   ========================================================================== */

const PAGE_SIZE = 24
const STRIP_PER_CATEGORY = 3                       // photos of each category in the moving strips

const MONTHS = ["जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून", "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर"]
const toDevanagari = (number) => String(number).replace(/\d/g, (digit) => "०१२३४५६७८९"[digit])

// "2026-08-04" -> "४ ऑगस्ट २०२६" (as the lekh pages write a date)
function formatDate(iso) {
    if (!iso) return null
    const [year, month, day] = iso.split("-").map(Number)
    return `${toDevanagari(day)} ${MONTHS[month - 1]} ${toDevanagari(year)}`
}

// the viewer's caption: the event's name (a clipping: "a newspaper report" on it) and the date
function caption(item) {
    const date = formatDate(item.date)
    const kind = item.type === "press" ? `${item.title}: वृत्तपत्रातील बातमी` : item.title
    return date ? `${kind} · ${date}` : kind
}

// "१४७ फोटो · ४४ व्हिडिओ · ६ बातम्या" (only the kinds there are)
const KINDS = [["photo", "फोटो"], ["video", "व्हिडिओ"], ["press", "बातम्या"]]
function countLine(items) {
    return KINDS.map(([type, label]) => [items.filter((item) => item.type === type).length, label])
        .filter(([count]) => count > 0)
        .map(([count, label]) => `${toDevanagari(count)} ${label}`)
        .join(" · ")
}

// the moving strips: up to three photos of each category, spread over its set, dealt alternately to two rows
function stripRows(items, categories) {
    const picks = []
    for (const category of categories.filter(({ key }) => key !== "all")) {
        const photos = items.filter((item) => item.category === category.key && item.type === "photo")
        const count = Math.min(STRIP_PER_CATEGORY, photos.length)
        for (let i = 0; i < count; i += 1) {
            picks.push({ ...photos[Math.floor((i * photos.length) / count)], label: category.label })
        }
    }
    return [picks.filter((_, i) => i % 2 === 0), picks.filter((_, i) => i % 2 === 1)]
}

export default function GalleryList({ items, categories }) {
    const [filter, setFilter] = useState("all")
    const [shown, setShown] = useState(PAGE_SIZE)
    const [open, setOpen] = useState(null)          // the index, in `matching`, of the item in the viewer
    const [paused, setPaused] = useState(false)
    const dialogRef = useRef(null)
    const browseRef = useRef(null)
    const touchX = useRef(null)

    const category = categories.find(({ key }) => key === filter)
    const matching = filter === "all" ? items : items.filter((item) => item.category === filter)
    const visible = matching.slice(0, shown)
    const current = open === null ? null : matching[open]
    const rows = stripRows(items, categories)

    const choose = (key) => {
        setFilter(key)
        setShown(PAGE_SIZE)
    }

    // a strip's photo: show its category, and bring the filter into view
    const fromStrip = (key) => {
        choose(key)
        browseRef.current.scrollIntoView({ behavior: "smooth", block: "start" })
    }

    // previous / next, round the ends (the React Compiler memoizes it)
    const step = (by) => setOpen((index) => (index + by + matching.length) % matching.length)

    // the viewer is a modal <dialog>: open it when an item is chosen, and forget the item when it closes (Esc too)
    useEffect(() => {
        const dialog = dialogRef.current
        if (open !== null && !dialog.open) dialog.showModal()
    }, [open])

    const onKeyDown = (event) => {
        if (event.key === "ArrowRight") step(1)
        if (event.key === "ArrowLeft") step(-1)
    }

    const onTouchEnd = (event) => {
        if (touchX.current === null) return
        const moved = event.changedTouches[0].clientX - touchX.current
        if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1)
        touchX.current = null
    }

    return (
        <section className={cx(field.field, styles.gallery)}>
            <div className="container">
                <SectionHead label="झलक" title="सेवा प्रकल्प व उत्सवांचे फोटो आणि व्हिडिओ" />
                <p className={styles.intro} lang="mr">
                    मंडळाच्या प्रकल्पांचे आणि मठातील उत्सवांचे फोटो, व्हिडिओ आणि वृत्तपत्रातील बातम्या. खालील पट्टीतील
                    चित्रावर टॅप करून त्या प्रकल्पाचे सर्व फोटो पाहा, किंवा प्रकल्प निवडा.
                </p>
            </div>

            {/* the moving strips: a decorative way in; the filter below does the same with every category */}
            <div className={cx(styles.strips, paused && styles.paused)} lang="mr">
                {rows.map((row, r) => (
                    <div key={r} className={cx(styles.strip, r === 1 && styles.reverse)} style={{ "--strip-time": `${row.length * 5}s` }}>
                        <ul className={styles.track}>
                            {/* the row twice, so the loop has no seam; the copy is hidden from screen readers and the keyboard */}
                            {[...row, ...row].map((item, i) => {
                                const copy = i >= row.length
                                return (
                                    <li key={`${item.src}-${i}`} aria-hidden={copy || undefined}>
                                        <button
                                            type="button"
                                            className={styles.stripTile}
                                            onClick={() => fromStrip(item.category)}
                                            tabIndex={copy ? -1 : undefined}
                                            aria-label={`${item.label}: सर्व फोटो पाहा`}
                                        >
                                            <img src={item.thumb} alt="" width="480" height="480" loading="lazy" decoding="async" />
                                            <span className={styles.stripLabel}>{item.label}</span>
                                        </button>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                ))}
                <button type="button" className={styles.pause} onClick={() => setPaused((value) => !value)} aria-pressed={paused}>
                    {paused ? "पुन्हा सुरू करा" : "थांबवा"}
                </button>
            </div>

            <div className="container" ref={browseRef}>
                <div className={styles.filters} role="group" aria-label="प्रकल्पानुसार फोटो" lang="mr">
                    {categories.map((item) => (
                        <button
                            key={item.key}
                            type="button"
                            className={cx(styles.filter, filter === item.key && styles.active)}
                            aria-pressed={filter === item.key}
                            onClick={() => choose(item.key)}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* the chosen category: its name, a line on it, how much it holds (said aloud when it changes) */}
                <div className={styles.panel} lang="mr" role="status">
                    <h3 className={styles.panelTitle}>{filter === "all" ? "सर्व फोटो व व्हिडिओ" : category.label}</h3>
                    <p className={styles.panelText}>{category.text}</p>
                    <p className={styles.panelCount}>{countLine(matching)}</p>
                </div>

                <ul className={styles.grid}>
                    {visible.map((item, index) => (
                        <li key={item.src}>
                            <button type="button" className={styles.tile} onClick={() => setOpen(index)} aria-label={`${caption(item)}: मोठे पाहा`} lang="mr">
                                <img src={item.thumb} alt="" loading="lazy" decoding="async" />
                                {item.type !== "photo" && (
                                    <span className={styles.mark} aria-hidden="true">
                                        <i className={item.type === "video" ? "fas fa-play" : "fas fa-newspaper"}></i>
                                    </span>
                                )}
                                <span className={styles.tileLabel} aria-hidden="true">{item.title}</span>
                            </button>
                        </li>
                    ))}
                </ul>

                {shown < matching.length && (
                    <div className={field.cta}>
                        <button type="button" className={cx("pill-btn", styles.more)} lang="mr" onClick={() => setShown((count) => count + PAGE_SIZE)}>
                            <span>आणखी चित्रे दाखवा</span>
                            <i className="fas fa-chevron-down" aria-hidden="true"></i>
                        </button>
                    </div>
                )}
            </div>

            <dialog
                ref={dialogRef}
                className={styles.viewer}
                aria-label="चित्र"
                onClose={() => setOpen(null)}
                onKeyDown={onKeyDown}
                onTouchStart={(event) => { touchX.current = event.touches[0].clientX }}
                onTouchEnd={onTouchEnd}
                onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current.close() }}
            >
                {current && (
                    <div className={styles.stage}>
                        {current.type === "video" ? (
                            <video key={current.src} className={styles.media} src={current.src} poster={current.thumb} controls autoPlay playsInline />
                        ) : (
                            <img key={current.src} className={styles.media} src={current.src} alt={caption(current)} width={current.width} height={current.height} />
                        )}
                        <p className={styles.caption} lang="mr">
                            <span>{caption(current)}</span>
                            <span className={styles.count}>{open + 1} / {matching.length}</span>
                        </p>
                        <button type="button" className={cx(styles.control, styles.close)} onClick={() => dialogRef.current.close()} aria-label="बंद करा">
                            <i className="fas fa-times" aria-hidden="true"></i>
                        </button>
                        <button type="button" className={cx(styles.control, styles.prev)} onClick={() => step(-1)} aria-label="मागील">
                            <i className="fas fa-chevron-left" aria-hidden="true"></i>
                        </button>
                        <button type="button" className={cx(styles.control, styles.next)} onClick={() => step(1)} aria-label="पुढील">
                            <i className="fas fa-chevron-right" aria-hidden="true"></i>
                        </button>
                    </div>
                )}
            </dialog>
        </section>
    )
}
