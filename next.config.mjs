const isDev = process.env.NODE_ENV === "development";

/** @type {import('next').NextConfig} */
const nextConfig = {
 // Cache robots.txt and sitemap.xml at the CDN edge so search-engine crawlers
 // are served from an always-available edge copy instead of hitting the origin
 // Node app (which can cold-start / hit resource limits on shared hosting and
 // make these files momentarily "unreachable"). stale-while-revalidate lets the
 // edge keep serving the last good copy even while revalidating to the origin.
 async headers() {
 const crawlerCache = {
 key: "Cache-Control",
 value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
 };
 // Content-hashed build assets never change for a given hash → cache
 // them forever. These are the chunks the HTML references.
 // Not in `next dev`: Turbopack rewrites dev chunks under the same file
 // name, so the browser would keep running old code against fresh server
 // HTML (hydration mismatches, edits and styles that never show up).
 const immutableAsset = {
 key: "Cache-Control",
 value: "public, max-age=31536000, immutable",
 };
 // HTML documents must NOT be edge-cached for a year. Next.js's default
 // for static pages is s-maxage=31536000, so a stale CDN copy keeps
 // serving HTML that references JS chunk hashes deleted on a later
 // deploy → 404 chunks → "client-side exception". A short s-maxage with
 // stale-while-revalidate keeps the CDN fast (and shields the origin
 // from load spikes) while letting stale HTML self-heal within ~1 min
 // of a deploy instead of persisting for up to a year.
 const htmlCache = {
 key: "Cache-Control",
 value: "public, max-age=0, s-maxage=60, stale-while-revalidate=60",
 };
 // Real security headers (browsers ignore most of these in <meta>).
 // No strict CSP yet: analytics, maps and WhatsApp embeds would need an
 // audited allow-list first.
 const securityHeaders = [
 { key: "X-Frame-Options", value: "SAMEORIGIN" },
 { key: "X-Content-Type-Options", value: "nosniff" },
 { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
 { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
 { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
 ];
 // Leftover e-commerce template pages and the admin area: reachable, but
 // thin and off-topic for a cargo site, so keep them out of search results.
 const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
 const privatePages = ["/cart", "/my-orders", "/order-placed", "/add-address", "/seller/:path*", "/product/:path*", "/admin/:path*"];
 return [
 { source: "/:path*", headers: securityHeaders },
 ...privatePages.map((source) => ({ source, headers: noindex })),
 { source: "/robots.txt", headers: [crawlerCache] },
 { source: "/sitemap.xml", headers: [crawlerCache] },
 ...(isDev ? [] : [{ source: "/_next/static/:path*", headers: [immutableAsset] }]),
 // Page documents only: skip _next internals, /api, /admin, and any
 // path with a file extension (static files keep their own caching).
 { source: "/((?!_next/|api/|admin|.*\\.).*)", headers: [htmlCache] },
 ];
 },
 // Canonicalize to the bare apex host. https://www.r-zoneenterprises.com
 // otherwise serves a full 200 duplicate of the site while every canonical
 // tag, the sitemap, and robots.txt point at the apex so Google has to
 // guess the two hosts are the same page ("Page with redirect" / duplicate
 // host noise in Search Console) and there are two separate CDN caches to
 // keep in sync. A single 301 collapses everything onto one canonical URL.
 async redirects() {
 return [
 {
 source: "/:path*",
 has: [{ type: "host", value: "www.r-zoneenterprises.com" }],
 destination: "https://r-zoneenterprises.com/:path*",
 // 301 (not the default 308) to match the existing http→https
 // redirects and give the clearest canonicalization signal.
 statusCode: 301,
 },
 // Consolidated 2026-10-19. These posts competed with a stronger page for
 // the same searches (keyword cannibalisation), so Google kept swapping
 // between them and both lost clicks. Each one's unique content was folded
 // into the page it now redirects to.
 { source: "/blog/cargo-from-uk-to-nigeria", destination: "/cargo-from-uk-to-nigeria", permanent: true },
 { source: "/blog/sending-cargo-to-nigeria-from-uk", destination: "/cargo-from-uk-to-nigeria", permanent: true },
 { source: "/blog/cargo-to-nigeria-from-uk", destination: "/blog/how-long-shipping-uk-to-nigeria-takes", permanent: true },
 { source: "/blog/sea-cargo-to-nigeria-from-uk", destination: "/blog/sea-freight-uk-to-nigeria", permanent: true },
 { source: "/blog/cheap-cargo-rates-uk-to-nigeria", destination: "/blog/cheapest-cargo-company-uk-to-nigeria", permanent: true },
 { source: "/blog/fast-cargo-to-nigeria-from-uk", destination: "/blog/air-freight-uk-to-nigeria", permanent: true },
 { source: "/blog/how-door-to-door-cargo-to-nigeria-works", destination: "/blog/door-to-door-shipping-uk-to-nigeria", permanent: true },
 { source: "/blog/cost-to-ship-a-car-to-nigeria-from-uk", destination: "/blog/car-shipping-uk-to-nigeria", permanent: true },
 { source: "/blog/r-zone-cargo-insurance-plan", destination: "/blog/marine-cargo-insurance-uk-to-nigeria", permanent: true },
 // Old blog URLs from the previous blog, kept alive so their rankings
 // and backlinks pass to the current articles.
 { source: "/blog/air-freight-vs-sea-freight-ultimate-guide", destination: "/blog/air-freight-vs-sea-freight-nigeria", permanent: true },
 { source: "/blog/apapa-port-what-shippers-need-to-know", destination: "/blog/apapa-port-delays-nigeria-shipping", permanent: true },
 { source: "/blog/how-to-pack-cargo-nigeria-professionally", destination: "/blog/how-to-pack-cargo-for-shipping-to-nigeria", permanent: true },
 { source: "/blog/nigeria-customs-duty-complete-guide-2026", destination: "/blog/nigeria-customs-duty-guide", permanent: true },
 { source: "/blog/rzone-expanded-air-schedule-2026", destination: "/blog/r-zone-cargo-air-freight-schedule-uk-nigeria", permanent: true },
 { source: "/blog/rzone-107-five-star-reviews-milestone", destination: "/blog/r-zone-cargo-reviews-uk-nigeria-shipping", permanent: true },
 { source: "/blog/nigerian-diaspora-shipping-guide-uk", destination: "/cargo-from-uk-to-nigeria", permanent: true },
 { source: "/blog/nafdac-requirements-food-exports-nigeria", destination: "/blog/sending-food-from-uk-to-nigeria-nafdac", permanent: true },
 { source: "/blog/uk-cargo-collection-areas-for-nigeria", destination: "/blog/cargo-to-nigeria-from-london-and-england", permanent: true },

 // Old WordPress service URLs. They are still indexed and were linked from
 // the footer and the business-solutions page, which is what Google reported
 // as "Not found (404)". Each one now 301s to the page that replaced it.
 { source: "/air-freight", destination: "/services#air-freight", permanent: true },
 { source: "/sea-shipping-to-nigeria", destination: "/services#sea-shipping-to-nigeria", permanent: true },
 { source: "/door-to-door-cargo", destination: "/services#door-to-door-cargo", permanent: true },
 { source: "/customs-clearance", destination: "/services#customs-clearance", permanent: true },
 { source: "/warehousing", destination: "/services#warehousing", permanent: true },
 { source: "/cargo-handling", destination: "/services#cargo-handling", permanent: true },
 { source: "/importation-from-nigeria", destination: "/importation", permanent: true },
 { source: "/naija-shipping", destination: "/cargo-from-uk-to-nigeria", permanent: true },
 { source: "/prices", destination: "/schedulesprices", permanent: true },
 { source: "/pricing", destination: "/schedulesprices", permanent: true },
 { source: "/price-guide", destination: "/priceguide", permanent: true },
 { source: "/why-rzone", destination: "/about", permanent: true },
 { source: "/industries", destination: "/business-solutions", permanent: true },
 { source: "/news", destination: "/blog", permanent: true },
 { source: "/blog/:slug/amp", destination: "/blog/:slug", permanent: true },
 { source: "/car-shipping", destination: "/blog/car-shipping-uk-to-nigeria", permanent: true },
 { source: "/tracking", destination: "/track", permanent: true },
 { source: "/get-a-quote", destination: "/quote", permanent: true },
 { source: "/request-a-quote", destination: "/quote", permanent: true },
 { source: "/contact-us", destination: "/contact", permanent: true },
 { source: "/about-us", destination: "/about", permanent: true },
 { source: "/faq", destination: "/blog/uk-to-nigeria-cargo-faq", permanent: true },
 { source: "/faqs", destination: "/blog/uk-to-nigeria-cargo-faq", permanent: true },
 { source: "/testimonials", destination: "/blog/r-zone-cargo-reviews-uk-nigeria-shipping", permanent: true },
 { source: "/blog/uk-to-lagos-cargo-complete-guide", destination: "/blog/shipping-from-uk-to-lagos-nigeria", permanent: true },
 { source: "/blog/volumetric-weight-explained", destination: "/blog/what-is-volumetric-weight-freight-nigeria", permanent: true },
 {
 // Retired duplicate: it rendered the cargo-to-nigeria-from-uk article
 // under a second URL. Send its traffic to the live tracking page.
 source: "/blog/uk-to-nigeria-cargo-tracking-guide",
 destination: "/track",
 permanent: true,
 },
 ];
 },
 images: {
 remotePatterns: [
 {
 protocol: 'https',
 hostname: 'res.cloudinary.com',
 pathname: '**',
 },
 {
 protocol: 'https',
 hostname: 'raw.githubusercontent.com',
 pathname: '**',
 },
 {
 protocol: 'https',
 hostname: 'images.unsplash.com',
 pathname: '**',
 },
 ],
 },
};

export default nextConfig;
