'use client'
import { useRef, useState } from "react"
import Link from "next/link"
import AlphaLoopVideo from "./AlphaLoopVideo/AlphaLoopVideo"
import { PAGES, CTA, SITE_TAGLINE } from "../siteContent"
import { cx, useIsomorphicLayoutEffect, useReducedMotion } from "../utils"
import styles from "./Cta.module.css"

/* =============================================================================
   Closing call-to-action (just above the closing mantra on every page).

   A maroon wash over a photo, with an elephant walking in from each side. Content, centred:
     label       large Annapurna SIL, gold
     heading     medium Annapurna SIL, white
     description small Annapurna SIL, white
     buttons     medium Annapurna SIL (58px pills like every home button) — gold + white, both as
                 wide as the wider label, lifting on hover

   Colours, sizes and spacing are tokens in Cta.module.css (shared ones: globals.css).

   The elephants can be paused, like the gallery: a tap or click on the section, or the "हत्तींची हालचाल थांबवा" button
   that appears when Tab reaches it (keyboard, screen readers).

   'use client' is needed for the pause state and to measure the buttons: beside them (desktop) the elephants are sized to fit, so
   the section is told the buttons' real width (--buttons-half), whatever their labels or padding are.
   ========================================================================== */

// ---- Content -------------------------------------------------------------------
// the small line above the heading
const LABEL = "आमचा संकल्प"

// the tagline in its two lines ("जिथे कमी," / "तिथे कुवतीनुसार आम्ही."): the heading breaks after the comma
const [TAGLINE_FIRST, TAGLINE_SECOND] = SITE_TAGLINE.split(", ")

// Names from siteContent.js: the gold button is the header's CTA, the white one the Sampark page
const BUTTONS = [
    { ...CTA, variant: "primary" },
    { href: PAGES.sampark.href, label: PAGES.sampark.label, variant: "secondary" },
]

const ELEPHANT = {
    src: "/assets/media/shared/elephant-loop.mov",
    webmSrc: "/assets/media/shared/elephant-loop.webm",
    stillSrc: "/assets/media/shared/elephant-still.webp",
}

export default function Cta() {
    const sectionRef = useRef(null)
    const buttonsRef = useRef(null)
    const [paused, setPaused] = useState(false)
    // reduced motion: the elephants are still pictures, so there is nothing to pause (and no button to offer)
    const still = useReducedMotion()

    const toggle = () => setPaused((p) => !p)
    // a click on a link or on the pause button is theirs alone
    const toggleOnBand = (event) => {
        if (!event.target.closest("a, button")) toggle()
    }

    // tell the CSS how wide the buttons really are (half of it: from the centre to the first button's edge)
    useIsomorphicLayoutEffect(() => {
        const section = sectionRef.current
        const buttons = buttonsRef.current
        const measure = () => section.style.setProperty("--buttons-half", `${buttons.offsetWidth / 2}px`)
        measure()
        const observer = new ResizeObserver(measure)   // the buttons change width at the breakpoints (side by side / stacked)
        observer.observe(buttons)
        return () => observer.disconnect()
    }, [])

    return (
        <section ref={sectionRef} className={styles.cta} onClick={still ? undefined : toggleOnBand}>
            {/* the keyboard / screen reader way to stop the elephants: hidden until it has focus */}
            {!still && (
                <button type="button" className="pause-btn" aria-pressed={paused} onClick={toggle}>
                    {paused ? "हत्तींची हालचाल सुरू करा" : "हत्तींची हालचाल थांबवा"}
                </button>
            )}
            {/* decoration: the two elephants */}
            <AlphaLoopVideo {...ELEPHANT} paused={paused} className={cx(styles.elephant, styles.elephantLeft)} />
            <AlphaLoopVideo {...ELEPHANT} paused={paused} className={cx(styles.elephant, styles.elephantRight)} />

            {/* content ("wow fadeInUp": the site's scroll-in animation, started in template.js) */}
            <div className="container">
                <div className={styles.inner}>
                    <div className="wow fadeInUp" data-wow-delay="100ms">
                        <p className={styles.label}>{LABEL}</p>
                        <h2 className={styles.heading}>{TAGLINE_FIRST}, <br />{TAGLINE_SECOND}</h2>
                        {/* line breaks: the second one only below 1200px, where the line gets too long */}
                        <p className={styles.text}>
                            आपण ज्या समाजात राहतो, <br className={styles.brCompact} />त्या समाजाचे आपण काही देणे लागतो; <br />
                            याच कर्तव्यभावनेतून आम्ही समाजासाठी कार्य करतो.
                        </p>
                    </div>
                    <div ref={buttonsRef} className={cx(styles.buttons, "wow fadeInUp")} data-wow-delay="200ms">
                        {BUTTONS.map((b) => (
                            <Link key={b.href} href={b.href} className={cx("pill-btn", b.variant === "secondary" && "pill-btn--white")}>
                                <span>{b.label}</span>
                                <i className={cx(styles.icon, "fas fa-arrow-right")} aria-hidden="true"></i>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
