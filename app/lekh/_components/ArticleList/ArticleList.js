'use client'
import { useState } from "react"
import Link from "next/link"
import { SectionHead } from "../../../_shared/_components/Field/Field"
import field from "../../../_shared/_components/Field/Field.module.css"
import { cx } from "../../../_shared/_components/utils"
import styles from "./ArticleList.module.css"

/* =============================================================================
   Lekh: the list of the articles, on the maroon field: a filter (all, then the six themes) and the
   articles, newest first, as the home page's blog tiles (Home: Blogs.js), one for one: a gold card, a
   square photo in a maroon frame on the left; on the right the round maroon icon of the theme with the theme under it,
   then the title over a line, and where the tile has its description, "वाचा →".
   The whole card is one link (the title's). The cards come PAGE_SIZE at a
   time, "आणखी लेख" showing the next ones (a new filter starts again from the first).
   `articles` are the cards' summaries and `filters` the filter's choices, both made by the page (lekh/page.js):
   the articles' text stays on the server. 'use client' is needed for the filter.
   Styles: ArticleList.module.css.
   ========================================================================== */

/* "Part 2" at the end of a title never splits across lines: a non-breaking space joins the word and the number
   (display only: the title itself is unchanged) */
const keepPartTogether = (title) => title.replace(/\bPart (\d+)/g, "Part\u00A0$1")

const PAGE_SIZE = 12

export default function ArticleList({ articles, filters }) {
    const [filter, setFilter] = useState("all")
    const [shown, setShown] = useState(PAGE_SIZE)

    const matching = articles.filter((article) => filter === "all" || article.theme === filter)
    const visible = matching.slice(0, shown)

    // a new filter starts the list again from the first cards
    const choose = (key) => { setFilter(key); setShown(PAGE_SIZE) }

    return (
        <section className={cx(field.field, styles.articles)}>
            <div className="container">
                <SectionHead label="मार्गदर्शन" title="मनाला दिशा देणारे विचार" />

                <div className={styles.tools} lang="mr">
                    <div className={styles.topic} role="group" aria-label="लेखांचे विषय">
                        <div className={styles.topicList}>
                            {filters.map(({ key, label }) => (
                                <button
                                    key={key}
                                    type="button"
                                    className={cx(styles.topicButton, filter === key && styles.active)}
                                    aria-pressed={filter === key}
                                    onClick={() => choose(key)}
                                >
                                    {key === "all" ? "सर्व विषय" : label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <span className="visually-hidden" role="status">{matching.length.toLocaleString("mr-IN")} लेख</span>
                </div>

                <ul className={styles.grid}>
                    {visible.map((article) => (
                        <li key={article.id}>
                            <article className={cx(field.card, styles.tile)}>
                                {/* the picture is decoration: the title says it in text */}
                                <div className={styles.image}>
                                    <img src={article.image} alt="" width="800" height="800" loading="lazy" decoding="async" />
                                </div>
                                <div className={styles.body}>
                                    {/* left (above the text on a phone, beside each other): the round theme icon, the theme below it */}
                                    <div className={styles.meta} lang="mr">
                                        <span className={styles.icon}>
                                            <i className={article.themeIcon} aria-hidden="true"></i>
                                        </span>
                                        <span className={styles.theme}>{article.themeLabel}</span>
                                    </div>
                                    {/* right: the title, a line, then "वाचा →" (a hint, not a second link) */}
                                    <div className={styles.text}>
                                        <h3 className={styles.title} lang={article.lang}>
                                            <Link href={`/lekh/${article.id}`} className={styles.link}>{keepPartTogether(article.title)}</Link>
                                        </h3>
                                        <span className={styles.read} lang="mr" aria-hidden="true">
                                            वाचा <i className="fas fa-arrow-right"></i>
                                        </span>
                                    </div>
                                </div>
                            </article>
                        </li>
                    ))}
                </ul>

                {matching.length === 0 && <p className={styles.empty} lang="mr">कोणताही लेख सापडला नाही.</p>}

                {matching.length > shown && (
                    <div className={field.cta}>
                        <button type="button" className={cx("pill-btn", styles.more)} lang="mr" onClick={() => setShown(shown + PAGE_SIZE)}>
                            <span>आणखी लेख</span>
                            <i className="fas fa-chevron-down" aria-hidden="true"></i>
                        </button>
                    </div>
                )}
            </div>
        </section>
    )
}
