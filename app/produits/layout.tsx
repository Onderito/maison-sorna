import type { ReactNode } from "react";
import SiteNavigation from "@/components/site-navigation";

export default function ProductsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen text-text-brown">
      <SiteNavigation tone="dark" />
      {children}
    </div>
  );
}
