import { useTranslation } from "react-i18next";
import { Briefcase, GraduationCap, Award } from "lucide-react";

interface TimelineEntry {
  period: string;
  role: string;
  org: string;
  project?: string;
  highlight?: string;
  bullets: string[];
}

function Timeline({
  title,
  icon: Icon,
  entries,
}: {
  title: string;
  icon: typeof Briefcase;
  entries: TimelineEntry[];
}) {
  return (
    <div>
      <h3 className="flex items-center gap-3 text-xl font-bold text-gray-900 dark:text-white mb-8">
        <span className="w-10 h-10 rounded-xl bg-mint-100 dark:bg-gray-800 text-mint-700 dark:text-mint-300 flex items-center justify-center">
          <Icon size={20} />
        </span>
        {title}
      </h3>

      <ol className="relative border-l-2 border-gray-200 dark:border-gray-800 ml-5 space-y-10">
        {entries.map((entry) => (
          <li key={entry.role + entry.period} className="relative pl-8">
            <span
              aria-hidden
              className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-mint-500 ring-4 ring-gray-50 dark:ring-gray-950"
            />
            <p className="text-sm font-semibold text-coral-500 dark:text-coral-300 mb-1">
              {entry.period}
            </p>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white leading-snug">
              {entry.role}
            </h4>
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              {entry.org}
            </p>
            {entry.project && (
              <p className="text-sm text-mint-700 dark:text-mint-300 font-medium mt-0.5">
                {entry.project}
              </p>
            )}
            {entry.highlight && (
              <p className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold px-3 py-1.5 rounded-full bg-coral-100 dark:bg-coral-500/15 text-coral-700 dark:text-coral-300">
                <Award size={14} />
                {entry.highlight}
              </p>
            )}
            {entry.bullets.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {entry.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="relative pl-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-gray-300 dark:before:bg-gray-600"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Experience() {
  const { t } = useTranslation();
  const work = t("experience.work", { returnObjects: true }) as TimelineEntry[];
  const education = t("experience.education", {
    returnObjects: true,
  }) as TimelineEntry[];

  return (
    <section id="experience" className="px-8 py-24 max-w-6xl mx-auto scroll-mt-24">
      <p className="text-coral-500 dark:text-coral-300 font-semibold text-sm tracking-wide uppercase text-center mb-3">
        {t("experience.eyebrow")}
      </p>
      <h2 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-2">
        {t("experience.title")}
      </h2>
      <p className="text-gray-600 dark:text-gray-400 text-center max-w-md mx-auto mb-14">
        {t("experience.subtitle")}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
        <Timeline
          title={t("experience.workTitle")}
          icon={Briefcase}
          entries={work}
        />
        <Timeline
          title={t("experience.educationTitle")}
          icon={GraduationCap}
          entries={education}
        />
      </div>
    </section>
  );
}

export default Experience;
