import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="px-6 py-10 border-t border-white/5 text-sm text-white/50">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>{t("copyright", { year })}</p>
        <p className="text-white/40">{t("tagline")}</p>
      </div>
    </footer>
  );
}
