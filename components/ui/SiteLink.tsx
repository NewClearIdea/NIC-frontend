import Link from "next/link";
import type { ComponentProps } from "react";

/** Next link for pages. Links with a # stay plain so the landing page can handle its own scrolling. */
export function SiteLink({ href, ...props }: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  return href.startsWith("/") && !href.includes("#") ? <Link href={href} {...props} /> : <a href={href} {...props} />;
}
