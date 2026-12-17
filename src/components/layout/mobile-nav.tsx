"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

/** `file`: a link to a document (the CV PDF), opened in a new tab. */
export type NavItem = { label: string; href: string; section?: string; file?: boolean };

/** Menu button and drop-down panel for small screens. */
export function MobileNav({ items }: { items: readonly NavItem[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const firstLink = panelRef.current?.querySelector<HTMLElement>("a");
    firstLink?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onResize() {
      if (window.innerWidth >= 768) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        className="inline-flex size-9 items-center justify-center rounded-md text-fg-2 transition-colors duration-150 hover:bg-surface hover:text-fg"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <CloseIcon className="size-4" /> : <MenuIcon className="size-4" />}
      </button>
      <div
        id={panelId}
        ref={panelRef}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-bg"
      >
        <nav aria-label="Mobile" className="frame py-3">
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href}>
                {item.file ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 items-center gap-3 border-b border-line text-base text-fg before:h-1.5 before:w-1.5 before:rounded-full before:opacity-0"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                    <span className="font-mono text-xs text-muted">PDF</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    data-nav-section={item.section}
                    className="flex h-12 items-center gap-3 border-b border-line text-base text-fg before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent before:opacity-0 aria-[current]:before:opacity-100"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
