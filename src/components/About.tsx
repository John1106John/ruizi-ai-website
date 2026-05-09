import { useTranslations } from "next-intl";

export default function About() {
  const t = useTranslations("about");

  return (
    <section id="about" className="px-6 py-24 border-t border-white/5">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
            {t("sectionTitle")}
          </h2>
          <p className="mt-5 text-white/70 leading-relaxed">{t("lead")}</p>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm uppercase tracking-wider text-white/50 mb-6">
            {t("team.title")}
          </h3>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h4 className="font-semibold text-white">{t("team.members.eric.name")}</h4>
              <p className="text-accent-400 text-sm mt-0.5">
                {t("team.members.eric.role")}
              </p>
              <p className="text-white/65 text-sm mt-3 leading-relaxed">
                {t("team.members.eric.bio")}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h4 className="font-semibold text-white">
                {t("team.members.zongbo.name")}
              </h4>
              <p className="text-accent-400 text-sm mt-0.5">
                {t("team.members.zongbo.role")}
              </p>
              <p className="text-white/65 text-sm mt-3 leading-relaxed">
                {t("team.members.zongbo.bio")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
