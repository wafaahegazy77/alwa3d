"use client";
import type { FormEvent, ReactNode } from "react";
import { parseFilters, productsHref } from "@/lib/utils/product-query.mjs";
import { useListing } from "../context/ListingContext";

export default function ListingForm({ children, className, autoSubmit = false, label }: { children: ReactNode; className?: string; autoSubmit?: boolean; label: string }) {
  const { go } = useListing();
  const send = (form: HTMLFormElement) => {
    const params: Record<string, string[]> = {};
    for (const [key, value] of new FormData(form)) (params[key] ??= []).push(String(value));
    go(productsHref(parseFilters(params)));
  };
  return (
    <form className={className} action="/products" method="get" aria-label={label}
      onSubmit={(event: FormEvent<HTMLFormElement>) => { event.preventDefault(); send(event.currentTarget); }}
      onChange={autoSubmit ? (event) => send(event.currentTarget) : undefined}>
      {children}
    </form>
  );
}
