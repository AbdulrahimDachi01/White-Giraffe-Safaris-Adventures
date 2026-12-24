import { useEffect } from "react";

/* Applies a page's own styles, title and scripts while the page is shown. */
export function usePage({ css, script, title }) {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    if (title) document.title = title;
    return () => style.remove();
  }, [css, title]);

  useEffect(() => {
    if (!script) return;
    const s = document.createElement("script");
    s.textContent = script;
    document.body.appendChild(s);
    s.remove();
  }, [script]);
}
