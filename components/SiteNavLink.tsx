"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

export default function SiteNavLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("site:navigation-hash", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("site:navigation-hash", sync);
    };
  }, [pathname]);
  const [path, fragment] = href.split("#");
  const active = fragment ? pathname === path && hash === `#${fragment}`
    : (path === "/" ? pathname === "/" && hash !== "#categories" : pathname === path || pathname.startsWith(`${path}/`));
  return <a href={href} className={`nav-link${active ? " active" : ""}`} aria-current={active ? (fragment ? "location" : "page") : undefined}
    onClick={event => {
      const collapse = event.currentTarget.closest(".navbar-collapse");
      if (collapse?.classList.contains("show")) {
        event.currentTarget.closest(".navbar")?.querySelector<HTMLButtonElement>(".navbar-toggler")?.click();
      }
    }}>{children}</a>;
}
