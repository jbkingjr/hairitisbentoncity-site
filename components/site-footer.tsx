import Image from "next/image";
import Link from "next/link";
import { navigation, salon } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-foreground text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2 text-sm">
          <Image
            src="/brand/hair-it-is-logo-ivory.png"
            alt="Hair It Is"
            width={1774}
            height={887}
            className="h-10 w-auto sm:h-11"
          />
          <p>
            <a
              href={salon.phoneHref}
              className="text-primary-foreground/85 transition-colors hover:text-primary-foreground"
            >
              {salon.phoneDisplay}
            </a>
          </p>
          <p className="text-primary-foreground/75">{salon.addressLocality}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-primary-foreground/85 transition-colors hover:text-primary-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-primary-foreground/65 sm:px-6">
          © {year} {salon.name}
        </p>
      </div>
    </footer>
  );
}
