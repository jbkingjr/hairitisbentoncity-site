"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import { navigation } from "@/lib/site";

function navClassName(active: boolean, compact: boolean) {
  const base = compact
    ? "block rounded-sm py-3 text-base font-medium"
    : "border-b-2 pb-0.5 text-sm font-medium tracking-wide";
  const state = active
    ? "border-foreground text-foreground"
    : compact
      ? "text-foreground hover:text-primary"
      : "border-transparent text-foreground hover:text-primary";

  return `${base} ${state} transition-colors`;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0 rounded-sm">
          <Image
            src="/brand/hair-it-is-logo-transparent.png"
            alt="Hair It Is home"
            width={1774}
            height={887}
            priority
            className="h-11 w-auto sm:h-12"
          />
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navigation.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={navClassName(active, false)}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-surface text-foreground md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="flex h-3.5 w-4 flex-col justify-between">
            <span
              className={`block h-0.5 w-full bg-current transition ${open ? "translate-y-1.5 rotate-45" : ""}`}
            />
            <span className={`block h-0.5 w-full bg-current ${open ? "opacity-0" : ""}`} />
            <span
              className={`block h-0.5 w-full bg-current transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      <nav
        id={menuId}
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-border md:hidden"
      >
        <ul className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6">
          {navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`${navClassName(active, true)} ${active ? "underline decoration-2 underline-offset-4" : ""}`}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
