'use client'
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { SectionHead } from "../../../_shared/_components/Field/Field"
import field from "../../../_shared/_components/Field/Field.module.css"
import { cx } from "../../../_shared/_components/utils"
import styles from "./ArticleList.module.css"

/* =============================================================================
   Lekh: the list of the articles, on the maroon field: a filter (a drop-down: all, then the six themes) and the
   articles, newest first, as the home page's blog tiles (Home: Blogs.js), one for one: a gold card, a
   square photo in a maroon frame on the left; on the right the round maroon icon of the theme with the theme under it,
   then the title over a line, and where the tile has its description, "वाचा →".
   The whole card is one link (the title's). Beside the filter a search box (by title); the cards come PAGE_SIZE at a
   time, "आणखी लेख" showing the next ones (a new filter or search starts again from the first).
   `articles` are the cards' summaries and `filters` the filter's choices, both made by the page (lekh/page.js):
   the articles' text stays on the server. 'use client' is needed for the filter.
   Styles: ArticleList.module.css.
   ========================================================================== */

/* "Part 2" at the end of a title never splits across lines: a non-breaking space joins the word and the number
   (display only: the title itself is unchanged) */
const keepPartTogether = (title) => title.replace(/\bPart (\d+)/g, "Part\u00A0$1")

const PAGE_SIZE = 12

// The theme drop-down: a white pill (the chosen theme and a chevron, centred together) that opens a list of the
// themes, each centred, the chosen one gold. The keyboard: ↓ / ↑ / Enter / Space open it, ↑ ↓ move, Enter or Space
// chooses, Esc shuts it; a click or tap outside shuts it too.
function ThemeSelect({ options, value, onChange }) {
    const [open, setOpen] = useState(false)
    const [active, setActive] = useState(0)        // the option the keyboard (or the mouse) is on
    const rootRef = useRef(null)
    const buttonRef = useRef(null)
    const listRef = useRef(null)
    const current = options.find((option) => option.key === value)

    const show = () => {
        setActive(options.findIndex((option) => option.key === value))
        setOpen(true)
    }
    const shut = (refocus) => {
        setOpen(false)
        if (refocus) buttonRef.current.focus()
    }
    const pick = (key) => {
        onChange(key)
        shut(true)
    }

    // open: the list takes the keyboard; a press anywhere outside shuts it
    useEffect(() => {
        if (!open) return
        listRef.current.focus()
        const outside = (event) => { if (!rootRef.current.contains(event.target)) setOpen(false) }
        document.addEventListener("pointerdown", outside)
        return () => document.removeEventListener("pointerdown", outside)
    }, [open])

    const onButtonKeyDown = (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault()
            show()
        }
    }

    const onListKeyDown = (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault()
            const by = event.key === "ArrowDown" ? 1 : -1
            setActive((index) => Math.max(0, Math.min(options.length - 1, index + by)))
        } else if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            pick(options[active].key)
        } else if (event.key === "Escape") {
            shut(true)
        } else if (event.key === "Tab") {
            shut(false)
        }
    }

    return (
        <div className={styles.select} ref={rootRef}>
            <button
                ref={buttonRef}
                type="button"
                className={cx(styles.selected, open && styles.open)}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label={`विषय निवडा: ${current.label}`}
                onClick={() => (open ? shut(false) : show())}
                onKeyDown={onButtonKeyDown}
            >
                {current.label}
                <i className="fas fa-chevron-down" aria-hidden="true"></i>
            </button>
            {open && (
                <ul
                    ref={listRef}
                    className={styles.options}
                    role="listbox"
                    tabIndex={-1}
                    aria-label="विषय"
                    aria-activedescendant={`theme-${options[active].key}`}
                    onKeyDown={onListKeyDown}
                >
                    {options.map((option, index) => (
                        <li
                            key={option.key}
                            id={`theme-${option.key}`}
                            role="option"
                            aria-selected={option.key === value}
                            className={cx(styles.option, option.key === value && styles.chosen, index === active && styles.current)}
                            onClick={() => pick(option.key)}
                            onPointerEnter={() => setActive(index)}
                        >
                            {option.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default function ArticleList({ articles, filters }) {
    const [filter, setFilter] = useState("all")
    const [query, setQuery] = useState("")
    const [shown, setShown] = useState(PAGE_SIZE)

    // the drop-down's choices: "all" says what it is all of
    const themes = filters.map((item) => (item.key === "all" ? { ...item, label: "सर्व विषय" } : item))

    const needle = query.trim().toLowerCase()
    const matching = articles.filter((article) =>
        (filter === "all" || article.theme === filter) && (!needle || article.title.toLowerCase().includes(needle)))
    const visible = matching.slice(0, shown)

    // a new filter or search starts the list again from the first cards
    const choose = (key) => { setFilter(key); setShown(PAGE_SIZE) }
    const search = (value) => { setQuery(value); setShown(PAGE_SIZE) }

    return (
        <section className={cx(field.field, styles.articles)}>
            <div className="container">
                <SectionHead label="मार्गदर्शन" title="मनाला दिशा देणारे विचार" />

                {/* the theme and the search: one row from a tablet up, one above the other on a phone */}
                <div className={styles.tools} lang="mr">
                    <ThemeSelect options={themes} value={filter} onChange={choose} />
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => search(event.target.value)}
                        placeholder="लेख शोधा..."
                        aria-label="लेख शोधा"
                        autoComplete="off"
                    />
                </div>

                {/* said aloud when the filter changes: how many articles it shows now */}
                <p className="visually-hidden" role="status" lang="mr">{matching.length} लेख</p>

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
