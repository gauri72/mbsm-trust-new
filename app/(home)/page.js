import Border from "../_shared/_components/Border/Border"
import Gallery from "../_shared/_components/Gallery/Gallery"
import Hero from "./_components/Hero/Hero"
import About from "./_components/About/About"
import Projects from "./_components/Projects/Projects"
import Events from "./_components/Events/Events"
import Blogs from "./_components/Blogs/Blogs"
import { SITE_NAME, shareCard } from "../_shared/_components/siteContent"
import { INVITATIONS } from "./_data/invitations"

// A shared invitation link (/?nimantran=<slug>#utsav, _data/invitations.js): WhatsApp and the like show the
// invitation (its title, line and whole poster) in the preview; any other home address keeps the site's own card.
export async function generateMetadata({ searchParams }) {
    const { nimantran } = await searchParams
    const invitation = INVITATIONS.find(({ slug }) => slug === nimantran)
    if (!invitation) return {}
    const title = `${invitation.title} — ${SITE_NAME}`
    const { img, width, height } = invitation.share
    return {
        description: invitation.description,
        openGraph: { ...shareCard(title, invitation.description), images: [{ url: img, width, height, alt: invitation.title }] },
    }
}

// The mantra, the border above the closing call-to-action, the call-to-action itself and the closing mantra are the shared frame in app/template.js.
export default function HomePage() {
    return (
        <>
            <Hero />
            <Border />
            <Gallery />
            <Border />
            <About />
            <Border />
            <Projects />
            <Border />
            <Events />
            <Border />
            <Blogs />
        </>
    )
}
