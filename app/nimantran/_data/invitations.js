/* =============================================================================
   Nimantran: the trust's invitations to an upcoming event, each with a link to share (/nimantran/<slug>).
   A shared link shows the invitation in the preview (WhatsApp and the like: `share`, 1200 x 630, the whole poster
   on the maroon pattern) and takes the visitor to the home page's upcoming events, where `FEATURED` is shown.
   Each invitation:
     slug         its link, /nimantran/<slug>
     title        the event's name: the preview's title and the poster card's caption
     description  the preview's line
     poster       the poster, whole: { img, width, height }
     share        the preview picture (public/assets/media/shared/share-<slug>.jpg)
   ========================================================================== */

export const INVITATIONS = [
    {
        slug: "datta-jayanti-2026",
        title: "श्री दत्त जन्मोत्सव व श्री स्वामी समर्थ चरित्र कथा",
        description: "सद्गुरू श्री दत्तप्रभू महाराजांच्या जन्मोत्सवानिमित्त (बुधवार, २३ डिसेंबर २०२६) १७ ते २२ डिसेंबर २०२६, सायंकाळी ६ ते ९, श्री स्वामी समर्थ चरित्र कथा. मंगल दत्त क्षेत्र, एम.आय.डी.सी., अहिल्यानगर.",
        poster: { img: "/assets/media/chitrasangraha/datta-jayanti/photo-001.webp", width: 1048, height: 1600 },
        share: "/assets/media/shared/share-datta-jayanti-2026.jpg",
    },
]

// the invitation the home page's upcoming events show beside the festival cards; null once the event has passed
export const FEATURED = INVITATIONS[0]

// where a shared link takes the visitor: the home page's upcoming events
export const EVENTS_ANCHOR = "utsav"
