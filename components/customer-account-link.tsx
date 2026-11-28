"use client";

import Link from "next/link";

import { useCustomerSession } from "@/components/customer-session-provider";

const baseClassName =
  "inline-flex min-h-11 items-center justify-center whitespace-nowrap text-xs uppercase tracking-[0.08em] transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current active:opacity-50 motion-reduce:transition-none md:text-sm";

export default function CustomerAccountLink({ className = "" }: { className?: string }) {
  const authenticated = useCustomerSession();
  const linkClassName = `${baseClassName} ${className}`;

  const accountIcon = (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 21v-1a7.5 7.5 0 0 1 15 0v1" />
    </svg>
  );

  if (!authenticated) {
    return (
      <a
        href="/api/auth/shopify/login"
        aria-label="Mon compte"
        className={`${linkClassName} min-w-11`}
      >
        {accountIcon}
      </a>
    );
  }

  return (
    <div className="flex items-center gap-4 lg:gap-6">
      <Link href="/compte" aria-label="Mon compte" prefetch={false} className={`${linkClassName} min-w-11`}>
        {accountIcon}
      </Link>
      <a
        href="/api/auth/shopify/logout"
        className={`${linkClassName} hidden md:inline-flex`}
      >
        Se déconnecter
      </a>
    </div>
  );
}
