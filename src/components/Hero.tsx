import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative pt-24 pb-28 px-6">
      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-block text-xs uppercase tracking-[0.2em] text-accent-400 border border-accent-400/30 bg-accent-400/5 rounded-full px-3 py-1 mb-6">
          {t("eyebrow")}
        </span>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]">
          {t("title")}
        </h1>
        <p className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
          {t("subtitle")}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="#products"
            className="px-6 py-3 rounded-full bg-white text-ink-950 font-medium hover:bg-white/90 transition shadow-lg shadow-white/10"
          >
            {t("ctaPrimary")}
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full border border-white/15 hover:border-white/40 hover:bg-white/5 text-white/90 font-medium transition"
          >
            {t("ctaSecondary")}
          </a>
        </div>
      </div>
    </section>
  );
}
