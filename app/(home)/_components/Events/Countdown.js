'use client'
import { useEffect, useState } from "react"
import styles from "./Events.module.css"

/* =============================================================================
   Home, upcoming events: a countdown to the next festival, at the top of the section.
   `events`: [{ iso, title }] in date order (the festival cards). The next one is the first whose day (India time) has
   not ended: before its day the days, hours, minutes and seconds left tick down; on its day it says so; with none left
   nothing is shown. The server renders the festival with dashes; the visitor's clock fills in the time ('use client').
   ========================================================================== */

const DAY = 24 * 60 * 60 * 1000
const start = (iso) => Date.parse(`${iso}T00:00:00+05:30`)   // the festival's day begins at midnight in India
const pad = (n) => String(n).padStart(2, "0")

const UNITS = [
    ["दिवस", DAY],
    ["तास", 60 * 60 * 1000],
    ["मिनिटे", 60 * 1000],
    ["सेकंद", 1000],
]

export default function Countdown({ events }) {
    const [now, setNow] = useState(null)

    useEffect(() => {
        const tick = () => setNow(Date.now())
        const first = setTimeout(tick, 0)            // the first reading at once, then every second
        const timer = setInterval(tick, 1000)
        return () => {
            clearTimeout(first)
            clearInterval(timer)
        }
    }, [])

    const next = now === null ? events[0] : events.find((event) => now < start(event.iso) + DAY)
    if (!next) return null
    const left = now === null ? null : start(next.iso) - now
    const today = left !== null && left <= 0

    return (
        <div className={styles.countdown} lang="mr">
            <p className={styles.countdownTitle}>
                <i className="fas fa-calendar-alt" aria-hidden="true"></i>
                <span>{today ? "आज" : "पुढील उत्सव"}:</span> <span className={styles.countdownName}>{next.title}</span>
            </p>
            {!today && (
                // the ticking digits are hidden from screen readers (they would announce every second); the line above names the festival
                <div className={styles.countdownTiles} aria-hidden="true">
                    {UNITS.map(([unit, ms], index) => (
                        <span key={unit} className={styles.countdownTile}>
                            <span className={styles.countdownValue}>
                                {left === null ? "--" : pad(Math.floor((index ? left % UNITS[index - 1][1] : left) / ms))}
                            </span>
                            <span className={styles.countdownUnit}>{unit}</span>
                        </span>
                    ))}
                </div>
            )}
        </div>
    )
}
