import type { ReactNode } from "react";
import SiteFooter from "./site-footer";

export default function EditorialLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
