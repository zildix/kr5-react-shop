import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// При переходе на другую страницу SPA прокручиваем окно наверх:
// браузер сам этого не делает, потому что страница не перезагружается.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default ScrollToTop;
