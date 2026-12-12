'use client'
import { useEffect } from "react"

// Takes the visitor on to the home page's upcoming events at once (replacing this address in the history, so Back
// does not return here); the link is there for a browser without JavaScript.
export default function GoToEvents({ href, title }) {
    useEffect(() => {
        window.location.replace(href)
    }, [href])

    return (
        <section className="container" lang="mr" style={{ padding: "var(--space-8) 0", textAlign: "center" }}>
            <a href={href}>{title}: आगामी उत्सव पाहा</a>
        </section>
    )
}
