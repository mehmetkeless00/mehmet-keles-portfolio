import Link from "next/link";
import { navigation, person, resume } from "@/content/site";
import { Monogram } from "@/components/ui/monogram";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const items = [
    ...navigation,
    ...(resume.enabled ? [{ label: "Resume", href: resume.href, download: true }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-[6px] supports-[backdrop-filter]:bg-bg/80">
      <div className="frame relative flex h-14 items-center justify-between">
        <Link
          href="/"
          className="-ml-1 rounded px-1 text-[1.3125rem] leading-none text-fg"
          aria-label={`MK. ${person.name}, home`}
        >
          <Monogram />
        </Link>
        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {items.map((item) => (
                <li key={item.href}>
                  {"download" in item ? (
                    <a
                      href={item.href}
                      className="rounded-md px-3 py-2 text-sm text-fg-2 transition-colors duration-150 hover:text-fg"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="rounded-md px-3 py-2 text-sm text-fg-2 transition-colors duration-150 hover:text-fg"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <span className="mx-1 hidden h-5 w-px bg-line md:block" aria-hidden="true" />
          <ThemeToggle />
          <MobileNav items={items} />
        </div>
      </div>
    </header>
  );
}
