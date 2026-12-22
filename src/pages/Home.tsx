import { useTranslation } from "react-i18next";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import About from "../components/About";
import Experience from "../components/Experience";
import HireCta from "../components/HireCta";
import { usePageMeta } from "../utils/usePageMeta";

function Home() {
  const { t } = useTranslation();
  usePageMeta({ description: t("hero.description"), path: "/" });

  return (
    <>
      <Hero />
      <About />
      <Projects />
      <div className="bg-white dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
        <Experience />
      </div>
      <Skills />
      <HireCta />
    </>
  );
}

export default Home;
