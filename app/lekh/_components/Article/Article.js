import Link from "next/link"
import { MoreButton } from "../../../_shared/_components/Field/Field"
import field from "../../../_shared/_components/Field/Field.module.css"
import { PAGES } from "../../../_shared/_components/siteContent"
import { formatDate, themeOf } from "../../_data/articleUtils"
import styles from "./Article.module.css"

/* =============================================================================
   Lekh: one article, on the maroon field, read top to bottom:
   1. a white page, the container's full width (a magazine page):
      - the head, centred: the date, the theme and the author side by side (the theme in the middle; on a phone the
        theme above, the date and author under it), then the title;
      - the photo above the text, rounded corners, no frame: on a phone a square; from a tablet up a panel the page's
        width, the square photo whole in the middle and the same photo, blurred, filling either side;
      - the text, centred;
      - the text, paragraph by paragraph;
   2. the previous / next article, side by side, each with its photo;
   3. more articles of the same theme, as a row of equal cards; then the button to the list.
   The page's own h1 is the breadcrumb's (app/template.js), so the title here is an h2.
   A paragraph is a string, or a list of strings and links to other articles (see _data/articles.js);
   a line break inside a paragraph is kept (white-space: pre-line in the styles).
   Styles: Article.module.css.
   ========================================================================== */

const Paragraph = ({ paragraph }) => (
    <p>
        {typeof paragraph === "string"
            ? paragraph
            : paragraph.map((part, index) =>
                typeof part === "string"
                    ? part
                    : <Link key={index} href={part.href}>{part.text}</Link>
            )}
    </p>
)

// a small square photo in a maroon frame (previous / next and the related cards)
const Thumb = ({ src, className }) => (
    <span className={`${styles.thumb} ${className}`}>
        <img src={src} alt="" width="600" height="600" loading="lazy" decoding="async" />
    </span>
)

// one related article: a gold card, the framed photo over the title
const RelatedCard = ({ item }) => (
    <li>
        <Link href={`/lekh/${item.id}`} className={`${field.card} ${styles.relatedCard}`}>
            <Thumb src={item.image} className={styles.relatedPhoto} />
            <span className={styles.relatedTitle} lang={item.lang}>{item.title}</span>
        </Link>
    </li>
)

// previous / next: a gold card, the framed photo beside a direction label over the title
const PagerLink = ({ item, direction }) => (
    <Link
        href={`/lekh/${item.id}`}
        className={`${field.card} ${styles.pagerLink} ${direction === "next" ? styles.next : styles.prev}`}
    >
        <Thumb src={item.image} className={styles.pagerPhoto} />
        <span className={styles.pagerText}>
            <span className={styles.pagerLabel} lang="mr">
                {direction === "prev" && <i className={`fas fa-arrow-right ${styles.flip}`} aria-hidden="true"></i>}
                {direction === "prev" ? "मागील लेख" : "पुढील लेख"}
                {direction === "next" && <i className="fas fa-arrow-right" aria-hidden="true"></i>}
            </span>
            <span className={styles.pagerTitle} lang={item.lang}>{item.title}</span>
        </span>
    </Link>
)

export default function Article({ article, neighbours, related }) {
    const theme = themeOf(article.id)
    return (
        <section className={`${field.field} ${styles.article}`}>
            <div className="container">
                <article className={styles.paper}>
                    <header className={styles.head}>
                        <p className={styles.meta} lang="mr">
                            <time dateTime={article.date} className={styles.date}>
                                <i className="fas fa-calendar-alt" aria-hidden="true"></i>
                                {formatDate(article.date)}
                            </time>
                            <span className={styles.chip}>
                                <i className={theme.icon} aria-hidden="true"></i>
                                {theme.label}
                            </span>
                            <span className={styles.author}>
                                <i className="fas fa-user" aria-hidden="true"></i>
                                {article.author}
                            </span>
                        </p>
                        <h2 className={styles.title} lang={article.lang}>{article.title}</h2>
                    </header>

                    {/* the picture is decoration: the title says it in text */}
                    <div className={styles.photo}>
                        <div className={styles.stage} style={{ "--photo": `url(${article.image})` }}>
                            <img src={article.image} alt="" width="1200" height="1200" fetchPriority="high" />
                        </div>
                    </div>

                    <div className={styles.text} lang={article.lang}>
                        {article.body.map((paragraph, index) => <Paragraph key={index} paragraph={paragraph} />)}
                    </div>
                </article>

                {(neighbours.newer || neighbours.older) && (
                    <nav className={styles.pager} aria-label="इतर लेख">
                        {neighbours.newer && <PagerLink item={neighbours.newer} direction="prev" />}
                        {neighbours.older && <PagerLink item={neighbours.older} direction="next" />}
                    </nav>
                )}

                {related.length > 0 && (
                    <section className={styles.related} aria-labelledby="related-heading">
                        <h3 id="related-heading" className={styles.relatedHeading} lang="mr">याच विषयावरील आणखी लेख</h3>
                        <ul className={styles.relatedList}>
                            {related.map((item) => <RelatedCard key={item.id} item={item} />)}
                        </ul>
                    </section>
                )}

                <MoreButton href={PAGES.lekh.href}>सर्व लेख पाहा</MoreButton>
            </div>
        </section>
    )
}
