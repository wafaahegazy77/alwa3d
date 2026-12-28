"use client";
import { useWishlist } from "../WishlistProvider/WishlistProvider";

export default function WishlistButton({ productId, className = "fav_butn butn sm_butn white_butn" }: { productId: number; className?: string }) {
  const state = useWishlist();
  const active = state.ids.has(productId);
  return <button type="button" data-wishlist-toggle="" className={`${className}${active ? " active" : ""}`}
    aria-label={active ? "إزالة من المفضلة" : "إضافة إلى المفضلة"} aria-pressed={active}
    disabled={!state.ready || state.pending.has(productId)} onClick={() => void state.toggle(productId)}>
    <i className="fa-light fa-heart" aria-hidden="true"></i>
  </button>;
}
