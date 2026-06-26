"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/lib/navigation";
import { locales } from "@/i18n";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1 text-xs font-medium tracking-widest">
      {locales.map((loc, i) => (
        <span key={loc} className="flex items-center gap-1">
          {i > 0 && <span className="text-muted/50">|</span>}
          <Link
            href={pathname}
            locale={loc}
            aria-current={loc === locale ? "true" : undefined}
            className={
              loc === locale
                ? "text-accent"
                : "text-muted transition-colors duration-300 hover:text-fg"
            }
          >
            {loc.toUpperCase()}
          </Link>
        </span>
      ))}
    </div>
  );
}
