"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { NoticeSpacer } from "./ServiceNotice";

export default function ConditionalShell({ children }) {
 const pathname = usePathname();
 const isAdmin = pathname.startsWith("/admin");

 return (
 <>
 {!isAdmin && <Navbar />}
 {/* Same height as the notice bar inside the fixed header, so it hides nothing */}
 {!isAdmin && <NoticeSpacer />}
 <div id="main-content" role="main">
 {children}
 </div>
 {!isAdmin && <Footer />}
 </>
 );
}
