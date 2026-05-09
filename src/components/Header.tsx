"use client";

import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const otherLocale = locale === "zh-TW" ? "en" : "zh-TW";

  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-ink-950/60 border-b border-white/5">
      <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="grid place-items-center w-8 h-8 rounded-md bg-gradient-to-br from-accent-400 to-accent-600 text-ink-950 font-black text-sm">
            R
          </span>
          <span className="font-semibold tracking-tight group-hover:text-white text-white/90">
            Ruizi.AI
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-white/70">
          <a href="#products" className="hover:text-white transition">
            {t("products")}
          </a>
          <a href="#about" className="hover:text-white transition">
            {t("about")}
          </a>
          <a href="#contact" className="hover:text-white transition">
            {t("contact")}
          </a>
        </div>

        <Link
          href={pathname}
          locale={otherLocale}
          className="text-xs px-3 py-1.5 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 transition text-white/80"
        >
          {t("switchLocale")}
        </Link>
      </nav>
    </header>
  );
}
