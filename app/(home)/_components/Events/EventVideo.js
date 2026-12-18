'use client'
import { useEffect, useRef, useState } from "react"
import styles from "./Events.module.css"

/* =============================================================================
   Home, upcoming events: the announcement's video with its own controls, so nothing covers the face in it (the
   browser's own controls put a play / pause button in the middle of the picture, where the face is).
   Nothing stands on the picture: below it, outside it, a maroon bar: play / pause, how far it has played (drag to
   move), download (to keep it, for a WhatsApp status), full screen. A tap on the picture plays or pauses it too.
   Full screen takes the picture and the bar together; an iPhone, which cannot, opens its own player.
   'use client' for the state.
   ========================================================================== */

export default function EventVideo({ src, poster, width, height, title, download }) {
    const box = useRef(null)
    const video = useRef(null)
    const [playing, setPlaying] = useState(false)
    const [progress, setProgress] = useState(0)   // how far it has played, 0 to 1000
    const [full, setFull] = useState(false)

    useEffect(() => {
        const onChange = () => setFull(document.fullscreenElement === box.current)
        document.addEventListener("fullscreenchange", onChange)
        return () => document.removeEventListener("fullscreenchange", onChange)
    }, [])

    const toggle = () => (video.current.paused ? video.current.play() : video.current.pause())

    const seek = (event) => {
        const { duration } = video.current
        if (duration) video.current.currentTime = (event.target.value / 1000) * duration
    }

    const fullScreen = () => {
        if (document.fullscreenElement) document.exitFullscreen()
        else if (box.current.requestFullscreen) box.current.requestFullscreen()
        else video.current.webkitEnterFullscreen?.()
    }

    return (
        <div ref={box} className={styles.player}>
            <div className={styles.screen}>
                <video
                    ref={video}
                    src={src}
                    poster={poster}
                    width={width}
                    height={height}
                    playsInline
                    preload="none"
                    aria-label={title}
                    onClick={toggle}
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onTimeUpdate={(event) => {
                        const { currentTime, duration } = event.currentTarget
                        if (duration) setProgress(Math.round((currentTime / duration) * 1000))
                    }}
                />
            </div>
            <div className={styles.controls}>
                <button type="button" onClick={toggle} aria-label={playing ? "थांबवा" : "सुरू करा"}>
                    <i className={playing ? "fas fa-pause" : "fas fa-play"} aria-hidden="true"></i>
                </button>
                <input type="range" min="0" max="1000" value={progress} onChange={seek} aria-label="व्हिडीओ कुठपर्यंत" />
                {/* the file itself, same site: the browser saves it, under `download` */}
                <a href={src} download={download} aria-label="व्हिडीओ डाउनलोड करा" title="व्हिडीओ डाउनलोड करा">
                    <i className="fas fa-download" aria-hidden="true"></i>
                </a>
                <button type="button" onClick={fullScreen} aria-label={full ? "पूर्ण स्क्रीन बंद करा" : "पूर्ण स्क्रीन"}>
                    <i className={full ? "fas fa-compress" : "fas fa-expand"} aria-hidden="true"></i>
                </button>
            </div>
        </div>
    )
}
