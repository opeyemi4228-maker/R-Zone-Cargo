"use client";

// ─────────────────────────────────────────────────────────────────────────────
// New Year 2027 greeting. A centred pop-up that opens once per visit on the
// customer pages (lib/notices.js) between 1 and 15 January 2027. While the
// delay notice is still running it carries a short reminder about it, so the
// two pop-ups never stack. Delete this file and its usage in Navbar.jsx once
// the window has passed.
// ─────────────────────────────────────────────────────────────────────────────

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Plane, Ship, Sparkles, Users } from "lucide-react";
import { montserrat } from "../lib/fonts";
import { DELAY_NOTICE, NEW_YEAR_GREETING, AUTO_OPEN_PATHS, isWithin } from "../lib/notices";

// Colours and the confetti animation are set inline / in a local <style>, so
// the greeting looks right even when a dev server has not reloaded its CSS.
const RED = "#B91C1C";
const CONFETTI_CSS = `
@keyframes rz-confetti { 0% { transform: translateY(0) rotate(0deg); opacity: 0; } 10% { opacity: 1; } 100% { transform: translateY(300px) rotate(540deg); opacity: 0; } }
.rz-confetti { animation: rz-confetti 4.5s linear infinite; }
@media (prefers-reduced-motion: reduce) { .rz-confetti { animation: none; opacity: 0.6; top: 30%; } }`;

// Fixed positions, so server and client render the same confetti.
const CONFETTI = [
 { l: 6, d: 0, s: 7, c: "#4D4DFF" }, { l: 14, d: 1.6, s: 5, c: "#FFFFFF" },
 { l: 23, d: 0.8, s: 6, c: "#9DB2FF" }, { l: 31, d: 2.4, s: 4, c: "#FFFFFF" },
 { l: 40, d: 0.3, s: 7, c: "#4D4DFF" }, { l: 49, d: 1.9, s: 5, c: "#FFFFFF" },
 { l: 58, d: 1.1, s: 6, c: "#9DB2FF" }, { l: 66, d: 2.8, s: 4, c: "#FFFFFF" },
 { l: 74, d: 0.5, s: 7, c: "#4D4DFF" }, { l: 83, d: 2.1, s: 5, c: "#FFFFFF" },
 { l: 91, d: 1.3, s: 6, c: "#9DB2FF" }, { l: 97, d: 3.1, s: 4, c: "#FFFFFF" },
];

