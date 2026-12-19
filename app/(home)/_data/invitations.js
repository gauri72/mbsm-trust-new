/* =============================================================================
   Home: the trust's invitations to an upcoming event, each with a link to share: the home page at its upcoming
   events, /?nimantran=<slug>#utsav. WhatsApp and the like show the invitation in the link's preview (`share`, the
   whole poster: app/(home)/page.js); the visitor lands on the upcoming events section, where `FEATURED` is shown.
   Each invitation:
     slug         its link's ?nimantran= value
     titleLines   the event's name as the poster card's caption breaks it (one line each)
     title        the same name in one line (from titleLines): the preview's title and the viewer's caption
     description  the preview's line
     poster       the poster, whole: { img, width, height }
     share        the preview picture, a JPEG under 300 KB (WhatsApp skips bigger ones): { img, width, height }
                  (public/assets/media/shared/share-<slug>-…jpg; a new file name when it changes, as WhatsApp keeps
                  the old one)
   ========================================================================== */

export const INVITATIONS = [
    {
        slug: "datta-jayanti-2026",
        titleLines: ["श्री दत्त जन्मोत्सव व", "श्री स्वामी समर्थ चरित्र कथा"],
        get title() { return this.titleLines.join(" ") },
        description: "सद्गुरू श्री दत्तप्रभू महाराजांच्या जन्मोत्सवानिमित्त (बुधवार, २३ डिसेंबर २०२६) १७ ते २३ डिसेंबर २०२६, सायंकाळी ६ ते ९, श्री स्वामी समर्थ चरित्र कथा. मंगल दत्त क्षेत्र, एम.आय.डी.सी., अहिल्यानगर.",
        poster: { img: "/assets/media/chitrasangraha/datta-jayanti/photo-001.webp", width: 1048, height: 1600 },
        share: { img: "/assets/media/shared/share-datta-jayanti-2026-poster.jpg", width: 1048, height: 1600 },
    },
]

// the invitation the home page's upcoming events show beside the festival cards; null once the event has passed
export const FEATURED = INVITATIONS[0]

/* the trust's note to devotees, under the section's heading: its one line scrolls in the mantra band (a flower between
   repeats); its video below it, portrait, played on a tap, with a
   button to the live streams. null to hide both. The video: H.264 with +faststart (it starts
   before it has all loaded), its poster a WebP frame of it */
export const ANNOUNCEMENT = {
    line: "जय शंकर! सर्व भक्तगणांना विनंती, सप्ताह कालावधीतील कार्यक्रमाचा हा व्हिडीओ आपल्या स्टेटसवर ठेवावा.",
    video: {
        // the gallery's copy (its Datta Jayanti album), saved under a name of its own
        src: "/assets/media/chitrasangraha/datta-jayanti/video-01.mp4",
        poster: "/assets/media/chitrasangraha/datta-jayanti/video-01-poster-v2.webp",
        download: "datta-jayanti-2026-saptah.mp4",
        width: 478,
        height: 850,
        title: "सप्ताह कार्यक्रमाचा व्हिडीओ",
    },
    // the trust's YouTube live streams: a button under the video
    live: "https://www.youtube.com/@mangalbhaktasevamandaltrus2349/streams",
}

// the upcoming events section's id: where a shared invitation link lands
export const EVENTS_ANCHOR = "utsav"
