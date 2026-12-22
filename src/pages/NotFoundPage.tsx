import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { usePageMeta } from "../utils/usePageMeta";

function NotFoundPage() {
  const { t } = useTranslation();
  usePageMeta({
    title: t("notFound.title"),
    description: t("notFound.description"),
  });

  return (
    <section className="max-w-2xl mx-auto px-8 py-32 text-center">
      <p className="text-8xl font-extrabold tracking-tight bg-gradient-to-r from-mint-800 to-mint-500 dark:from-mint-300 dark:to-mint-500 bg-clip-text text-transparent mb-6">
        404
      </p>
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
        {t("notFound.title")}
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-10">
        {t("notFound.description")}
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-coral-500 text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-coral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-700 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50 dark:focus-visible:ring-offset-gray-950 transition-colors"
      >
        <ArrowLeft size={18} />
        {t("notFound.backHome")}
      </Link>
    </section>
  );
}

export default NotFoundPage;
