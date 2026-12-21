import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Download } from "lucide-react";

function HireCta() {
  const { t } = useTranslation();

  return (
    <section className="px-8 max-w-6xl mx-auto">
      <div className="relative overflow-hidden rounded-3xl bg-gray-900 dark:bg-gray-900 dark:border dark:border-gray-800 px-8 py-14 sm:px-14 text-center">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-mint-500 to-coral-500"
        />
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          {t("hire.title")}
        </h2>
        <p className="text-gray-300 max-w-xl mx-auto mb-8 text-lg">
          {t("hire.text")}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 bg-coral-500 text-gray-900 px-7 py-3.5 rounded-lg font-medium hover:bg-coral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-700 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 transition-colors"
          >
            {t("hire.cta")}
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
          <a
            href="/cv.pdf"
            download
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg font-medium text-white border border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-700 transition-colors"
          >
            <Download size={18} />
            {t("hire.cv")}
          </a>
        </div>
      </div>
    </section>
  );
}

export default HireCta;
