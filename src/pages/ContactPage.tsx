import { useTranslation } from "react-i18next";
import Contact from "../components/Contact";
import { usePageMeta } from "../utils/usePageMeta";

function ContactPage() {
  const { t } = useTranslation();
  usePageMeta({
    title: t("contact.eyebrow"),
    description: t("contact.subtitle"),
    path: "/contact",
  });

  return <Contact />;
}

export default ContactPage;
