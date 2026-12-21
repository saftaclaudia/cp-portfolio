import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { IconType } from "react-icons";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiRedux,
  SiReactrouter,
  SiFramer,
  SiReacthookform,
  SiZod,
  SiNextdotjs,
  SiSass,
  SiShadcnui,
  SiFigma,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSupabase,
  SiPostgresql,
  SiJsonwebtokens,
  SiGit,
  SiGithub,
  SiVite,
  SiVercel,
} from "react-icons/si";
import { Code2, Server, Wrench } from "lucide-react";

interface SkillGroup {
  key: "frontend" | "backend" | "tools";
  icon: typeof Code2;
  items: { icon: IconType; label: string }[];
}

const skillGroups: SkillGroup[] = [
  {
    key: "frontend",
    icon: Code2,
    items: [
      { icon: SiReact, label: "React" },
      { icon: SiTypescript, label: "TypeScript" },
      { icon: SiJavascript, label: "JavaScript" },
      { icon: SiHtml5, label: "HTML5" },
      { icon: SiCss, label: "CSS3" },
      { icon: SiTailwindcss, label: "Tailwind CSS" },
      { icon: SiRedux, label: "Redux Toolkit" },
      { icon: SiReactrouter, label: "React Router" },
      { icon: SiNextdotjs, label: "Next.js" },
      { icon: SiReacthookform, label: "React Hook Form" },
      { icon: SiZod, label: "Zod" },
      { icon: SiShadcnui, label: "shadcn/ui" },
      { icon: SiSass, label: "Sass" },
      { icon: SiFramer, label: "Framer Motion" },
    ],
  },
  {
    key: "backend",
    icon: Server,
    items: [
      { icon: SiNodedotjs, label: "Node.js" },
      { icon: SiExpress, label: "Express" },
      { icon: SiMongodb, label: "MongoDB" },
      { icon: SiSupabase, label: "Supabase" },
      { icon: SiPostgresql, label: "PostgreSQL" },
      { icon: SiJsonwebtokens, label: "JWT Auth" },
    ],
  },
  {
    key: "tools",
    icon: Wrench,
    items: [
      { icon: SiGit, label: "Git" },
      { icon: SiGithub, label: "GitHub" },
      { icon: SiVite, label: "Vite" },
      { icon: SiVercel, label: "Vercel" },
      { icon: SiFigma, label: "Figma" },
    ],
  },
];

function Skills() {
  const { t } = useTranslation();
  const gridRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="px-8 py-24 max-w-6xl mx-auto">
      <p className="text-coral-500 dark:text-coral-300 font-semibold text-sm tracking-wide uppercase text-center mb-3">
        {t("skills.eyebrow")}
      </p>
      <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 text-center">
        {t("skills.title")}
      </h2>
      <p className="text-gray-600 dark:text-gray-400 text-center max-w-md mx-auto mb-14">
        {t("skills.subtitle")}
      </p>

      <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {skillGroups.map((group, groupIndex) => {
          const GroupIcon = group.icon;
          return (
            <div
              key={group.key}
              style={
                inView
                  ? { animationDelay: `${groupIndex * 120}ms` }
                  : undefined
              }
              className={`p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 ${
                inView
                  ? "animate-[fade-in-up_0.5s_ease-out_both]"
                  : "opacity-0"
              }`}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-mint-100 dark:bg-gray-800 text-mint-700 dark:text-mint-300 flex items-center justify-center">
                  <GroupIcon size={20} />
                </span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  {t(`skills.groups.${group.key}`)}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <li
                      key={skill.label}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-mint-500 dark:hover:border-mint-500 hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <Icon
                        size={16}
                        aria-hidden
                        className="text-mint-700 dark:text-mint-300"
                      />
                      {skill.label}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
export default Skills;
