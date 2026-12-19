/* =============================================================================
   Chitrasangraha: the albums that have a page of their own (/chitrasangraha/<key>), keyed by their gallery tile.
   Its tile then opens that page instead of the viewer. A page has:
     label, title   its heading
     eventLines     the event's name, one line each (the link preview's and the viewer's)
     description    its link's preview line
     shares         the preview's pictures, one per day so far: a day's link (?divas=2#divas-2) shows its own, any other
                    link the latest; each with its alt (a JPEG, as WhatsApp skips WebP)
     facts          the event's dates, katha and time, and place: { icon, text }
     days           the event's days: { start (YYYY-MM-DD, the first day), names (one per day) }; the page shows a
                    part per day that has something, and before them a part for what came before (`before`: its name)
     highlights     the trust's announcements, each a "विशेष क्षण" card in its day: { date, text (the one line that
                    matters), photos (file names in the album, e.g. "photo-005") }
     live           the YouTube live streams: { id, thumb, date } (the day comes from the date)
   The album's photos, videos and newspaper items come from gallery.js (its `album`), each under its day by its date.
   Server code only.
   ========================================================================== */

const MEDIA = "/assets/media/chitrasangraha"

export const ALBUM_PAGES = {
    "datta-jayanti": {
        label: "श्री दत्त प्रभू जयंती",
        title: "सप्ताहाची झलक देणारे फोटो व व्हिडिओ",
        eventLines: ["श्री दत्त जन्मोत्सव व", "श्री स्वामी समर्थ चरित्र कथा"],
        description: "श्री दत्त जन्मोत्सव व श्री स्वामी समर्थ चरित्र कथा सप्ताहाचे दिवसवार फोटो, व्हिडिओ, बातम्या आणि कथेचे थेट प्रक्षेपण.",
        shares: [                           // a photo of each day
            {                               // photo-004's top, cut 4:5
                url: "/assets/media/shared/share-datta-jayanti-2026-divas-1.jpg", width: 720, height: 900,
                alt: "श्री स्वामी समर्थ चरित्र कथा, दिवस पहिला: श्री स्वामी समर्थांच्या प्रतिमेसमोर कथेच्या व्यासपीठावरील सन्मान",
            },
            {                               // photo-010, cut square
                url: "/assets/media/shared/share-datta-jayanti-2026-divas-2-square.jpg", width: 900, height: 900,
                alt: "श्री स्वामी समर्थ चरित्र कथा, दिवस दुसरा: श्री विश्वेश्वर स्वामी महाराज पुष्पवृष्टी करताना",
            },
        ],
        facts: [
            { icon: "fas fa-calendar-alt", text: "१७ ते २३ डिसेंबर २०२६" },
            { icon: "fas fa-book-open", text: "श्री स्वामी समर्थ चरित्र कथा, सायंकाळी\u00a0६\u00a0ते\u00a0९" },   // the time kept on one line
            { icon: "fas fa-map-marker-alt", text: "मंगल दत्त क्षेत्र, एम.आय.डी.सी., अहिल्यानगर" },
        ],
        days: {
            start: "2026-12-17",
            before: "निमंत्रण",
            names: ["दिवस पहिला", "दिवस दुसरा", "दिवस तिसरा", "दिवस चौथा", "दिवस पाचवा", "दिवस सहावा", "दिवस सातवा"],
        },
        // the trust's announcements, each in its day as a "विशेष क्षण" card: the one line that matters, and its photos
        highlights: [
            {
                date: "2026-12-17",
                text: "आदरणीय गुरुवर्य श्री विश्वेश्वर स्वामी महाराज यांच्या शुभहस्ते प्रसिद्ध चित्रकार श्री. प्रमोदजी कांबळे यांचा सदिच्छा भेटीनिमित्त सन्मान",
                photos: ["photo-005", "photo-006"],
            },
        ],
        live: [
            { id: "vc7aIUvsj-0", thumb: `${MEDIA}/datta-jayanti/youtube-01-v2.webp`, date: "2026-12-17" },
            { id: "K4MZ-izPpbs", thumb: `${MEDIA}/datta-jayanti/youtube-02.webp`, date: "2026-12-18" },
        ],
    },
}
