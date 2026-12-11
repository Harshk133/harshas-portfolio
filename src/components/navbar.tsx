import Link from "next/link";
import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";

/* Edge-aligned bar: the wordmark on one side; the site's two
   destinations, the theme switch and the one action on the other. */
export default function Navbar() {
  const links = DATA.navbar.filter((item) => item.href !== "/");

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <nav
        aria-label="Main"
        className="container-page flex h-(--nav-height) items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="text-[1.0625rem] font-medium tracking-[-0.01em] text-ink whitespace-nowrap rounded-sm"
        >
          {DATA.name}
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/#projects"
            className="hidden sm:inline-flex h-9 items-center rounded-md px-3 text-sm text-ink-2 transition-colors duration-(--dur-micro) hover:text-ink hover:bg-paper-2"
          >
            Projects
          </Link>
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex h-9 items-center rounded-md px-3 text-sm text-ink-2 transition-colors duration-(--dur-micro) hover:text-ink hover:bg-paper-2"
            >
              {item.label}
            </Link>
          ))}
          <ModeToggle />
          <a
            href={DATA.contact.social.email.url}
            className="btn btn-primary btn-sm ml-1 sm:ml-2"
          >
            Email me
          </a>
        </div>
      </nav>
    </header>
  );
}
