import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { navigation, salon } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-muted text-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2 text-sm">
          <BrandLogo variant="footer" />
          <p>
            <a
              href={salon.phoneHref}
              className="text-primary transition-colors hover:text-primary-hover"
            >
              {salon.phoneDisplay}
            </a>
          </p>
          <p className="text-muted-foreground">{salon.addressLocality}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted-foreground sm:px-6">
          © {year} {salon.name}
        </p>
      </div>
    </footer>
  );
}
