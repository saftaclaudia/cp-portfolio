import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Rocket,
  Code2,
  HeartHandshake,
  MessagesSquare,
  MapPin,
  Check,
  Quote,
  Download,
  ArrowRight,
  Languages,
} from "lucide-react";

interface Language {
  name: string;
  level: string;
}

interface Strength {
  title: string;
  text: string;
}

const strengthIcons = [Code2, Rocket, HeartHandshake, MessagesSquare];

function About() {
  const { t } = useTranslation();
  const paragraphs = t("about.paragraphs", { returnObjects: true }) as string[];
  const strengths = t("about.strengths", { returnObjects: true }) as Strength[];
  const lookingFor = t("about.lookingFor.items", {
    returnObjects: true,
  }) as string[];
  const languages = t("about.lookingFor.languages", {
    returnObjects: true,
  }) as Language[];

  return (
    <section id="about" className="px-8 py-24 max-w-6xl mx-auto scroll-mt-24">
      <p className="text-coral-500 dark:text-coral-300 font-semibold text-sm tracking-wide uppercase text-center mb-3">
        {t("about.eyebrow")}
      </p>
      <h2 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-14">
        {t("about.title")}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
        <div className="lg:col-span-3 space-y-5">
          {paragraphs.map((text) => (
            <p
              key={text}
              className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
            >
              {text}
            </p>
          ))}

          <figure className="relative mt-8 p-6 pl-14 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
            <Quote
              size={28}
              aria-hidden
              className="absolute left-5 top-6 text-coral-500 dark:text-coral-300"
            />
            <blockquote className="text-gray-900 dark:text-white text-lg font-medium italic">
              “{t("about.quote.text")}”
            </blockquote>
            <figcaption className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              <span className="font-semibold text-gray-700 dark:text-gray-300">
                {t("about.quote.author")}
              </span>{" "}
              · {t("about.quote.role")}
            </figcaption>
          </figure>
        </div>

        <aside className="lg:col-span-2 rounded-2xl p-7 bg-mint-100 dark:bg-gray-900 border border-mint-300 dark:border-mint-700">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {t("about.lookingFor.title")}
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-5">
            {t("about.lookingFor.text")}
          </p>
          <ul className="space-y-3 mb-6">
            {lookingFor.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 font-medium text-gray-900 dark:text-white"
              >
                <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-mint-700 dark:bg-mint-500 text-white dark:text-gray-900 flex items-center justify-center">
                  <Check size={13} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 mb-4">
            <MapPin size={16} className="text-coral-500 dark:text-coral-300" />
            {t("about.lookingFor.location")}
          </p>
          <div className="mb-6 pt-4 border-t border-mint-300/70 dark:border-gray-800">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white mb-2">
              <Languages
                size={16}
                className="text-coral-500 dark:text-coral-300"
              />
              {t("about.lookingFor.languagesTitle")}
            </h4>
            <dl className="space-y-1 text-sm">
              {languages.map((language) => (
                <div key={language.name} className="flex gap-2">
                  <dt className="font-medium text-gray-900 dark:text-white">
                    {language.name}
                  </dt>
                  <dd className="text-gray-600 dark:text-gray-400">
                    · {language.level}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-coral-500 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-coral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 focus-visible:ring-offset-2 transition-colors"
            >
              {t("about.lookingFor.cta")}
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-gray-900 dark:text-white border border-gray-900/20 dark:border-white/30 hover:bg-gray-900/5 dark:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 transition-colors"
            >
              <Download size={16} />
              {t("about.lookingFor.cv")}
            </a>
          </div>
        </aside>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
        {strengths.map((strength, index) => {
          const Icon = strengthIcons[index % strengthIcons.length];
          return (
            <li
              key={strength.title}
              className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-mint-500 dark:hover:border-mint-500 transition-colors"
            >
              <span className="w-10 h-10 mb-4 rounded-xl bg-mint-100 dark:bg-gray-800 text-mint-700 dark:text-mint-300 flex items-center justify-center">
                <Icon size={20} />
              </span>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1.5">
                {strength.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {strength.text}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default About;
