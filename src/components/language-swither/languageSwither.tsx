import { useTranslation } from 'react-i18next';
import css from './languageSwither.module.css';

function LanguageSwither() {
  const { i18n } = useTranslation();

  return (
    <select value={i18n.resolvedLanguage} onChange={(e) => i18n.changeLanguage(e.target.value)} className={css.languageSwither}>
        <option value="en">English</option>
        <option value="ru">Русский</option>
    </select>
  );
}

export default LanguageSwither;