'use client'
import { useState } from "react"
import Link from "next/link"
import { SectionHead } from "../../../_shared/_components/Field/Field"
import field from "../../../_shared/_components/Field/Field.module.css"
import { cx } from "../../../_shared/_components/utils"
import { tabColumns } from "../GalleryList/GalleryList"
import gallery from "../GalleryList/GalleryList.module.css"
import styles from "./AlbumList.module.css"

/* =============================================================================
   Chitrasangraha: the albums, on the maroon field (as the old site's gallery listing). The heading, a filter by
   category (the gallery's own filter look), then a card per album: the cover in the list cards' maroon frame, the
   category, the album's name and one line on it, how many photos / videos / clippings it holds, and "अल्बम पाहा".
   The whole card is the link to the album's page (/chitrasangraha/<slug>).
   Data: chitrasangraha/_data/albums.js (summaries, filters). Styles: AlbumList.module.css.
   ========================================================================== */

const COUNTS = [
    { key: "photo", label: "फोटो", icon: "fas fa-image" },
    { key: "video", label: "व्हिडिओ", icon: "fas fa-video" },
    { key: "press", label: "बातम्या", icon: "fas fa-newspaper" },
]

// "०१२..." digits, as the rest of the site's Marathi text
const toDevanagari = (number) => String(number).replace(/\d/g, (digit) => "०१२३४५६७८९"[digit])

export default function AlbumList({ albums, filters }) {
    const [filter, setFilter] = useState("all")
    const visible = filter === "all" ? albums : albums.filter((album) => album.category === filter)

    return (
        <section className={cx(field.field, gallery.gallery, styles.albums)}>
            <div className="container">
                <SectionHead label="चित्रसंग्रह" title="आमच्या सेवाकार्याचे क्षण" />

                {filters.length > 2 && (
                    <div className={gallery.filters} style={{ "--tab-cols": tabColumns(filters.length) }} role="group" aria-label="अल्बमचे प्रकार" lang="mr">
                        {filters.map((item) => (
                            <button
                                key={item.key}
                                type="button"
                                className={cx(gallery.filter, filter === item.key && gallery.active)}
                                aria-pressed={filter === item.key}
                                onClick={() => setFilter(item.key)}
                            >
                                <i className={cx(item.icon, gallery.filterIcon)} aria-hidden="true"></i>
                                <span className={gallery.filterLabel}>{item.label}</span>
                            </button>
                        ))}
                    </div>
                )}

                <ul className={styles.list}>
                    {visible.map((album) => (
                        <li key={album.slug}>
                            <Link href={`/chitrasangraha/${album.slug}`} className={cx(field.card, styles.card)} lang="mr">
                                <span className={styles.cover}>
                                    <img src={album.cover} alt="" width="800" height="800" loading="lazy" decoding="async" />
                                </span>
                                <span className={styles.body}>
                                    <span className={styles.chip}>
                                        <i className={album.categoryIcon} aria-hidden="true"></i>
                                        {album.categoryLabel}
                                    </span>
                                    <span className={styles.title}>{album.title}</span>
                                    <span className={styles.description}>{album.description}</span>
                                    <span className={styles.counts}>
                                        {COUNTS.filter(({ key }) => album.counts[key] > 0).map(({ key, label, icon }) => (
                                            <span key={key}>
                                                <i className={icon} aria-hidden="true"></i>
                                                {toDevanagari(album.counts[key])} {label}
                                            </span>
                                        ))}
                                    </span>
                                    <span className={styles.cta}>
                                        अल्बम पाहा
                                        <i className="fas fa-arrow-right" aria-hidden="true"></i>
                                    </span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
