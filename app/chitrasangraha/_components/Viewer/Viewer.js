'use client'
import { useEffect, useRef, useState } from "react"
import { cx } from "../../../_shared/_components/utils"
import { caption, itemId } from "../GalleryList/helpers"
import styles from "./Viewer.module.css"

/* =============================================================================
   Chitrasangraha: the viewer, a full-screen modal <dialog> over the gallery. It shows one tile's items from
   `start`, under the tile's name (`title`):
   - a picture as large as fits, a video playing, a YouTube video (type "youtube": its player, from
     youtube-nocookie.com); previous / next by the buttons, the arrow keys, a swipe or the
     row of small pictures at the foot (the pictures either side are loaded ahead);
   - a photo or a clipping zooms: a double-click / double-tap or the zoom button (2.5x), a pinch (up to 4x); a
     zoomed picture is dragged to look round it;
   - download the file, or share a link that opens `page` (the gallery, or an album's page) on this item (the
     device's share sheet; where there is none, WhatsApp); a YouTube video shares its own link, with no download;
   - the caption names the event and the day.
   The gallery mounts it to open it and unmounts it on `onClose` (the close button, Esc, a click on the black).
   ========================================================================== */

const NO_ZOOM = { scale: 1, x: 0, y: 0 }
const STEP_ZOOM = 2.5                              // a double-tap or the zoom button
const MAX_ZOOM = 4                                 // a pinch
const TAP_MOVE = 10                                // px a tap may wander
const DOUBLE_TAP = 300                             // ms between the two taps of a double-tap
const SWIPE = 50                                   // px a swipe must travel

// share a link to the item (on `page`; a YouTube video: its own): the device's share sheet, or WhatsApp where there is none
async function share(item, page) {
    const text = caption(item)
    const url = item.type === "youtube" ? item.watch : `${window.location.origin}${page}?chitra=${itemId(item)}`
    if (!navigator.share) {
        window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, "_blank", "noopener,noreferrer")
        return
    }
    try {
        await navigator.share({ title: text, url })
    } catch {
        // the visitor closed the share sheet
    }
}

// a photo or a clipping that zooms and pans; a swipe on it (not zoomed) steps to the next item
function ZoomImage({ item, zoom, setZoom, onSwipe }) {
    const frameRef = useRef(null)
    const pointers = useRef(new Map())             // the fingers (or the mouse) down: id -> { x, y }
    const gesture = useRef(null)                   // where a one-finger gesture started, or the pinch's start
    const lastTap = useRef(0)

    // a pan goes no further than the zoomed picture overhangs its own size
    const clamp = ({ scale, x, y }) => {
        const image = frameRef.current.firstChild
        const maxX = (image.offsetWidth * (scale - 1)) / 2
        const maxY = (image.offsetHeight * (scale - 1)) / 2
        return { scale, x: Math.max(-maxX, Math.min(maxX, x)), y: Math.max(-maxY, Math.min(maxY, y)) }
    }

    // zoom to `scale`, keeping the point under (clientX, clientY) where it is
    const zoomAt = (scale, clientX, clientY, from = zoom) => {
        const rect = frameRef.current.getBoundingClientRect()
        const px = clientX - rect.left - rect.width / 2
        const py = clientY - rect.top - rect.height / 2
        const next = Math.max(1, Math.min(MAX_ZOOM, scale))
        const ratio = next / from.scale
        setZoom(next === 1 ? NO_ZOOM : clamp({ scale: next, x: px - (px - from.x) * ratio, y: py - (py - from.y) * ratio }))
    }

    const distance = () => {
        const [a, b] = [...pointers.current.values()]
        return Math.hypot(a.x - b.x, a.y - b.y)
    }

    const onPointerDown = (event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
        if (pointers.current.size === 1) gesture.current = { x: event.clientX, y: event.clientY }
        if (pointers.current.size === 2) gesture.current = { pinch: true, distance: distance(), zoom }
    }

    const onPointerMove = (event) => {
        const last = pointers.current.get(event.pointerId)
        if (!last) return
        pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
        if (pointers.current.size === 2 && gesture.current?.pinch) {
            const [a, b] = [...pointers.current.values()]
            const start = gesture.current
            zoomAt(start.zoom.scale * (distance() / start.distance), (a.x + b.x) / 2, (a.y + b.y) / 2, start.zoom)
        } else if (pointers.current.size === 1 && zoom.scale > 1) {
            setZoom(clamp({ ...zoom, x: zoom.x + event.clientX - last.x, y: zoom.y + event.clientY - last.y }))
        }
    }

    const onPointerUp = (event) => {
        if (!pointers.current.delete(event.pointerId)) return
        const start = gesture.current
        if (pointers.current.size > 0 || !start) return
        gesture.current = null
        if (start.pinch) return
        const dx = event.clientX - start.x
        const dy = event.clientY - start.y
        if (Math.abs(dx) < TAP_MOVE && Math.abs(dy) < TAP_MOVE) {
            if (event.timeStamp - lastTap.current < DOUBLE_TAP) {
                lastTap.current = 0
                if (zoom.scale > 1) setZoom(NO_ZOOM)
                else zoomAt(STEP_ZOOM, event.clientX, event.clientY)
            } else {
                lastTap.current = event.timeStamp
            }
        } else if (zoom.scale === 1 && Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy)) {
            onSwipe(dx < 0 ? 1 : -1)
        }
    }

    const onPointerCancel = (event) => {
        pointers.current.delete(event.pointerId)
        gesture.current = null
    }

    return (
        <div
            ref={frameRef}
            className={cx(styles.frame, styles.zoomable, zoom.scale > 1 && styles.zoomed)}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            // the dialog's own swipe (for a video) must not also step on this picture's gestures
            onTouchStart={(event) => event.stopPropagation()}
            onTouchEnd={(event) => event.stopPropagation()}
        >
            <img
                className={styles.media}
                src={item.src}
                alt={caption(item)}
                width={item.width}
                height={item.height}
                draggable={false}
                style={{ transform: `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.scale})` }}
            />
        </div>
    )
}

