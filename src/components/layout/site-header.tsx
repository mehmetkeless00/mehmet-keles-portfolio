import Link from "next/link";
import { contactNav, navigation, person, resume } from "@/content/site";
import { Monogram } from "@/components/ui/monogram";
import { MobileNav, type NavItem } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

// Active link (set by SectionSpy): full-strength text and an accent bar
// under the label. Keyboard focus keeps the separate outline ring.
const linkClass =
  "relative rounded-md px-2.5 py-2 text-sm text-fg-2 transition-colors duration-150 hover:text-fg aria-[current]:text-fg after:pointer-events-none after:absolute after:inset-x-2.5 after:-bottom-px after:h-0.5 after:rounded-full after:bg-accent after:opacity-0 after:transition-opacity aria-[current]:after:opacity-100 lg:px-3 lg:after:inset-x-3";

export function SiteHeader() {
  const items: NavItem[] = [
    ...navigation,
    ...(resume.enabled ? [{ label: "Resume", href: resume.href, file: true }] : []),
    contactNav,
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
            <ul className="flex items-center gap-0.5 lg:gap-1">
              {items.map((item) =>
                item.file ? (
                  <li key={item.href}>
                    <a href={item.href} className={linkClass} target="_blank" rel="noopener noreferrer">
                      {item.label}
                      <span className="sr-only"> (PDF, opens in a new tab)</span>
                    </a>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass} data-nav-section={item.section}>
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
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
