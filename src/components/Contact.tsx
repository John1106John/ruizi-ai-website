import { useTranslations } from "next-intl";

export default function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="px-6 py-24 border-t border-white/5">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
          {t("sectionTitle")}
        </h2>
        <p className="mt-4 text-white/70">{t("lead")}</p>

        <div className="mt-10 grid sm:grid-cols-2 gap-4 text-left">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
            <p className="text-xs uppercase tracking-wider text-white/50">
              {t("emailLabel")}
            </p>
            <a
              href="mailto:rilutrip@gmail.com"
              className="block mt-2 font-medium text-white hover:text-accent-400 transition break-all"
            >
              rilutrip@gmail.com
            </a>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
            <p className="text-xs uppercase tracking-wider text-white/50">
              {t("locationLabel")}
            </p>
            <p className="mt-2 font-medium text-white">{t("location")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
