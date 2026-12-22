import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects } from "../data/projects";
import type { Project } from "../types/project";
import { usePageMeta } from "../utils/usePageMeta";
import { useTranslation } from "react-i18next";
import NotFoundPage from "./NotFoundPage";

interface Challenge {
  title: string;
  text: string;
}

interface Stat {
  value: string;
  label: string;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white mb-5">
      <span className="w-6 h-1 rounded-full bg-mint-500" aria-hidden />
      {children}
    </h2>
  );
}

function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    return <NotFoundPage />;
  }

  const nextProject = projects[(projectIndex + 1) % projects.length];
  return <ProjectCaseStudy project={project} nextProject={nextProject} />;
}

function ProjectCaseStudy({
  project,
  nextProject,
}: {
  project: Project;
  nextProject: Project;
}) {
  const { t } = useTranslation();
  usePageMeta({
    title: t(`projects.${project.slug}.title`),
    description: t(`projects.${project.slug}.description`),
    path: `/projects/${project.slug}`,
  });

  const base = `projects.${project.slug}.caseStudy`;
  const built = t(`${base}.built`, { returnObjects: true }) as string[];
  const challenges = t(`${base}.challenges`, {
    returnObjects: true,
  }) as Challenge[];
  const learned = t(`${base}.learned`, { returnObjects: true }) as string[];
  const stats = t(`${base}.stats`, { returnObjects: true }) as Stat[];

  const primaryButtonClass =
    "flex items-center gap-2 bg-coral-500 text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-coral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-700 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50 dark:focus-visible:ring-offset-gray-950 transition-colors";
  const secondaryButtonClass =
    "rounded-sm flex items-center gap-2 text-gray-900 dark:text-white font-medium underline underline-offset-4 hover:text-mint-800 dark:hover:text-mint-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-700 transition-colors";

  const links = (
    <div className="flex flex-wrap items-center gap-6">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={primaryButtonClass}
        >
          <ExternalLink size={18} />
          {t("projectDetail.liveDemo")}
        </a>
      )}
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={project.liveUrl ? secondaryButtonClass : primaryButtonClass}
      >
        <FaGithub size={18} />
        {t("projectDetail.viewCode")}
      </a>
    </div>
  );

  return (
    <article className="max-w-4xl mx-auto px-8 py-16">
      <Link
        to="/#projects"
        className="group rounded-sm inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-mint-800 dark:hover:text-mint-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-700 transition-colors mb-8"
      >
        <ArrowLeft
          size={16}
          className="transition-transform duration-200 group-hover:-translate-x-1"
        />
        {t("projectDetail.back")}
      </Link>

      <header className="mb-10">
        <p className="text-mint-800 dark:text-mint-300 font-semibold text-sm tracking-wide uppercase mb-2">
          {t("projectDetail.eyebrow")}
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          {t(`projects.${project.slug}.title`)}
        </h1>
        <p className="max-w-3xl text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8">
          {t(`projects.${project.slug}.description`)}
        </p>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: t("projectDetail.year"), value: project.year },
            { label: t("projectDetail.role"), value: t(`${base}.role`) },
            { label: t("projectDetail.type"), value: t(`${base}.type`) },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-5 py-4"
            >
              <dt className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400 mb-1">
                {item.label}
              </dt>
              <dd className="font-semibold text-gray-900 dark:text-white">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {links}
      </header>

      {project.image && (
        <div className="rounded-2xl overflow-hidden mb-12 border border-gray-200 dark:border-gray-800 shadow-xl">
          <img
            src={project.image}
            alt={t(`projects.${project.slug}.title`)}
            width={1600}
            height={900}
            className="w-full h-auto"
          />
        </div>
      )}

      {stats.length > 0 && (
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
          {stats.map((stat) => (
            <li
              key={stat.label}
              className="rounded-xl bg-mint-100 dark:bg-gray-900 dark:border dark:border-gray-800 px-4 py-5 text-center"
            >
              <p className="text-3xl font-extrabold text-mint-800 dark:text-mint-300">
                {stat.value}
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-400 mt-1">
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      )}

      <section className="mb-14">
        <SectionTitle>{t("projectDetail.context")}</SectionTitle>
        <p className="max-w-3xl text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
          {t(`${base}.context`)}
        </p>
      </section>

      <section className="mb-14">
        <SectionTitle>{t("projectDetail.built")}</SectionTitle>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {built.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-gray-700 dark:text-gray-300 leading-relaxed"
            >
              <CheckCircle2
                size={20}
                className="mt-0.5 shrink-0 text-mint-800 dark:text-mint-300"
              />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-14">
        <SectionTitle>{t("projectDetail.challenges")}</SectionTitle>
        <div className="space-y-4">
          {challenges.map((challenge, index) => (
            <div
              key={challenge.title}
              className="flex gap-4 sm:gap-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 sm:p-6"
            >
              <span className="w-9 h-9 shrink-0 rounded-full bg-mint-100 dark:bg-mint-500/15 text-mint-800 dark:text-mint-300 font-bold flex items-center justify-center">
                {index + 1}
              </span>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-1.5">
                  {challenge.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {challenge.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <SectionTitle>{t("projectDetail.learned")}</SectionTitle>
        <ul className="space-y-3">
          {learned.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-gray-700 dark:text-gray-300 leading-relaxed"
            >
              <Lightbulb
                size={20}
                className="mt-0.5 shrink-0 text-mint-800 dark:text-mint-300"
              />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-14">
        <SectionTitle>{t("projectDetail.tech")}</SectionTitle>
        {project.tech.map((group) => (
          <div key={group.category} className="mb-4 last:mb-0">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400 mb-2">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((techName) => (
                <span
                  key={techName}
                  className="text-sm font-medium bg-mint-100 dark:bg-gray-800 text-mint-800 dark:text-mint-300 px-3 py-1.5 rounded-full"
                >
                  {techName}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>

      <div className="pb-12 mb-12 border-b border-gray-200 dark:border-gray-800">
        {links}
      </div>

      {nextProject.slug !== project.slug && (
        <Link
          to={`/projects/${nextProject.slug}`}
          className="group flex items-center justify-between gap-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 hover:border-mint-500 dark:hover:border-mint-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-700 transition-colors"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400 mb-1">
              {t("projectDetail.next")}
            </p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {t(`projects.${nextProject.slug}.title`)}
            </p>
          </div>
          <ArrowRight
            size={24}
            className="text-mint-800 dark:text-mint-300 transition-transform group-hover:translate-x-1"
          />
        </Link>
      )}
    </article>
  );
}

export default ProjectDetailPage;