export default function NewYearGreeting() {
 const pathname = usePathname();
 const [open, setOpen] = useState(false);
 const [delayOn, setDelayOn] = useState(false);
 const closeRef = useRef(null);

 useEffect(() => {
 if (!isWithin(NEW_YEAR_GREETING.from, NEW_YEAR_GREETING.until)) return;
 if (!AUTO_OPEN_PATHS.includes(pathname)) return;
 let seen = false;
 try { seen = sessionStorage.getItem(NEW_YEAR_GREETING.seenKey) === "1"; } catch {}
 if (seen) return;
 setDelayOn(isWithin(null, DELAY_NOTICE.until));
 const t = setTimeout(() => setOpen(true), 600);
 return () => clearTimeout(t);
 }, [pathname]);

 const close = useCallback(() => {
 setOpen(false);
 try {
 sessionStorage.setItem(NEW_YEAR_GREETING.seenKey, "1");
 // The greeting carried the delay reminder, so the delay pop-up does not
 // need to open by itself on the next page of this visit.
 sessionStorage.setItem(DELAY_NOTICE.seenKey, "1");
 } catch {}
 }, []);

 const openDelayNotice = () => {
 close();
 window.dispatchEvent(new Event(DELAY_NOTICE.openEvent));
 };

 useEffect(() => {
 if (!open) return;
 const onKey = (e) => { if (e.key === "Escape") close(); };
 document.addEventListener("keydown", onKey);
 const prev = document.body.style.overflow;
 document.body.style.overflow = "hidden";
 closeRef.current?.focus();
 return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
 }, [open, close]);

 if (!open) return null;
 return (
 <div className={`${montserrat.variable} font-[family-name:var(--font-montserrat)] fixed inset-0 z-[80] flex items-center justify-center p-4`} role="presentation">
 <div className="absolute inset-0 bg-[#00112E]/65 backdrop-blur-[2px]" onClick={close} aria-hidden="true" />
 <div
 role="dialog"
 aria-modal="true"
 aria-labelledby="new-year-title"
 aria-describedby="new-year-body"
 className="relative max-h-[calc(100dvh-2rem)] w-full max-w-[540px] overflow-y-auto bg-white shadow-[0_40px_100px_-30px_rgba(0,17,46,0.7)]"
 >
 {/* Celebration header */}
 <div className="relative overflow-hidden px-6 pb-8 pt-9 text-center text-white" style={{ background: "linear-gradient(135deg,#00112E 0%,#000f89 70%,#0000CD 100%)" }}>
 <style>{CONFETTI_CSS}</style>
 <div className="pointer-events-none absolute inset-0" aria-hidden="true">
 {CONFETTI.map((p, i) => (
 <span
 key={i}
 className="rz-confetti absolute top-[-12px] block"
 style={{ left: `${p.l}%`, width: p.s, height: p.s * 1.6, background: p.c, animationDelay: `${p.d}s` }}
 />
 ))}
 <span className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#4D4DFF]/25 blur-3xl" />
 <span className="absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-[#0000FF]/25 blur-3xl" />
 </div>
 <p className="relative inline-flex items-center gap-2 border border-white/25 bg-white/10 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-white">
 <Sparkles size={13} aria-hidden="true" /> Happy New Year
 </p>
 <p className="relative mt-4 text-[72px] font-extrabold leading-none tracking-[-0.05em] text-white drop-shadow-[0_8px_30px_rgba(77,77,255,0.55)] sm:text-[88px]" aria-hidden="true">
 2027
 </p>
 <h2 id="new-year-title" className="relative mt-3 text-[21px] font-extrabold leading-snug tracking-[-0.02em] text-white sm:text-[24px]">
 Welcome to 2027
 </h2>
 </div>

 <div id="new-year-body" className="space-y-4 px-6 pb-2 pt-6 text-center text-[15px] leading-[1.7] text-[#1F2937] sm:px-8">
 <p>
 Thank you for trusting R-Zone with your cargo in 2026. This year we are here to serve you
 <strong className="text-[#000f89]"> even better than ever</strong>.
 </p>
 <ul className="grid grid-cols-3 gap-2 text-[12.5px] font-semibold leading-snug text-[#00112E]">
 <li className="flex flex-col items-center gap-1.5 bg-[#F6FAFF] px-2 py-3 ring-1 ring-[#E3EAF7]">
 <Plane size={18} className="text-[#000f89]" aria-hidden="true" /> Air every Friday
 </li>
 <li className="flex flex-col items-center gap-1.5 bg-[#F6FAFF] px-2 py-3 ring-1 ring-[#E3EAF7]">
 <Ship size={18} className="text-[#000f89]" aria-hidden="true" /> Weekly sea sailings
 </li>
 <li className="flex flex-col items-center gap-1.5 bg-[#F6FAFF] px-2 py-3 ring-1 ring-[#E3EAF7]">
 <Users size={18} className="text-[#000f89]" aria-hidden="true" /> Teams in UK and Lagos
 </li>
 </ul>
 <p>
 From all of us at R-Zone, we wish you and your family a happy, healthy and prosperous New Year.
 </p>
 </div>

 {delayOn && (
 <div className="mx-6 mt-4 flex items-start gap-3 bg-[#F9FAFB] px-4 py-3 text-left sm:mx-8" style={{ borderLeft: `4px solid ${RED}` }}>
 <AlertTriangle size={17} className="mt-0.5 flex-shrink-0" style={{ color: RED }} aria-hidden="true" />
 <p className="text-[13.5px] leading-[1.6] text-[#1F2937]">
 <strong style={{ color: RED }}>Important:</strong> shipments on invoices 5321 to 5419 (late-October
 sea container) are due for delivery in the first week of January.{" "}
 <button type="button" onClick={openDelayNotice} className="font-bold underline underline-offset-2" style={{ color: RED }}>
 Read the notice
 </button>
 </p>
 </div>
 )}

 <div className="flex flex-col gap-2.5 px-6 pb-6 pt-5 sm:flex-row sm:px-8">
 <Link
 href="/quote"
 onClick={close}
 className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#000f89] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#0000CD]"
 >
 Get a quote <ArrowRight size={16} aria-hidden="true" />
 </Link>
 <button
 ref={closeRef}
 type="button"
 onClick={close}
 className="inline-flex min-h-[48px] flex-1 items-center justify-center border border-[#000f89]/25 px-6 text-[15px] font-bold text-[#000f89] transition-colors hover:border-[#000f89] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000f89] focus-visible:ring-offset-2"
 >
 Thank you
 </button>
 </div>
 </div>
 </div>
 );
}
