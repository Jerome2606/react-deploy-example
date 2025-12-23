import { useTranslation } from "react-i18next";
import styles from "./styles/LanguageSwitcher.module.css";

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "fr" : "en";
    i18n.changeLanguage(newLang);
  };

  return (
    <button onClick={toggleLanguage} className={styles.button}>
      {i18n.language === "en" ? "🇫🇷 Français" : "🇬🇧 English"}
    </button>
  );
};
