'use client'
import { useState } from "react"
import ProjectViewer from "../../../prakalpa/_components/ProjectViewer/ProjectViewer"

/* =============================================================================
   Home, upcoming events: the featured invitation poster, whole; a tap opens it large in the Prakalpa page's viewer
   (as the Prakalpa cards do). 'use client' for the viewer.
   ========================================================================== */

export default function EventPoster({ img, width, height, title, className }) {
    const [open, setOpen] = useState(false)
    return (
        <>
            <button type="button" className={className} onClick={() => setOpen(true)} aria-label={`${title}: निमंत्रण मोठे पाहा`}>
                <img src={img} alt={`${title}: निमंत्रण`} width={width} height={height} loading="lazy" />
            </button>
            {open && <ProjectViewer projects={[{ image: img, title }]} start={0} onClose={() => setOpen(false)} />}
        </>
    )
}
