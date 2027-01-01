// lib/notices.js
// ─────────────────────────────────────────────────────────────────────────────
// Shared settings for the site-wide pop-ups, so they never stack:
//   • the delay notice (components/ServiceNotice.jsx), and
//   • the New Year greeting (components/NewYearGreeting.jsx).
// While the greeting is running it is the one pop-up that opens by itself; it
// carries a short delay reminder, and the red bar still opens the full notice.
// ─────────────────────────────────────────────────────────────────────────────

export const DELAY_NOTICE = {
  until: "2027-01-11T00:00:00Z",
  openEvent: "rz-open-service-notice",
  seenKey: "rz-notice-oct-2026-seen",
};

export const NEW_YEAR_GREETING = {
  from: "2027-01-01T00:00:00Z",
  until: "2027-01-16T00:00:00Z",
  seenKey: "rz-greeting-2027-seen",
};

// Pop-ups open by themselves only on the pages existing customers use. Blog
// posts are excluded: Google penalises pop-ups that cover the page for
// visitors arriving from search.
export const AUTO_OPEN_PATHS = ["/", "/track", "/contact", "/quote", "/schedulesprices"];

export function isWithin(from, until, now = Date.now()) {
  return (!from || now >= Date.parse(from)) && now < Date.parse(until);
}