export default function Viewer({ title, items, start, onClose, page = "/chitrasangraha" }) {
    const [index, setIndex] = useState(start)
    const [zoom, setZoom] = useState(NO_ZOOM)
    const dialogRef = useRef(null)
    const thumbsRef = useRef(null)
    const touchX = useRef(null)
    const current = items[index]
    const many = items.length > 1

    // to another item, round the ends; a new item starts unzoomed
    const step = (by) => {
        setIndex((now) => (now + by + items.length) % items.length)
        setZoom(NO_ZOOM)
    }
    const goTo = (next) => {
        setIndex(next)
        setZoom(NO_ZOOM)
    }

    // mounted = opened
    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog.open) dialog.showModal()
    }, [])

    // load the pictures either side of the open one, so previous / next shows at once
    useEffect(() => {
        for (const by of [1, -1]) {
            const item = items[(index + by + items.length) % items.length]
            if (item.type === "photo" || item.type === "press") new Image().src = item.src
        }
    }, [index, items])

    // keep the open item's small picture in view in the row at the foot
    useEffect(() => {
        thumbsRef.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest", inline: "center" })
    }, [index])

    const onKeyDown = (event) => {
        if (event.key === "ArrowRight") step(1)
        if (event.key === "ArrowLeft") step(-1)
    }

    // a swipe over a video (a picture's own gestures handle it there)
    const onTouchEnd = (event) => {
        if (touchX.current === null) return
        const moved = event.changedTouches[0].clientX - touchX.current
        if (Math.abs(moved) > SWIPE) step(moved < 0 ? 1 : -1)
        touchX.current = null
    }

    const extension = current.src.match(/\.\w+$/)?.[0]

    return (
        <dialog
            ref={dialogRef}
            className={styles.viewer}
            aria-label={title}
            onClose={onClose}
            onKeyDown={onKeyDown}
            onTouchStart={(event) => { touchX.current = event.touches[0].clientX }}
            onTouchEnd={onTouchEnd}
            onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current.close() }}
        >
            <div className={styles.stage}>
                <h2 className={styles.title} lang="mr">{title}</h2>

                {current.type === "youtube" ? (
                    <div className={styles.frame}>
                        <iframe
                            key={current.src}
                            className={styles.youtube}
                            src={`${current.src}?autoplay=1&rel=0`}
                            title={caption(current)}
                            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                            allowFullScreen
                        />
                    </div>
                ) : current.type === "video" ? (
                    <div className={styles.frame}>
                        <video key={current.src} className={styles.media} src={current.src} poster={current.thumb} controls autoPlay playsInline />
                    </div>
                ) : (
                    <ZoomImage key={current.src} item={current} zoom={zoom} setZoom={setZoom} onSwipe={step} />
                )}

                <p className={styles.caption} lang="mr">
                    <span>{caption(current)}</span>
                    {many && <span className={styles.count}>{index + 1} / {items.length}</span>}
                </p>

                {many && (
                    <ul className={styles.thumbs} ref={thumbsRef}>
                        {items.map((item, i) => (
                            <li key={item.src}>
                                <button
                                    type="button"
                                    className={styles.thumb}
                                    onClick={() => goTo(i)}
                                    aria-current={i === index || undefined}
                                    aria-label={`${i + 1}: ${caption(item)}`}
                                    lang="mr"
                                >
                                    <img src={item.thumb} alt="" width="480" height="480" loading="lazy" decoding="async" />
                                </button>
                            </li>
                        ))}
                    </ul>
                )}

                <div className={styles.toolbar}>
                    {(current.type === "photo" || current.type === "press") && (
                        <button
                            type="button"
                            className={styles.control}
                            onClick={() => setZoom(zoom.scale > 1 ? NO_ZOOM : { scale: STEP_ZOOM, x: 0, y: 0 })}
                            aria-label={zoom.scale > 1 ? "लहान करा" : "मोठे करा"}
                        >
                            <i className={zoom.scale > 1 ? "fas fa-search-minus" : "fas fa-search-plus"} aria-hidden="true"></i>
                        </button>
                    )}
                    {current.type !== "youtube" && (
                        <a className={styles.control} href={current.src} download={`${itemId(current).replace("/", "-")}${extension}`} aria-label="डाउनलोड करा">
                            <i className="fas fa-download" aria-hidden="true"></i>
                        </a>
                    )}
                    <button type="button" className={styles.control} onClick={() => share(current, page)} aria-label="शेअर करा">
                        <i className="fas fa-share-alt" aria-hidden="true"></i>
                    </button>
                    <button type="button" className={styles.control} onClick={() => dialogRef.current.close()} aria-label="बंद करा">
                        <i className="fas fa-times" aria-hidden="true"></i>
                    </button>
                </div>

                {many && (
                    <>
                        <button type="button" className={cx(styles.control, styles.prev)} onClick={() => step(-1)} aria-label="मागील">
                            <i className="fas fa-chevron-left" aria-hidden="true"></i>
                        </button>
                        <button type="button" className={cx(styles.control, styles.next)} onClick={() => step(1)} aria-label="पुढील">
                            <i className="fas fa-chevron-right" aria-hidden="true"></i>
                        </button>
                    </>
                )}
            </div>
        </dialog>
    )
}
