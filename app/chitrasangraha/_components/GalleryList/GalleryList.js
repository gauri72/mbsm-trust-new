'use client'
import { useCallback, useEffect, useRef, useState } from "react"
import { SectionHead } from "../../../_shared/_components/Field/Field"
import field from "../../../_shared/_components/Field/Field.module.css"
import { cx } from "../../../_shared/_components/utils"
import { GALLERY } from "../../_data/gallery"
import styles from "./GalleryList.module.css"

/* =============================================================================
   Chitrasangraha: the gallery on the maroon field. A filter (all, photos, videos, newspaper clippings) in the look of the
   Prakalpa page's, a grid of square gold-matted pictures (24, and a button adds 24 more) and a viewer: a picture opens
   large (a video plays), with previous / next (buttons, the arrow keys, a swipe) and a caption.
   Content: chitrasangraha/_data/gallery.js. Styles: GalleryList.module.css.
   ========================================================================== */

const PAGE_SIZE = 24

const FILTERS = [
    { key: "all", label: "सर्व", icon: "fas fa-th-large" },
    { key: "photo", label: "फोटो", icon: "fas fa-image" },
    { key: "video", label: "व्हिडिओ", icon: "fas fa-video" },
    { key: "press", label: "वृत्तपत्र", icon: "fas fa-newspaper" },
]

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// "2026-08-04" -> "4 Aug 2026"
function formatDate(iso) {
    if (!iso) return null
    const [year, month, day] = iso.split("-").map(Number)
    return `${day} ${MONTHS[month - 1]} ${year}`
}

function caption(item) {
    const date = formatDate(item.date)
    const kind = item.type === "press" ? "वृत्तपत्रातील बातमी" : item.album
    return date ? `${kind} · ${date}` : kind
}

export default function GalleryList() {
    const [filter, setFilter] = useState("all")
    const [shown, setShown] = useState(PAGE_SIZE)
    const [open, setOpen] = useState(null)          // the index, in `matching`, of the item in the viewer
    const dialogRef = useRef(null)
    const touchX = useRef(null)

    const matching = filter === "all" ? GALLERY : GALLERY.filter((item) => item.type === filter)
    const visible = matching.slice(0, shown)
    const current = open === null ? null : matching[open]

    const choose = (key) => {
        setFilter(key)
        setShown(PAGE_SIZE)
    }

    const step = useCallback((by) => {
        setOpen((index) => (index + by + matching.length) % matching.length)
    }, [matching.length])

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
                <SectionHead label="चित्रसंग्रह" title="आमच्या सेवाकार्याचे क्षण" />

                <div className={styles.filters} role="group" aria-label="चित्रसंग्रहाचे प्रकार" lang="mr">
                    {FILTERS.map((item) => (
                        <button
                            key={item.key}
                            type="button"
                            className={cx(styles.filter, filter === item.key && styles.active)}
                            aria-pressed={filter === item.key}
                            onClick={() => choose(item.key)}
                        >
                            <i className={cx(item.icon, styles.filterIcon)} aria-hidden="true"></i>
                            <span className={styles.filterLabel}>{item.label}</span>
                        </button>
                    ))}
                </div>

                {/* said aloud when the filter changes: how many items it shows now */}
                <p className="visually-hidden" role="status" lang="mr">{matching.length} चित्रे</p>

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
                            </button>
                        </li>
                    ))}
                </ul>

                {shown < matching.length && (
                    <div className={field.cta}>
                        <button type="button" className={cx("pill-btn", styles.more)} lang="mr" onClick={() => setShown((count) => count + PAGE_SIZE)}>
                            <span>आणखी चित्रे दाखवा</span>
                            <i className="fas fa-arrow-right" aria-hidden="true"></i>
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
