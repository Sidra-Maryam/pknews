"use client";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BreakingNewsTicker from "./BreakingNewsTicker";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const isEditor = pathname.startsWith("/editor");
  const isUrdu = pathname === "/ur" || pathname.startsWith("/ur/");

  return (
    <div dir={isUrdu ? "rtl" : "ltr"} lang={isUrdu ? "ur" : "en"} className={isUrdu ? "lang-ur" : ""}>
      {!isEditor && <Navbar />}
      {!isEditor && <BreakingNewsTicker lang={isUrdu ? "ur" : "en"} />}
      <main>{children}</main>
      {!isEditor && <Footer />}
    </div>
  );
}