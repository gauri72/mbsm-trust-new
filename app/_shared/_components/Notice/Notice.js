import Mantra from "../Mantra/Mantra"
import styles from "./Notice.module.css"

/* =============================================================================
   Notice — the trust's announcement in the mantra band (home: upcoming events; an album's page in the gallery): a
   gold "सूचना" tab centred on the band's top line, the announcements scrolling below it (a flower between them).
   <Notice lines={["…", "…"]} secondsPerVerse={17} className={…} />
     lines            the announcements, one line each
     secondsPerVerse  the scroll's pace (Mantra): about 17 for a line three verses long
     className        the caller's margins (the tab stands above the band: leave room for it)
   ========================================================================== */

export default function Notice({ lines, secondsPerVerse, className }) {
    return (
        <div className={`${styles.notice} ${className ?? ""}`}>
            <span className={styles.tag} lang="mr">
                <i className="fas fa-comment-dots" aria-hidden="true"></i>
                <span>सूचना</span>
            </span>
            <Mantra verses={lines} secondsPerVerse={secondsPerVerse} />
        </div>
    )
}
