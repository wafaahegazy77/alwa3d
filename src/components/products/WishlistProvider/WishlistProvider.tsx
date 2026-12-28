"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./WishlistProvider.module.scss";

type WishlistState = {
  ids: Set<number>;
  pending: Set<number>;
  ready: boolean;
  toggle: (id: number) => Promise<void>;
};

const WishlistContext = createContext<WishlistState | null>(null);

export function WishlistProvider({ children, loggedIn }: { children: React.ReactNode; loggedIn: boolean }) {
  const router = useRouter();
  const [ids, setIds] = useState<Set<number>>(new Set());
  const [pending, setPending] = useState<Set<number>>(new Set());
  const pendingRef = useRef(new Set<number>());
  const [status, setStatus] = useState<"loading" | "guest" | "ready" | "error">(loggedIn ? "loading" : "guest");
  const [notice, setNotice] = useState("");
  const loadError = useRef("");

  const load = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await fetch("/api/wishlist", { signal, cache: "no-store" });
      if (response.status === 401) { setStatus("guest"); return "guest" as const; }
      const result = await response.json();
      if (!response.ok || !result.success || !Array.isArray(result.ids)) throw new Error(result.message || "تعذر تحميل المفضلة.");
      setIds(new Set(result.ids));
      setStatus("ready");
      return "ready" as const;
    } catch (error) {
      if (!signal?.aborted) {
        loadError.current = error instanceof Error ? error.message : "تعذر تحميل المفضلة.";
        setStatus("error");
      }
      return "error" as const;
    }
  }, []);

  useEffect(() => {
    if (!loggedIn) return;
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, [load, loggedIn]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 4000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const toggle = useCallback(async (id: number) => {
    const currentStatus = status === "error" ? await load() : status;
    if (currentStatus === "guest") {
      const next = window.location.pathname + window.location.search;
      window.location.assign(`/auth?next=${encodeURIComponent(next)}`);
      return;
    }
    if (currentStatus !== "ready") {
      if (currentStatus === "error") setNotice(loadError.current || "تعذر تحميل المفضلة.");
      return;
    }
    if (pendingRef.current.has(id)) return;
    pendingRef.current.add(id);
    setPending(new Set(pendingRef.current));
    try {
      const response = await fetch(`/api/wishlist/${id}`, { method: "POST" });
      const result = await response.json().catch(() => null);
      if (response.status === 401) {
        window.location.assign(`/auth?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
        return;
      }
      if (!response.ok || !result?.success || typeof result.data?.is_in_wishlist !== "boolean") {
        throw new Error(result?.message || "تعذر تحديث المفضلة.");
      }
      const added = result.data.is_in_wishlist;
      setIds(previous => {
        const updated = new Set(previous);
        if (added) updated.add(id); else updated.delete(id);
        return updated;
      });
      setNotice(added ? "تمت الإضافة إلى المفضلة" : "تمت الإزالة من المفضلة");
      if (window.location.pathname === "/profile/wishlist") router.refresh();
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "تعذر تحديث المفضلة.");
    } finally {
      pendingRef.current.delete(id);
      setPending(new Set(pendingRef.current));
    }
  }, [status, router, load]);

  return <WishlistContext.Provider value={{ ids, pending, ready: status !== "loading", toggle }}>
    {children}
    {notice && <div className={styles.notice} role="status">{notice}</div>}
  </WishlistContext.Provider>;
}

export function useWishlist() {
  const state = useContext(WishlistContext);
  if (!state) throw new Error("WishlistButton requires WishlistProvider");
  return state;
}
