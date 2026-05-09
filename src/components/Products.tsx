import { useTranslations } from "next-intl";

export default function Products() {
  const t = useTranslations("products");

  return (
    <section id="products" className="px-6 py-24 border-t border-white/5">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
            {t("sectionTitle")}
          </h2>
          <p className="mt-3 text-white/60">{t("sectionSubtitle")}</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <article className="lg:col-span-3 relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-accent-500/10 via-white/[0.02] to-transparent p-8 md:p-10">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs uppercase tracking-wider text-accent-400 bg-accent-400/10 border border-accent-400/30 rounded-full px-3 py-1">
                {t("agentic.badge")}
              </span>
            </div>
            <h3 className="text-3xl font-bold text-white">{t("agentic.name")}</h3>
            <p className="mt-1 text-accent-400 font-medium">{t("agentic.tagline")}</p>
            <p className="mt-5 text-white/70 leading-relaxed">
              {t("agentic.description")}
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-white/80">
              <li className="flex gap-2">
                <span className="text-accent-400 mt-0.5">▸</span>
                {t("agentic.features.f1")}
              </li>
              <li className="flex gap-2">
                <span className="text-accent-400 mt-0.5">▸</span>
                {t("agentic.features.f2")}
              </li>
              <li className="flex gap-2">
                <span className="text-accent-400 mt-0.5">▸</span>
                {t("agentic.features.f3")}
              </li>
              <li className="flex gap-2">
                <span className="text-accent-400 mt-0.5">▸</span>
                {t("agentic.features.f4")}
              </li>
              <li className="flex gap-2">
                <span className="text-accent-400 mt-0.5">▸</span>
                {t("agentic.features.f5")}
              </li>
            </ul>
            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-accent-400 transition"
              >
                {t("agentic.cta")} <span aria-hidden>→</span>
              </a>
            </div>
          </article>

          <article className="lg:col-span-2 relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-8 md:p-10 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs uppercase tracking-wider text-emerald-300 bg-emerald-400/10 border border-emerald-400/30 rounded-full px-3 py-1">
                {t("rilutrip.badge")}
              </span>
            </div>
            <h3 className="text-3xl font-bold text-white">{t("rilutrip.name")}</h3>
            <p className="mt-1 text-emerald-300 font-medium">{t("rilutrip.tagline")}</p>
            <p className="mt-5 text-white/70 leading-relaxed">
              {t("rilutrip.description")}
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-white/80">
              <li className="flex gap-2">
                <span className="text-emerald-300 mt-0.5">▸</span>
                {t("rilutrip.features.f1")}
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-300 mt-0.5">▸</span>
                {t("rilutrip.features.f2")}
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-300 mt-0.5">▸</span>
                {t("rilutrip.features.f3")}
              </li>
            </ul>
            <div className="mt-auto pt-8">
              <a
                href="https://rilutrip.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-emerald-300 transition"
              >
                {t("rilutrip.cta")} <span aria-hidden>↗</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
