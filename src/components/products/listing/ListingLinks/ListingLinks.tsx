"use client";
import type { ReactNode } from "react";
import { useListing } from "../context/ListingContext";

export default function ListingLinks({ children, className }: { children: ReactNode; className?: string }) {
  const { go } = useListing();
  return (
    <div className={className} onClick={(event) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="/products?"], a[href="/products"]');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
      event.preventDefault();
      go(link.getAttribute("href")!);
    }}>{children}</div>
  );
}
