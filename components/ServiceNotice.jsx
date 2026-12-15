"use client";

// ─────────────────────────────────────────────────────────────────────────────
// Service notice: delay to the sea container loaded at the end of October 2026.
//
// Shown site-wide as a bar at the top of the fixed header (NoticeBar), with a
// matching spacer under the header (NoticeSpacer) so no page content is
// hidden, and in full on /track and /contact (NoticeDetails).
//
// The bar has a fixed height (h-14 on phones and tablets, h-10 from lg up) and
// clamps its text, so the spacer always matches it exactly and nothing jumps.
//
// It hides itself after SHOW_UNTIL. Once the container has been delivered,
// delete this notice (and its three usages) rather than leaving it to expire.
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ChevronRight, Phone, MessageCircle, Mail } from "lucide-react";

const SHOW_UNTIL = "2027-01-11T00:00:00Z";

function useNoticeActive() {
 // Renders on the server and on first paint, then hides after the end date.
 const [active, setActive] = useState(true);
 useEffect(() => {
 if (Date.now() >= Date.parse(SHOW_UNTIL)) setActive(false);
 }, []);
 return active;
}

export function NoticeBar() {
 const active = useNoticeActive();
 if (!active) return null;
 return (
 <Link
 href="/track#service-notice"
 className="block h-14 border-b border-[#F3C98B] bg-[#FFF4E5] text-[#6B3A00] transition-colors hover:bg-[#FFEBCF] lg:h-10"
 aria-label="Important notice: the sea container loaded at the end of October has been delayed. Delivery is now expected in the first week of January. Read the full notice."
 >
 <span className="mx-auto flex h-full max-w-[1400px] items-center gap-2.5 px-4 sm:px-8 xl:px-10">
 <AlertTriangle size={16} className="flex-shrink-0 text-[#B45309]" aria-hidden="true" />
 <span className="line-clamp-2 flex-1 text-[12.5px] font-semibold leading-[18px] lg:line-clamp-1 lg:text-[13px]">
 <span className="sm:hidden">
 <strong className="font-extrabold">Important:</strong> late-October sea container delayed to early January.
 </span>
 <span className="hidden sm:inline lg:hidden">
 <strong className="font-extrabold">Important:</strong> our late-October sea container is delayed until early January.
 </span>
 <span className="hidden lg:inline xl:hidden">
 <strong className="font-extrabold">Important notice:</strong> our late-October sea container is delayed. Delivery is now expected in the first week of January.
 </span>
 <span className="hidden xl:inline">
 <strong className="font-extrabold">Important notice:</strong> the sea container loaded at the end of October has been delayed by the shipping line. Delivery is now expected in the first week of January.
 </span>
 </span>
 <span className="flex flex-shrink-0 items-center gap-0.5 text-[12.5px] font-bold underline underline-offset-2 lg:text-[13px]">
 <span className="hidden sm:inline">Read notice</span>
 <ChevronRight size={15} aria-hidden="true" />
 </span>
 </span>
 </Link>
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
 className={`scroll-mt-40 ${className}`}
 >
 <div className="mx-auto max-w-[920px] overflow-hidden rounded-[20px] border border-[#F3C98B] bg-[#FFF9F0] shadow-[0_24px_50px_-30px_rgba(0,17,46,0.35)]">
 <div className="flex items-center gap-3 border-b border-[#F3C98B] bg-[#FFF4E5] px-5 py-4 sm:px-7">
 <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#B45309] text-white">
 <AlertTriangle size={17} aria-hidden="true" />
 </span>
 <div>
 <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#B45309]">Important notice</p>
 <h2 id="service-notice-heading" className="text-[17px] font-extrabold leading-snug tracking-[-0.02em] text-[#00112E] sm:text-[19px]">
 Delay to our late-October sea container
 </h2>
 </div>
 </div>

 <div className="space-y-4 px-5 py-6 text-[15px] leading-[1.75] text-[#1F2937] sm:px-7">
 <p>
 We are sorry to let you know that the sea container loaded at the <strong>end of October</strong> has
 been delayed by the shipping line. Delivery will now <strong>not take place until the first week of
 January 2027</strong>.
 </p>
 <p>
 We know many of you were expecting this cargo before Christmas, and we understand how disappointing
 this news is. On behalf of the shipping line, we sincerely apologise for the delay and for the
 inconvenience it causes you and your families.
 </p>

 <ul className="space-y-2 rounded-[14px] bg-white p-4 ring-1 ring-[#F3E2C7]">
 <li className="flex gap-2.5">
 <span className="mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#B45309]" aria-hidden="true" />
 <span>This notice applies only to the <strong>sea container loaded at the end of October</strong>.</span>
 </li>
 <li className="flex gap-2.5">
 <span className="mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#B45309]" aria-hidden="true" />
 <span>Delivery is now expected in the <strong>first week of January 2027</strong>.</span>
 </li>
 <li className="flex gap-2.5">
 <span className="mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#B45309]" aria-hidden="true" />
 <span>If you have cargo on this container, please contact us with your booking reference for the latest update.</span>
 </li>
 </ul>

 <p>Thank you for your patience and understanding.</p>
 <p className="font-semibold text-[#00112E]">The R-Zone Cargo Team</p>

 <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap">
 <a
 href="tel:+448007720864"
 className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#000f89] px-5 text-[14px] font-bold text-white transition-colors hover:bg-[#0000CD]"
 >
 <Phone size={15} aria-hidden="true" /> Call +44 (0) 800 772 0864
 </a>
 <a
 href="https://wa.me/447915647119"
 target="_blank"
 rel="noopener noreferrer"
 className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#000f89]/25 bg-white px-5 text-[14px] font-bold text-[#000f89] transition-colors hover:border-[#000f89]"
 >
 <MessageCircle size={15} aria-hidden="true" /> WhatsApp us
 </a>
 <a
 href="mailto:info@r-zoneenterprises.com"
 className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#000f89]/25 bg-white px-5 text-[14px] font-bold text-[#000f89] transition-colors hover:border-[#000f89]"
 >
 <Mail size={15} aria-hidden="true" /> Email us
 </a>
 </div>
 </div>
 </div>
 </section>
 );
}
