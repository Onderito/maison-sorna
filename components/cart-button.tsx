"use client";

import { useCart } from "./cart-provider";

export default function CartButton({ className, onClick, iconOnly = false }: { className?: string; onClick?: () => void; iconOnly?: boolean }) {
  const { cart, isOpen, openCart } = useCart();
  const count = cart?.totalQuantity ?? 0;
  return <button type="button" className={className} aria-haspopup="dialog" aria-expanded={isOpen}
    aria-label={`Ouvrir le panier${count ? `, ${count} ${count > 1 ? "articles" : "article"}` : ""}`}
    onClick={() => { if (onClick) onClick(); else void openCart(); }}>
    {iconOnly ? (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 8h14l1 13H4L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </svg>
    ) : "Panier"}{count > 0 && <> <span>({count})</span></>}
  </button>;
}
