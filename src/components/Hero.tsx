import { useTranslation } from "react-i18next";
import { Sparkles, Download } from "lucide-react";
import { SiReact, SiTypescript } from "react-icons/si";
import profilePhoto from "../assets/profile.webp";

function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-br from-mint-500 via-mint-400 to-mint-300 dark:from-mint-900 dark:via-mint-900 dark:to-mint-800 [clip-path:polygon(0_0,100%_0,100%_70%,0_100%)]"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-16 px-8 py-16 md:py-20 max-w-6xl mx-auto min-h-[70vh]">
        <div className="relative flex justify-center items-center group">
          <div className="w-[min(70vw,22rem)] h-[min(70vw,22rem)] rounded-full overflow-hidden ring-4 ring-white dark:ring-gray-900 shadow-xl transition-transform duration-500 group-hover:scale-105">
            <img
              src={profilePhoto}
              alt={t("hero.name")}
              width={720}
              height={720}
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute -bottom-4 -left-4 w-28 h-28">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full animate-[spin_16s_linear_infinite]"
            >
              <path
                id="badge-circle"
                d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                fill="none"
              />
              <text
                className="fill-gray-700 dark:fill-gray-300"
                style={{ fontSize: "7.5px" }}
              >
                {/* textLength = circle circumference (2π·38), so the text fills the ring exactly in any language */}
                <textPath
                  href="#badge-circle"
                  textLength="238"
                  lengthAdjust="spacing"
                >
                  {t("hero.badge")} •{" "}
                </textPath>
              </text>
            </svg>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center">
                <Sparkles size={20} className="text-white dark:text-gray-900" />
              </div>
            </div>
          </div>

          <div className="absolute -top-2 -right-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full px-4 py-2 shadow-md flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-mint-500 animate-pulse" />
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
              {t("hero.available")}
            </span>
          </div>

          <div className="absolute top-6 -left-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full pl-2.5 pr-4 py-2 shadow-md hidden sm:flex items-center gap-2">
            <SiReact
              size={16}
              aria-hidden
              className="text-mint-800 dark:text-mint-300"
            />
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
              React
            </span>
          </div>

          <div className="absolute bottom-8 -right-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full pl-2.5 pr-4 py-2 shadow-md hidden sm:flex items-center gap-2">
            <SiTypescript
              size={16}
              aria-hidden
              className="text-mint-800 dark:text-mint-300"
            />
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
              TypeScript
            </span>
          </div>
        </div>

        <div>
          <p className="text-gray-900 dark:text-white font-semibold text-lg mb-3">
            {t("hero.greeting")}
          </p>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-5 leading-tight">
            {t("hero.name")}
          </h1>
          <h2 className="text-2xl text-gray-800 dark:text-gray-100 mb-8">
            {t("hero.title")}
          </h2>
          <p className="text-gray-800 dark:text-gray-100 max-w-md mb-10 text-lg leading-relaxed">
            {t("hero.description")}
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="https://interactive-resume-ochre.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-coral-500 text-gray-900 whitespace-nowrap px-6 sm:px-7 py-3.5 rounded-lg font-medium hover:bg-coral-400 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-mint-400 dark:focus-visible:ring-offset-mint-900 transition-all duration-200 inline-block shadow-lg shadow-coral-500/30"
            >
              {t("hero.resume")}
            </a>
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg font-medium px-6 sm:px-7 py-3.5 bg-white text-gray-900 border border-white shadow-lg shadow-gray-900/10 hover:bg-gray-50 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:shadow-black/40 dark:hover:bg-gray-700 dark:hover:border-mint-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-all duration-200"
            >
              <Download size={18} />
              {t("hero.downloadCv")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero;
