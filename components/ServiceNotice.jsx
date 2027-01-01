"use client";

// ─────────────────────────────────────────────────────────────────────────────
// Service notice: delay to the sea container loaded at the end of October 2026.
//
// Shown site-wide as a centred bar at the top of the fixed header (NoticeBar)
// with a matching spacer under the header (NoticeSpacer) so no page content is
// hidden; as a centred pop-up (NoticeModal) once per visit on customer pages
// and whenever the bar is tapped; and in full on /track and /contact
// (NoticeDetails).
//
// The bar has a fixed height (h-14 on phones and tablets, h-10 from lg up) and
// clamps its text, so the spacer always matches it exactly and nothing jumps.
//
// It hides itself after SHOW_UNTIL. Once the container has been delivered,
// delete this notice (and its usages in Navbar, ConditionalShell, /track and
// /contact) rather than leaving it to expire.
// ─────────────────────────────────────────────────────────────────────────────

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AlertTriangle, ChevronRight, Phone, MessageCircle, Mail } from "lucide-react";
import { montserrat } from "../lib/fonts";
import { DELAY_NOTICE, NEW_YEAR_GREETING, AUTO_OPEN_PATHS, isWithin } from "../lib/notices";

const SHOW_UNTIL = DELAY_NOTICE.until;

function useNoticeActive() {
 // Renders on the server and on first paint, then hides after the end date.
 const [active, setActive] = useState(true);
 useEffect(() => {
 if (Date.now() >= Date.parse(SHOW_UNTIL)) setActive(false);
 }, []);
 return active;
}

const OPEN_EVENT = DELAY_NOTICE.openEvent;
const SEEN_KEY = DELAY_NOTICE.seenKey;

// Auto-open pages live in lib/notices.js (blog posts excluded for SEO).

export function NoticeBar() {
 const active = useNoticeActive();
 if (!active) return null;
 return (
 <button
 type="button"
 onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
 className={`${montserrat.variable} font-[family-name:var(--font-montserrat)] block h-14 w-full border-b border-[#991B1B] bg-[#B91C1C] text-white transition-[filter] hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white lg:h-10`}
 aria-haspopup="dialog"
 style={{ backgroundColor: "#B91C1C", color: "#FFFFFF" }}
 aria-label="Important notice: shipments on invoice numbers 5321 to 5419, on the sea container loaded at the end of October, are delayed until the first week of January. Read the notice."
 >
 <span className="mx-auto flex h-full max-w-[1400px] items-center justify-center gap-2 px-4 text-center sm:px-8">
 <AlertTriangle size={16} className="flex-shrink-0 text-white" aria-hidden="true" />
 <span className="line-clamp-2 text-[12.5px] font-semibold leading-[18px] lg:line-clamp-1 lg:text-[13px]">
 <span className="sm:hidden">
 <strong className="font-extrabold">Important:</strong> invoices 5321 to 5419 delayed to early January.
 </span>
 <span className="hidden sm:inline lg:hidden">
 <strong className="font-extrabold">Important:</strong> invoices 5321 to 5419 (late-October sea container) are delayed until early January.
 </span>
 <span className="hidden lg:inline xl:hidden">
 <strong className="font-extrabold">Important notice:</strong> invoices 5321 to 5419 on our late-October sea container are delayed until the first week of January.
 </span>
 <span className="hidden xl:inline">
 <strong className="font-extrabold">Important notice:</strong> the late-October sea container (invoices 5321 to 5419) is delayed by the shipping line until the first week of January.
 </span>
 </span>
 <span className="flex flex-shrink-0 items-center gap-0.5 text-[12.5px] font-bold underline underline-offset-2 lg:text-[13px]">
 <span className="hidden sm:inline">Read notice</span>
 <ChevronRight size={15} aria-hidden="true" />
 </span>
 </span>
 </button>
 );
}

