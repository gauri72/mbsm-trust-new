// Next.js settings.

// The pictures, videos and fonts under /assets are served from public/, where Next sends "no cache". They change
// rarely, so browsers may keep them for a week, and show the old copy for another day while fetching the new one.
// (To replace a file at once, give the new one a new name.)
const ASSET_CACHE = "public, max-age=604800, stale-while-revalidate=86400"

/** @type {import('next').NextConfig} */
const nextConfig = {
    poweredByHeader: false,          // no "X-Powered-By: Next.js" on every response
    async redirects() {
        // pages that used to live at another address: old links and bookmarks still arrive
        return [
            { source: "/chitrasangraha/datta-jayanti", destination: "/chitrasangraha/datta-janmotsav", permanent: true },
            { source: "/karyakram", destination: "/utsav", permanent: true },
            { source: "/upkram", destination: "/prakalpa", permanent: true },
            { source: "/pravachan", destination: "/lekh", permanent: true },
            { source: "/pravachan/:id", destination: "/lekh/:id", permanent: true },

            // the old site at the same domain (its sitemap, 3 Dec 2026): each page to the new page that holds its content
            { source: "/about-us", destination: "/parichaya", permanent: true },
            { source: "/contact-us", destination: "/sampark", permanent: true },
            { source: "/donate-us", destination: "/sampark", permanent: true },
            { source: "/our-causes", destination: "/prakalpa", permanent: true },
            { source: "/our-events", destination: "/utsav", permanent: true },
            { source: "/our-blogs", destination: "/lekh", permanent: true },
            { source: "/our-publications", destination: "/lekh", permanent: true },
            { source: "/our-updates", destination: "/chitrasangraha", permanent: true },
            { source: "/our-gallery/:album*", destination: "/chitrasangraha", permanent: true },
            // its articles keep their numbers, except the 8 "Nirupan" ones (60-67), which were not carried over
            { source: "/blog/:id(6[0-7])", destination: "/lekh", permanent: true },
            { source: "/blog/:id(\\d+)", destination: "/lekh/:id", permanent: true },
        ]
    },
    async headers() {
        return [
            // only in production: while developing, a replaced picture or font must show at once
            ...(process.env.NODE_ENV === "production"
                ? [{ source: "/assets/:path*", headers: [{ key: "Cache-Control", value: ASSET_CACHE }] }]
                : []),
            { source: "/:path*", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }] },
        ]
    },
}

module.exports = nextConfig
