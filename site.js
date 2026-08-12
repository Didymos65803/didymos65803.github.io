const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

function setNavigation(open) {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", String(open));
    siteNav.classList.toggle("is-open", open);
}

if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
        const isOpen = navToggle.getAttribute("aria-expanded") === "true";
        setNavigation(!isOpen);
    });

    siteNav.addEventListener("click", (event) => {
        if (event.target.closest("a")) setNavigation(false);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setNavigation(false);
            navToggle.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 820) setNavigation(false);
    });
}

document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
});
