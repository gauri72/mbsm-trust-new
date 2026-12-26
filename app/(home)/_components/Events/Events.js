import { PAGES } from "../../../_shared/_components/siteContent"
import { SectionHead, MoreButton } from "../../../_shared/_components/Field/Field"
import shared from "../../../_shared/_components/Field/Field.module.css"
import { ANNOUNCEMENT, EVENTS_ANCHOR, FEATURED } from "../../_data/invitations"
import Notice from "../../../_shared/_components/Notice/Notice"
import EventPoster from "./EventPoster"
import EventVideo from "./EventVideo"
import styles from "./Events.module.css"

/* =============================================================================
   Home: the upcoming festivals, their cards, then one button to the Utsav page.
   Each card: a framed photo, on the frame's bottom edge a badge (the day | the month with the year below) with the festival's round icon on its top edge and the name
   (titleLines: one line each).
   The dates are typed by hand: update them (and the heading, "आगामी") as they pass.
   FEATURED (../../_data/invitations.js; or null): an invitation poster in its own card, whole (no crop); a tap
   opens it large in a viewer (EventPoster). Set it to null once the event has passed.
   ANNOUNCEMENT (same file; or null): the trust's note scrolling in the mantra band, and its video (EventVideo) in a card with a
   button to the YouTube live streams.
   Order: the heading, the note, then the board: on a phone the video,
   the poster and the festival cards one above the other; from tablet the video and the poster side by side (as tall
   as each other) above the cards; from 1200px three columns as tall as each other, the video on the left, the cards
   as rows in the centre, the poster on the right. Then the button.
   A shared invitation link (/?nimantran=<slug>#utsav) lands on this section: its id.
   Styles: see Events.module.css.
   ========================================================================== */

const EVENTS = [
    {
        img: "/assets/media/home/event-1-3.webp",
        iso: "2027-02-06",
        icon: "fas fa-praying-hands",
        day: "06",
        month: "Feb",
        year: "2027",
        // "‍" keeps the second श्व as half-श + व (श्‍व), matching the hero name plaque
        titleLines: ["श्री विश्वेश्‍वर स्वामी", "महाराज जन्मदिन"],
        animation: "fadeInUp",
    },
    {
        img: "/assets/media/home/event-1-4.webp",
        iso: "2027-05-13",
        icon: "fas fa-landmark",
        day: "13",
        month: "May",
        year: "2027",
        titleLines: ["श्री शंकर महाराज", "समाधी सोहळा"],
        animation: "fadeInRight",
    },
    {
        img: "/assets/media/home/event-gurupurnima-2027.webp",
        iso: "2027-07-18",
        icon: "fas fa-praying-hands",
        day: "18",
        month: "Jul",
        year: "2027",
        titleLines: ["श्री गुरुपौर्णिमा", "उत्सव"],
        animation: "fadeInUp",
    },
]

// a name in its lines (titleLines), one under the other; a space between them for copying and screen readers
const TitleLines = ({ lines }) => lines.map((line, index) => (
    <span key={line} className={styles.titleLine}>{index > 0 && " "}{line}</span>
))

/* one line from tablet up; two lines on a phone, broken at the comma */
const TITLE = (
    <span className={styles.oneLine}>
        <span className={styles.half}>जिथे शंकर महाराजांचा वास,</span> <span className={styles.half}>तिथे प्रत्येक उत्सव खास.</span>
    </span>
)

export default function Events() {
    const hasMedia = Boolean(ANNOUNCEMENT || FEATURED)

    return (
        <section id={EVENTS_ANCHOR} className={`${shared.field} ${styles.events}`}>
            <div className="container">
                <SectionHead label="आगामी उत्सव" title={TITLE} />

                {/* the line is about three verses wide: about three times the mantra's seconds, for its pace */}
                {ANNOUNCEMENT && <Notice lines={[ANNOUNCEMENT.line]} secondsPerVerse={17} className={styles.notice} />}

                {/* the video, the poster and the festival cards: one above the other on a phone; from tablet the video and
                    the poster side by side above the cards; from 1200px three columns, the video, the cards, the poster */}
                <div className={`${styles.board}${hasMedia ? ` ${styles.hasMedia}` : ""}`}>
                    {hasMedia && (
                        <div className={styles.media}>
                            {ANNOUNCEMENT && (
                                <div className={`${shared.card} ${styles.single} ${styles.videoCard} wow fadeInUp`}>
                                    <div className={styles.img}>
                                        <EventVideo {...ANNOUNCEMENT.video} />
                                    </div>
                                    <a
                                        href={ANNOUNCEMENT.live}
                                        className={`pill-btn pill-btn--maroon ${styles.liveBtn}`}
                                        lang="mr"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <span>कार्यक्रम LIVE पाहा</span>
                                        <span className="visually-hidden"> (YouTube, नवीन टॅबमध्ये उघडते)</span>
                                        <i className="fab fa-youtube" aria-hidden="true"></i>
                                    </a>
                                </div>
                            )}
                            {FEATURED && (
                                <div className={`${shared.card} ${styles.single} ${styles.featured} wow fadeInUp`}>
                                    <EventPoster className={styles.img} {...FEATURED.poster} title={FEATURED.title} />
                                    <h3 className={styles.title} lang="mr"><TitleLines lines={FEATURED.titleLines} /></h3>
                                </div>
                            )}
                        </div>
                    )}

                    <div className={`row ${shared.cards} ${styles.cardsRow}`}>
                        {EVENTS.map((event, index) => (
                            <div
                                key={event.iso}
                                className={`col-xl-4 col-md-6 wow ${event.animation}`}
                                data-wow-delay={`${(index + 1) * 100}ms`}
                            >
                                <div className={`${shared.card} ${styles.single}`}>
                                    <div className={styles.imgBox}>
                                        <div className={styles.img}>
                                            {/* decorative: the name below says what the festival is, so empty alt */}
                                            <img src={event.img} alt="" width="1000" height="750" loading="lazy" />
                                        </div>
                                        {/* a badge on the frame's bottom edge: the day large | the month, the year below it; the festival's round icon on its top edge */}
                                        <time className={styles.badge} dateTime={event.iso}>
                                            <span className={styles.badgeIcon} aria-hidden="true"><i className={event.icon}></i></span>
                                            <span className={styles.badgeDay}>{event.day}</span>
                                            <span className={styles.badgeMonth}>
                                                <span>{event.month}</span>
                                                <span>{event.year}</span>
                                            </span>
                                        </time>
                                    </div>
                                    <div className={styles.content}>
                                        <h3 className={styles.title} lang="mr"><TitleLines lines={event.titleLines} /></h3>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <MoreButton href={PAGES.utsav.href}>सर्व उत्सव पाहा</MoreButton>
            </div>
        </section>
    )
}
