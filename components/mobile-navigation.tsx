"use client";

import { TransitionLink as Link } from "@/components/page-transition";
import { useEffect, useRef, useState } from "react";

import CartButton from "./cart-button";
import { useCart } from "./cart-provider";
import CustomerAccountLink from "@/components/customer-account-link";
import { getNavigationSubmenuLinks } from "./navigation-submenu-links";
import styles from "./site-navigation.module.css";

// GSAP power2.out (cubic out) as a CSS curve: the menu drops in from the top
// over 1.2s and leaves upward faster, in 0.8s.
const easing = "cubic-bezier(0.33, 1, 0.68, 1)";
const openDuration = 1200;
const closeDuration = 800;

type MobileNavigationProps = {
  pathname: string;
  items: readonly { label: string; href: string }[];
};

export default function MobileNavigation({ pathname, items }: MobileNavigationProps) {
  const { openCart } = useCart();
  const cartAfterClose = useRef(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const closingRef = useRef(false);
  const previousOverflow = useRef<string | null>(null);
  const [open, setOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  const restoreScroll = () => {
    if (previousOverflow.current === null) return;
    document.documentElement.style.overflow = previousOverflow.current;
    previousOverflow.current = null;
  };

  const closeForNavigation = () => {
    // Release the menu's lock before the page transition acquires its own.
    restoreScroll();
    dialogRef.current?.close();
  };

  const showMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    animationRef.current?.cancel();
    closingRef.current = false;
    previousOverflow.current = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialog.showModal();
    closeButtonRef.current?.focus({ preventScroll: true });
    setExpandedGroup(null);
    setOpen(true);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animationRef.current = dialog.animate(
        [{ transform: "translateY(calc(-100% - 16px))" }, { transform: "translateY(0%)" }],
        { duration: openDuration, easing },
      );
    }
  };

  const closeMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || closingRef.current) return;
    closingRef.current = true;
    const appearance = getComputedStyle(dialog);
    const firstFrame = { transform: appearance.transform };
    animationRef.current?.cancel();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }
    const animation = dialog.animate(
      [firstFrame, { transform: "translateY(calc(-100% - 16px))" }],
      { duration: closeDuration, easing },
    );
    animationRef.current = animation;
    animation.onfinish = () => dialog.close();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    const desktop = window.matchMedia("(min-width: 1200px)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialog?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      animationRef.current?.cancel();
      dialog?.close();
      restoreScroll();
    };
  }, []);

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  return (
    <div className={styles.mobileControls}>
      <button type="button" disabled title="Le changement de langue sera disponible ultérieurement" aria-label="Langue : français" className={styles.language}>
        Fr
        <svg width="8" height="5" viewBox="0 0 10 6" fill="none" aria-hidden="true"><path d="m1 1 4 4 4-4" stroke="currentColor" /></svg>
      </button>
      <button type="button" className={styles.menuButton} aria-label="Ouvrir le menu" aria-haspopup="dialog" aria-expanded={open} aria-controls="mobile-navigation" onClick={showMenu}>
        <span className={styles.burger} aria-hidden="true"><span /><span /></span>
      </button>
      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        aria-label="Menu principal"
        className={styles.mobileDialog}
        data-lenis-prevent
        onCancel={(event) => { event.preventDefault(); closeMenu(); }}
        onClose={() => {
          animationRef.current?.cancel();
          closingRef.current = false;
          restoreScroll();
          setOpen(false);
          setExpandedGroup(null);
          if (cartAfterClose.current) {
            cartAfterClose.current = false;
            void openCart();
          }
        }}
        onClick={(event) => { if (event.target === dialogRef.current) closeMenu(); }}
      >
        <div className={styles.dialogHeader}>
          <Link href="/" className={styles.logo} aria-label="SÖRNA, accueil" onClick={closeForNavigation}><span className={styles.logoMark} aria-hidden="true" /></Link>
          <button ref={closeButtonRef} type="button" className={styles.menuButton} aria-label="Fermer le menu" onClick={closeMenu}>
            <span className={`${styles.burger} ${styles.burgerOpen}`} aria-hidden="true"><span /><span /></span>
          </button>
        </div>
        <nav aria-label="Navigation mobile" className={styles.mobileNavigation}>
          {items.map((item) => {
            const links = getNavigationSubmenuLinks(item.href);
            const groupOnly = links && item.href !== "/recevoir";
            return (
            <div key={item.href} className={item.href === "/recevoir" ? styles.mobileProfessional : undefined}>
              <div className={styles.mobileGroupTrigger}>
                {!groupOnly && <Link href={item.href} className={styles.mobileLink} aria-current={pathname === item.href ? "page" : undefined} onClick={closeForNavigation}>
                  {item.label}
                </Link>}
                {links && (
                  <button
                    type="button"
                    className={groupOnly ? `${styles.mobileLink} ${styles.mobileGroupButton}` : styles.mobileSubmenuToggle}
                    aria-label={`Sous-catégories ${item.label}`}
                    aria-expanded={expandedGroup === item.href}
                    aria-controls={`mobile-submenu-${item.href.slice(1)}`}
                    onClick={() => setExpandedGroup((current) => current === item.href ? null : item.href)}
                  >
                    {groupOnly && item.label}
                    <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true"><path d="m1 1 7 7 7-7" stroke="currentColor" strokeWidth="1.5" /></svg>
                  </button>
                )}
              </div>
              {links && (
                <ul id={`mobile-submenu-${item.href.slice(1)}`} className={styles.mobileSubmenu} hidden={expandedGroup !== item.href}>
                  {links.map((link) => (
                    <li key={link.href}><Link href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={closeForNavigation}>{link.label}</Link></li>
                  ))}
                </ul>
              )}
            </div>
            );
          })}
        </nav>
        <div className={styles.mobileUtilities}>
          <div className={styles.mobileCommerce}>
            <CustomerAccountLink />
            <CartButton iconOnly className={styles.mobileCart} onClick={() => {
              cartAfterClose.current = true;
              closeForNavigation();
            }} />
          </div>
        </div>
      </dialog>
    </div>
  );
}
