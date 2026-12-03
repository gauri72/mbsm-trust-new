'use client'
import { useEffect, useRef, useState } from "react"
import { cx, toMarathiDigits } from "../../../_shared/_components/utils"
import styles from "./ProjectViewer.module.css"

/* =============================================================================
   Prakalpa: the viewer, a full-screen modal <dialog> over the list (in the look of the gallery's viewer). It shows a
   project's photo as large as fits under its name, from `start` in `projects` (the ones the filter shows); previous /
   next by the buttons, the arrow keys or a swipe, round the ends.
   The list mounts it to open it and unmounts it on `onClose` (the close button, Esc, a click on the black).
   ========================================================================== */

const SWIPE = 50                                   // px a swipe must travel

export default function ProjectViewer({ projects, start, onClose }) {
    const [index, setIndex] = useState(start)
    const dialogRef = useRef(null)
    const touchX = useRef(null)
    const current = projects[index]
    const many = projects.length > 1

    const step = (by) => setIndex((now) => (now + by + projects.length) % projects.length)

    // mounted = opened
    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog.open) dialog.showModal()
    }, [])

    // load the photos either side of the open one, so previous / next shows at once
    useEffect(() => {
        for (const by of [1, -1]) new Image().src = projects[(index + by + projects.length) % projects.length].image
    }, [index, projects])

    const onKeyDown = (event) => {
        if (event.key === "ArrowRight") step(1)
        if (event.key === "ArrowLeft") step(-1)
    }

    const onTouchEnd = (event) => {
        if (touchX.current === null) return
        const moved = event.changedTouches[0].clientX - touchX.current
        if (Math.abs(moved) > SWIPE) step(moved < 0 ? 1 : -1)
        touchX.current = null
    }

    return (
        <dialog
            ref={dialogRef}
            className={styles.viewer}
            aria-label={current.title}
            lang="mr"
            onClose={onClose}
            onKeyDown={onKeyDown}
            onTouchStart={(event) => { touchX.current = event.touches[0].clientX }}
            onTouchEnd={onTouchEnd}
            onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current.close() }}
        >
            <div className={styles.stage}>
                <h2 className={styles.title}>{current.title}</h2>

                <div className={styles.frame}>
                    <img key={current.image} className={styles.media} src={current.image} alt={current.title} width="1000" height="563" />
                </div>

                {many && <p className={styles.count}>{toMarathiDigits(index + 1)} / {toMarathiDigits(projects.length)}</p>}

                <button type="button" className={cx(styles.control, styles.close)} onClick={() => dialogRef.current.close()} aria-label="बंद करा">
                    <i className="fas fa-times" aria-hidden="true"></i>
                </button>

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
