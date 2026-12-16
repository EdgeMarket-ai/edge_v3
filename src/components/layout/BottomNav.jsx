"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BOTTOM_NAV_LINKS, NAV_COPY } from "@/constants/navigation";
import { isActivePath } from "@/constants/routes";
import { NAV_ICONS } from "./Navbar";

/**
 * Tab bar fixed to the bottom of the screen below xl, where the top bar has no
 * room for the page links. The spacer keeps the end of the page clear of it.
 */
export default function BottomNav() {
  const pathname = usePathname();

  return (
    <>
      <div aria-hidden="true" className="h-16 shrink-0 xl:hidden" />

      <nav
        aria-label={NAV_COPY.bottomNavLabel}
        className="fixed right-(--scroll-lock-gap) bottom-0 left-0 z-40 border-t border-blue/25 bg-nav/95 backdrop-blur-md xl:hidden light:border-black/5"
      >
        <ul className="grid h-16 auto-cols-fr grid-flow-col">
          {BOTTOM_NAV_LINKS.map(({ label, href, icon }) => {
            const NavIcon = NAV_ICONS[icon];
            const isActive = isActivePath(pathname, href);
            return (
              <li key={label}>
                <Link
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex h-full flex-col items-center justify-center gap-1 whitespace-nowrap text-tab-label font-medium transition sm:text-sm ${
                    isActive ? "nav-tab-active text-orange-text" : "text-primary hover:text-yellow"
                  }`}
                >
                  <NavIcon size={22} className="shrink-0" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
