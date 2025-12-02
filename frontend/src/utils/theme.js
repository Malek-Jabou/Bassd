export function appliquerTheme(theme) {
    const body = document.body;
    const value = theme || "sombre";

    const isLight = value === "clair" || value === "light";

    if (isLight) {
        body.classList.add("theme-light");
        body.classList.remove("theme-dark");
    } else {
        body.classList.add("theme-dark");
        body.classList.remove("theme-light");
    }
}
