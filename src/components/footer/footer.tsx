import { useTranslation } from 'react-i18next';
import css from './footer.module.css'

function Footer() {
    const { t } = useTranslation();

    return (
      <footer className={css.footer}>
        <div className={css.footer_content}>
          <p>{t('logo.title')} 2026</p>
        </div>
      </footer>
    );
  }
  
export default Footer;
  