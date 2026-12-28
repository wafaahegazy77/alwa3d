"use client";
import { createContext, useContext } from "react";
type Navigation = { pending: boolean; go: (href: string) => void };
export const ListingContext = createContext<Navigation | null>(null);
export const useListing = () => useContext(ListingContext)!;
