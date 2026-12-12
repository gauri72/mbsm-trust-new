/* =============================================================================
   Home: the trust's invitations to an upcoming event, each with a link to share: the home page at its upcoming
   events, /?nimantran=<slug>#utsav. WhatsApp and the like show the invitation in the link's preview (`share`, the
   whole poster: app/(home)/page.js); the visitor lands on the upcoming events section, where `FEATURED` is shown.
   Each invitation:
     slug         its link's ?nimantran= value
     title        the event's name: the preview's title and the poster card's caption
     description  the preview's line
     poster       the poster, whole: { img, width, height }
     share        the preview picture, a JPEG under 300 KB (WhatsApp skips bigger ones): { img, width, height }
                  (public/assets/media/shared/share-<slug>-…jpg; a new file name when it changes, as WhatsApp keeps
                  the old one)
   ========================================================================== */

export const INVITATIONS = [
    {
        slug: "datta-jayanti-2026",
        title: "श्री दत्त जन्मोत्सव व श्री स्वामी समर्थ चरित्र कथा",
        description: "सद्गुरू श्री दत्तप्रभू महाराजांच्या जन्मोत्सवानिमित्त (बुधवार, २३ डिसेंबर २०२६) १७ ते २२ डिसेंबर २०२६, सायंकाळी ६ ते ९, श्री स्वामी समर्थ चरित्र कथा. मंगल दत्त क्षेत्र, एम.आय.डी.सी., अहिल्यानगर.",
        poster: { img: "/assets/media/chitrasangraha/datta-jayanti/photo-001.webp", width: 1048, height: 1600 },
        share: { img: "/assets/media/shared/share-datta-jayanti-2026-poster.jpg", width: 1048, height: 1600 },
    },
]

// the invitation the home page's upcoming events show beside the festival cards; null once the event has passed
export const FEATURED = INVITATIONS[0]

// the upcoming events section's id: where a shared invitation link lands
export const EVENTS_ANCHOR = "utsav"
