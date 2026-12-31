"use client";

import { ArrowRightIcon, MenuIcon, XIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Integrations", href: "#integrations" },
  { label: "FAQ", href: "#faq" },
];

interface LandingHeaderProps {
  isAuthenticated: boolean;
}

export function LandingHeader({ isAuthenticated }: LandingHeaderProps) {
  const navListRef = useRef<HTMLUListElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const menu = navListRef.current;
    if (!menu) return;

    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const syncPopover = () => {
      if (mediaQuery.matches) {
        if (menu.hasAttribute("popover") && menu.matches(":popover-open")) {
          menu.hidePopover?.();
        }
        menu.removeAttribute("popover");
        setIsMenuOpen(false);
      } else {
        menu.setAttribute("popover", "auto");
      }
    };

    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setIsMenuOpen(toggleEvent.newState === "open");
    };

    syncPopover();
    menu.addEventListener("toggle", handleToggle);
    mediaQuery.addEventListener("change", syncPopover);

    return () => {
      menu.removeEventListener("toggle", handleToggle);
      mediaQuery.removeEventListener("change", syncPopover);
    };
  }, []);

  const handleNavClick = () => {
    const menu = navListRef.current;
    if (menu?.hasAttribute("popover") && menu.matches(":popover-open")) {
      menu.hidePopover?.();
    }
  };

  return (
    <header className="landing-header sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="landing-header-inner mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md font-semibold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Image
            src="/logos/logo.svg"
            alt=""
            width={34}
            height={13}
            className="h-4 w-auto"
            priority
          />
          <span className="text-[15px] font-semibold">Openloop</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-4">
          <button
            type="button"
            className="landing-menu-button inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            popoverTarget="landing-site-menu"
            popoverTargetAction="toggle"
            aria-controls="landing-site-menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <XIcon className="size-4" aria-hidden="true" />
            ) : (
              <MenuIcon className="size-4" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>

          <ul
            ref={navListRef}
            id="landing-site-menu"
            className="landing-site-menu"
            popover="auto"
          >
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleNavClick}
                  className="block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="landing-mobile-only mt-2 flex-col gap-2 border-t border-border pt-2">
              {isAuthenticated ? (
                <Button asChild size="sm" className="w-full justify-center">
                  <Link href="/workflows" onClick={handleNavClick}>
                    Open Workflows
                    <ArrowRightIcon className="size-3.5" aria-hidden="true" />
                  </Link>
                </Button>
              ) : (
                <>
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <Link href="/login" onClick={handleNavClick}>
                      Log in
                    </Link>
                  </Button>
                  <Button asChild size="sm" className="w-full">
                    <Link href="/signup" onClick={handleNavClick}>
                      Get started
                    </Link>
                  </Button>
                </>
              )}
            </li>
          </ul>
        </nav>

        <div className="landing-desktop-actions items-center gap-2.5">
          {isAuthenticated ? (
            <Button asChild size="sm">
              <Link href="/workflows">
                Open Workflows
                <ArrowRightIcon className="size-3.5" aria-hidden="true" />
              </Link>
            </Button>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Log in</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/signup">
                  Get started
                  <ArrowRightIcon className="size-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
