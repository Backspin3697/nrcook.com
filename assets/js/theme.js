// Light/dark/auto theme switch. Loaded in <head> without defer so a saved
// choice applies before the first paint. The CSS reads <html data-theme>;
// "auto" (the default) follows the system setting. Without JavaScript the
// attribute is never set, the switch stays hidden and the site stays on auto.
(() => {
  const key = "theme";
  const root = document.documentElement;

  const show = (value) => {
    const theme = value === "light" || value === "dark" ? value : "auto";
    root.dataset.theme = theme;
    const input = document.querySelector(`.theme-switch [value="${theme}"]`);
    if (input) input.checked = true;
  };

  // localStorage throws when the browser blocks site data; use auto then.
  const load = () => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const save = (theme) => {
    try {
      if (theme === "auto") localStorage.removeItem(key);
      else localStorage.setItem(key, theme);
    } catch { /* the choice still applies to this page */ }
  };

  show(load());

  document.addEventListener("DOMContentLoaded", () => {
    show(root.dataset.theme);
    document.querySelector(".theme-switch").addEventListener("change", (event) => {
      show(event.target.value);
      save(event.target.value);
    });
  });

  // Keep other open tabs, and pages restored by the back button, in step.
  addEventListener("storage", () => show(load()));
  addEventListener("pageshow", (event) => { if (event.persisted) show(load()); });
})();
