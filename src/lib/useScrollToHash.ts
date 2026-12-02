import { useEffect } from "react";

/** Al montar una página, desplaza al ancla de la URL (p. ej. /#planes, /soporte#faq). */
export function useScrollToHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);
}