export function NoticeModal() {
 const active = useNoticeActive();
 const pathname = usePathname();
 const [open, setOpen] = useState(false);
 const closeRef = useRef(null);

 // Open automatically once per visit on customer pages; always on request.
 useEffect(() => {
 if (!active) return;
 const onOpen = () => setOpen(true);
 window.addEventListener(OPEN_EVENT, onOpen);
 let timer;
 let seen = false;
 try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; } catch {}
 // While the New Year greeting runs, it is the pop-up that opens by itself.
 const greetingOn = isWithin(NEW_YEAR_GREETING.from, NEW_YEAR_GREETING.until);
 if (!seen && !greetingOn && AUTO_OPEN_PATHS.includes(pathname)) timer = setTimeout(() => setOpen(true), 600);
 return () => { window.removeEventListener(OPEN_EVENT, onOpen); clearTimeout(timer); };
 }, [active, pathname]);

 const close = useCallback(() => {
 setOpen(false);
 try { sessionStorage.setItem(SEEN_KEY, "1"); } catch {}
 }, []);

 // Escape closes; focus the main button; lock page scroll while open.
 useEffect(() => {
 if (!open) return;
 const onKey = (e) => { if (e.key === "Escape") close(); };
 document.addEventListener("keydown", onKey);
 const prev = document.body.style.overflow;
 document.body.style.overflow = "hidden";
 closeRef.current?.focus();
 return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
 }, [open, close]);

 if (!active || !open) return null;
 return (
 <div className={`${montserrat.variable} font-[family-name:var(--font-montserrat)] fixed inset-0 z-[80] flex items-center justify-center p-4`} role="presentation">
 <div className="absolute inset-0 bg-[#00112E]/60 backdrop-blur-[2px]" onClick={close} aria-hidden="true" />
 <div
 role="dialog"
 aria-modal="true"
 aria-labelledby="notice-modal-title"
 aria-describedby="notice-modal-body"
 className="relative max-h-[calc(100dvh-2rem)] w-full max-w-[520px] overflow-y-auto rounded-none bg-white shadow-[0_40px_100px_-30px_rgba(0,17,46,0.6)]"
 >
 <div className="flex flex-col items-center bg-[#B91C1C] px-6 pb-6 pt-7 text-center">
 <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-none bg-white text-[#B91C1C]">
 <AlertTriangle size={22} aria-hidden="true" />
 </span>
 <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-white/85">Important notice</p>
 <h2 id="notice-modal-title" className="mt-1 text-[20px] font-extrabold leading-snug tracking-[-0.02em] text-white sm:text-[22px]">
 Delay to our late-October sea container
 </h2>
 </div>

 <div id="notice-modal-body" className="space-y-3.5 px-6 py-6 text-center text-[15px] leading-[1.7] text-[#1F2937] sm:px-8">
 <p>
 We are sorry to let you know that the sea container loaded at the <strong>end of October</strong> has
 been delayed by the shipping line. Delivery will now <strong className="text-[#B91C1C]">not take place until the first week of
 January 2027</strong>.
 </p>
 <p>
 On behalf of the shipping line, we sincerely apologise for this disappointing news and for the
 inconvenience it causes you and your families.
 </p>
 <div className="border-2 border-[#B91C1C] bg-white px-4 py-3">
 <p className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#B91C1C]">Affected shipments</p>
 <p className="mt-0.5 text-[18px] font-extrabold text-[#00112E]">Invoice numbers 5321 to 5419</p>
 </div>
 <p className="text-[14px] text-[#4B5563]">
 If your invoice number is in this range, contact us and quote it for the latest update.
 </p>
 </div>

 <div className="flex flex-col gap-2.5 px-6 pb-6 sm:px-8">
 <div className="grid grid-cols-2 gap-2.5">
 <a href="tel:+448007720864" className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-none border border-[#B91C1C]/30 px-4 text-[14px] font-bold text-[#B91C1C] transition-colors hover:border-[#B91C1C] hover:bg-[#B91C1C] hover:text-white">
 <Phone size={15} aria-hidden="true" /> Call us
 </a>
 <a href="https://wa.me/447915647119" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-none border border-[#B91C1C]/30 px-4 text-[14px] font-bold text-[#B91C1C] transition-colors hover:border-[#B91C1C] hover:bg-[#B91C1C] hover:text-white">
 <MessageCircle size={15} aria-hidden="true" /> WhatsApp
 </a>
 </div>
 <button
 ref={closeRef}
 type="button"
 onClick={close}
 className="inline-flex min-h-[48px] items-center justify-center rounded-none bg-[#B91C1C] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#991B1B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] focus-visible:ring-offset-2"
 >
 I understand
 </button>
 </div>
 </div>
 </div>
 );
}

export function NoticeSpacer() {
 const active = useNoticeActive();
 return active ? <div className="h-14 lg:h-10" aria-hidden="true" /> : null;
}

export function NoticeDetails({ className = "" }) {
 const active = useNoticeActive();
 if (!active) return null;
 return (
 <section
 id="service-notice"
 aria-labelledby="service-notice-heading"
 className={`${montserrat.variable} font-[family-name:var(--font-montserrat)] scroll-mt-40 ${className}`}
 >
 <div className="mx-auto max-w-[920px] overflow-hidden rounded-none border border-[#B91C1C] bg-white shadow-[0_24px_50px_-30px_rgba(0,17,46,0.35)]">
 <div className="flex items-center gap-3 bg-[#B91C1C] px-5 py-4 sm:px-7">
 <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-none bg-white text-[#B91C1C]">
 <AlertTriangle size={17} aria-hidden="true" />
 </span>
 <div>
 <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-white/85">Important notice</p>
 <h2 id="service-notice-heading" className="text-[17px] font-extrabold leading-snug tracking-[-0.02em] text-white sm:text-[19px]">
 Delay to our late-October sea container
 </h2>
 </div>
 </div>

 <div className="space-y-4 px-5 py-6 text-[15px] leading-[1.75] text-[#1F2937] sm:px-7">
 <p>
 We are sorry to let you know that the sea container loaded at the <strong>end of October</strong> has
 been delayed by the shipping line. Delivery will now <strong className="text-[#B91C1C]">not take place until the first week of
 January 2027</strong>.
 </p>
 <p>
 We know many of you were expecting this cargo before Christmas, and we understand how disappointing
 this news is. On behalf of the shipping line, we sincerely apologise for the delay and for the
 inconvenience it causes you and your families.
 </p>

 <ul className="space-y-2 rounded-none border-l-4 border-[#B91C1C] bg-[#F9FAFB] p-4">
 <li className="flex gap-2.5">
 <span className="mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-none bg-[#B91C1C]" aria-hidden="true" />
 <span>This notice applies only to shipments on <strong>invoice numbers 5321 to 5419</strong>, on the sea container loaded at the end of October.</span>
 </li>
 <li className="flex gap-2.5">
 <span className="mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-none bg-[#B91C1C]" aria-hidden="true" />
 <span>Delivery is now expected in the <strong>first week of January 2027</strong>.</span>
 </li>
 <li className="flex gap-2.5">
 <span className="mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-none bg-[#B91C1C]" aria-hidden="true" />
 <span>If your invoice number is in this range, please contact us and quote it for the latest update.</span>
 </li>
 </ul>

 <p>Thank you for your patience and understanding.</p>
 <p className="font-semibold text-[#00112E]">The R-Zone Cargo Team</p>

 <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap">
 <a
 href="tel:+448007720864"
 className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-none bg-[#B91C1C] px-5 text-[14px] font-bold text-white transition-colors hover:bg-[#991B1B]"
 >
 <Phone size={15} aria-hidden="true" /> Call +44 (0) 800 772 0864
 </a>
 <a
 href="https://wa.me/447915647119"
 target="_blank"
 rel="noopener noreferrer"
 className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-none border border-[#B91C1C]/30 bg-white px-5 text-[14px] font-bold text-[#B91C1C] transition-colors hover:border-[#B91C1C]"
 >
 <MessageCircle size={15} aria-hidden="true" /> WhatsApp us
 </a>
 <a
 href="mailto:info@r-zoneenterprises.com"
 className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-none border border-[#B91C1C]/30 bg-white px-5 text-[14px] font-bold text-[#B91C1C] transition-colors hover:border-[#B91C1C]"
 >
 <Mail size={15} aria-hidden="true" /> Email us
 </a>
 </div>
 </div>
 </div>
 </section>
 );
}
