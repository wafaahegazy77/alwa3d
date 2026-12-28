"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

export default function SiteNavLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  const [section, setSection] = useState("");
  useEffect(() => {
    const sync = (event: Event) => setSection((event as CustomEvent<string>).detail);
    window.addEventListener("site:section", sync);
    return () => window.removeEventListener("site:section", sync);
  }, []);
  const [path, fragment] = href.split("#");
  const active = fragment ? pathname === path && section === fragment
    : path === "/" ? pathname === "/" && !section : pathname === path || pathname.startsWith(`${path}/`);
  return <a href={href} className={`nav-link${active ? " active" : ""}`} aria-current={active ? (fragment ? "location" : "page") : undefined}>{children}</a>;
}
