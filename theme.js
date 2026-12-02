(function () {
    var root = document.documentElement;

    try {
        var savedTheme = localStorage.getItem("theme");
        if (savedTheme) root.setAttribute("data-theme", savedTheme);
    } catch (e) { }

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var supportsScrollTimeline = "CSS" in window &&
        CSS.supports("animation-timeline: view()") &&
        CSS.supports("animation-range: entry 0% exit 200%");

    if (!reduceMotion && supportsScrollTimeline) {
        root.classList.add("scroll-driven");
    } else if (!reduceMotion && "IntersectionObserver" in window) {
        root.classList.add("js");
    }
})();
