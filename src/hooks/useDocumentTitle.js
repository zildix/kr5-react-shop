import { useEffect } from 'react';

const SITE_NAME = 'ShopProject';

// Заголовок вкладки браузера для каждой страницы SPA.
// document.title — внешняя по отношению к React система, поэтому useEffect.
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE_NAME}` : SITE_NAME;
  }, [title]);
}
