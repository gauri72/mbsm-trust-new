'use client'
import { useEffect, useRef, useState } from "react"
import { SectionHead } from "../../../_shared/_components/Field/Field"
import field from "../../../_shared/_components/Field/Field.module.css"
import { cx } from "../../../_shared/_components/utils"
import Viewer from "../Viewer/Viewer"
import { countLine, groupTiles, itemId, kindCounts, viewerSet } from "./helpers"
import styles from "./GalleryList.module.css"

/* =============================================================================
   Chitrasangraha: the gallery, one page on the maroon field, top to bottom:
   - the heading;
   - the kind filter: pills for all, photos, videos, clippings; kept in the address (?prakar=…), so a link opens
     the gallery filtered;
   - the tiles (an album each: its photos, videos and clippings; the smaller albums share one "इतर" tile), in the
     data's order, three to a row (an unfilled last row centred): the tile's poster in a thick maroon frame with a
     gold gap (its counts are in its label), fading up as it scrolls in; under the mouse the poster zooms slowly
     inside its frame (the site's card hover); a tap opens the tile in the viewer, whose caption names each item's own event. 24 tiles at first; the next 24 load as the visitor
     nears the end (or with the button);
   - the viewer (../Viewer). A shared link (?chitra=<album>/<file>) opens the gallery on that item.
   Content: the page hands in the items and the address's values (chitrasangraha/page.js).
   Styles: GalleryList.module.css.
   ========================================================================== */

const PAGE_SIZE = 24                               // tiles shown at first, and added each time

// a picture that fades in once it has loaded (one already loaded before the page came to life shows at once)
function Picture({ src, width = 480, height = 480 }) {
    const [loaded, setLoaded] = useState(false)
    return (
        <img
            className={cx(styles.picture, loaded && styles.loaded)}
            src={src}
            alt=""
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            ref={(image) => { if (image?.complete && image.naturalWidth) setLoaded(true) }}
        />
    )
}

// a pill of a filter
function FilterButton({ active, onClick, icon, children }) {
    return (
        <button type="button" className={cx(styles.filter, active && styles.active)} aria-pressed={active} onClick={onClick}>
            {icon && <i className={`fas ${icon}`} aria-hidden="true"></i>}
            {children}
        </button>
    )
}

export default function GalleryList({ items, initial }) {
    const kinds = kindCounts(items)
    const [kind, setKind] = useState(() => (kinds.some(({ key }) => key === initial.prakar) ? initial.prakar : "all"))
    const [shown, setShown] = useState(PAGE_SIZE)
    // what the viewer shows: { title, items, start }, or null when it is shut; a shared link opens it on its item
    const [viewer, setViewer] = useState(() => {
        const item = items.find((one) => itemId(one) === initial.chitra)
        if (!item) return null
        const set = viewerSet(items, item)
        return { title: item.tile.title, items: set, start: set.indexOf(item) }
    })
    const sentinelRef = useRef(null)

    const tiles = groupTiles(kind === "all" ? items : items.filter((item) => item.type === kind))
    const hasMore = shown < tiles.length

    const chooseKind = (key) => {
        setKind(key)
        setShown(PAGE_SIZE)
    }

    // the kind in the address, so the link can be shared (an opened item's ?chitra= is dropped once read)
    useEffect(() => {
        window.history.replaceState(null, "", kind === "all" ? window.location.pathname : `?prakar=${kind}`)
    }, [kind])

    // the next tiles load on their own as the visitor scrolls near the end (the button stays for the keyboard)
    useEffect(() => {
        if (!hasMore) return
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setShown((count) => count + PAGE_SIZE)
        }, { rootMargin: "600px 0px" })
        observer.observe(sentinelRef.current)
        return () => observer.disconnect()
    }, [hasMore, shown])

    return (
        <section className={cx(field.field, styles.gallery)}>
            <div className="container">
                <SectionHead label="आमचा चित्रसंग्रह" title="मंडळाच्या कार्याची साक्ष देणारे फोटो व व्हिडिओ" />

                <div className={styles.kinds} role="group" aria-label="प्रकारानुसार" lang="mr">
                    <FilterButton active={kind === "all"} onClick={() => chooseKind("all")} icon="fa-images">सर्व</FilterButton>
                    {kinds.map((item) => (
                        <FilterButton key={item.key} active={kind === item.key} onClick={() => chooseKind(item.key)} icon={item.icon}>
                            {item.label}
                        </FilterButton>
                    ))}
                </div>

                <ul className={styles.grid} lang="mr">
                    {tiles.slice(0, shown).map((tile, index) => (
                        // each tile fades up as it scrolls into view, one after another along a row
                        <li key={tile.key} className="wow fadeInUp" data-wow-delay={`${(index % 3) * 100}ms`}>
                            <button
                                type="button"
                                className={styles.tile}
                                onClick={() => setViewer({ title: tile.title, items: tile.items, start: 0 })}
                                aria-label={`${tile.title}: ${countLine(tile.items)}`}
                            >
                                <span className={styles.frame}>
                                    <Picture src={tile.poster} width={800} height={800} />
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>

                {hasMore && (
                    <div className={field.cta} ref={sentinelRef}>
                        <button type="button" className={cx("pill-btn", styles.more)} lang="mr" onClick={() => setShown((count) => count + PAGE_SIZE)}>
                            <span>आणखी चित्रे दाखवा</span>
                            <i className="fas fa-chevron-down" aria-hidden="true"></i>
                        </button>
                    </div>
                )}
            </div>

            {viewer && <Viewer title={viewer.title} items={viewer.items} start={viewer.start} onClose={() => setViewer(null)} />}
        </section>
    )
}
