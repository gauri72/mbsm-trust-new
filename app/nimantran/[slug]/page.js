import { SITE_NAME, shareCard } from "../../_shared/_components/siteContent"
import { EVENTS_ANCHOR, INVITATIONS } from "../_data/invitations"
import GoToEvents from "./GoToEvents"

// A shared invitation link (/nimantran/<slug>): WhatsApp and the like read its preview (the invitation's title, line
// and picture) from this page; a visitor is taken on at once to the home page's upcoming events, where the poster is.
// One page per invitation, made when the site is built; any other address is a 404. Kept out of search results.
export const dynamicParams = false

export const generateStaticParams = () => INVITATIONS.map(({ slug }) => ({ slug }))

const invitationOf = async (params) => {
    const { slug } = await params
    return INVITATIONS.find((invitation) => invitation.slug === slug)
}

export async function generateMetadata({ params }) {
    const invitation = await invitationOf(params)
    const title = `${invitation.title} — ${SITE_NAME}`
    return {
        title,
        description: invitation.description,
        robots: { index: false },
        openGraph: { ...shareCard(title, invitation.description), images: [{ url: invitation.share.img, width: invitation.share.width, height: invitation.share.height, alt: invitation.title }] },
    }
}

export default async function InvitationPage({ params }) {
    const invitation = await invitationOf(params)
    return <GoToEvents href={`/#${EVENTS_ANCHOR}`} title={invitation.title} />
}
