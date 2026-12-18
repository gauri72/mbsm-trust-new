'use client'
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { SectionHead } from "../../../_shared/_components/Field/Field"
import field from "../../../_shared/_components/Field/Field.module.css"
import { cx } from "../../../_shared/_components/utils"
import Viewer from "../Viewer/Viewer"
import { countLine, groupTiles, itemId, viewerSet } from "./helpers"
import styles from "./GalleryList.module.css"

/* =============================================================================
   Chitrasangraha: the gallery, one page on the maroon field, top to bottom:
   - the heading;
   - the tiles (an album each: its photos, videos and clippings; the smaller albums share one "इतर" tile), in the
     data's order, three to a row (an unfilled last row centred): the tile's poster in a thick maroon frame with a
     gold gap (its counts are in its label), fading up as it scrolls in; under the mouse the poster zooms slowly
     inside its frame (the site's card hover); a tap opens the tile in the viewer, whose caption names each item's own
     event, or the tile's own page where it has one (tile.href: ../AlbumPage). 24 tiles at first; the next 24 load as the visitor
     nears the end (or with the button);
   - the viewer (../Viewer). A shared link (?chitra=<album>/<file>) opens the gallery on that item.
   Content: the page hands in the items and the address's value (chitrasangraha/page.js).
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

export default function GalleryList({ items, initial }) {
    const [shown, setShown] = useState(PAGE_SIZE)
    // what the viewer shows: { title, items, start }, or null when it is shut; a shared link opens it on its item
    const [viewer, setViewer] = useState(() => {
        const item = items.find((one) => itemId(one) === initial.chitra)
        if (!item) return null
        const set = viewerSet(items, item)
        return { title: item.tile.title, items: set, start: set.indexOf(item) }
    })
    const sentinelRef = useRef(null)

    const tiles = groupTiles(items)
    const hasMore = shown < tiles.length

    // an opened item's ?chitra= is dropped from the address once read
    useEffect(() => {
        if (initial.chitra) window.history.replaceState(null, "", window.location.pathname)
    }, [initial.chitra])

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

                <ul className={styles.grid} lang="mr">
                    {tiles.slice(0, shown).map((tile, index) => (
                        // each tile fades up as it scrolls into view, one after another along a row
                        <li key={tile.key} className="wow fadeInUp" data-wow-delay={`${(index % 3) * 100}ms`}>
                            {tile.href ? (
                                <Link href={tile.href} className={styles.tile} aria-label={`${tile.title}: ${countLine(tile.items)}`}>
                                    <span className={styles.frame}>
                                        <Picture src={tile.poster} width={800} height={800} />
                                    </span>
                                </Link>
                            ) : (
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
                            )}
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
