import { PAGES } from "../../../_shared/_components/siteContent"
import { SectionHead, MoreButton } from "../../../_shared/_components/Field/Field"
import shared from "../../../_shared/_components/Field/Field.module.css"
import { EVENTS_ANCHOR, FEATURED } from "../../_data/invitations"
import EventPoster from "./EventPoster"
import styles from "./Events.module.css"

/* =============================================================================
   Home: the upcoming festivals, three cards, then one button to the Utsav page.
   Each card: a framed photo, on the frame's bottom edge a badge (the day | the month with the year below) with the festival's round icon on its top edge and the name.
   The dates are typed by hand: update them (and the heading, "आगामी") as they pass.
   FEATURED (../../_data/invitations.js; or null): an invitation poster in its own card, whole (no crop); a tap
   opens it large in a viewer (EventPoster). From 1200px it stands on the left and the three cards become rows on
   its right; below that it sits above them. Set it to null once the event has passed: the three cards alone return.
   A shared invitation link (/?nimantran=<slug>#utsav) lands on this section: its id.
   Styles: see Events.module.css.
   ========================================================================== */

const EVENTS = [
    {
        img: "/assets/media/home/event-1-2.webp",
        iso: "2026-12-23",
        icon: "fas fa-om",
        day: "23",
        month: "Dec",
        year: "2026",
        title: "श्री दत्त प्रभू जयंती",
        animation: "fadeInLeft",
    },
    {
        img: "/assets/media/home/event-1-3.webp",
        iso: "2027-02-06",
        icon: "fas fa-praying-hands",
        day: "06",
        month: "Feb",
        year: "2027",
        // "‍" keeps the second श्व as half-श + व (श्‍व), matching the hero name plaque
        title: "श्री विश्वेश्‍वर स्वामी महाराज जन्मदिन",
        animation: "fadeInUp",
    },
    {
        img: "/assets/media/home/event-1-4.webp",
        iso: "2027-05-13",
        icon: "fas fa-landmark",
        day: "13",
        month: "May",
        year: "2027",
        title: "श्री शंकर महाराज समाधी सोहळा",
        animation: "fadeInRight",
    },
]

/* one line from tablet up; two lines on a phone, broken at the comma */
const TITLE = (
    <span className={styles.oneLine}>
        <span className={styles.half}>जिथे शंकर महाराजांचा वास,</span> <span className={styles.half}>तिथे प्रत्येक उत्सव खास.</span>
    </span>
)

export default function Events() {
    return (
        <section id={EVENTS_ANCHOR} className={`${shared.field} ${styles.events}`}>
            <div className="container">
                <SectionHead label="आगामी उत्सव" title={TITLE} />

                <div className={FEATURED ? styles.withPoster : undefined}>
                    {FEATURED && (
                        <div className={`${shared.card} ${styles.single} ${styles.featured} wow fadeInUp`}>
                            <EventPoster className={styles.img} {...FEATURED.poster} title={FEATURED.title} />
                            <h3 className={styles.title} lang="mr">{FEATURED.title}</h3>
                        </div>
                    )}

                    <div className={`row ${shared.cards} ${styles.cardsRow}`}>
                        {EVENTS.map((event, index) => (
                            <div
                                key={event.title}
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
                                        <h3 className={styles.title} lang="mr">{event.title}</h3>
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
