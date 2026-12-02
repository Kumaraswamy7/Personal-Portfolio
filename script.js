
var mb = document.getElementById("mb"), nv = document.getElementById("nv");
mb.onclick = function () { var o = nv.classList.toggle("open"); mb.setAttribute("aria-expanded", o) };
nv.onclick = function () { nv.classList.remove("open"); mb.setAttribute("aria-expanded", "false") };
var hd = document.querySelector("header"), pg = document.getElementById("pg");
function sc() { var h = document.documentElement.scrollHeight - innerHeight; pg.style.transform = "scaleX(" + (h > 0 ? scrollY / h : 0) + ")"; hd.classList.toggle("sc", scrollY > 8) }
addEventListener("scroll", sc, { passive: true }); sc();
document.getElementById("tg").onclick = function () { var R = document.documentElement, d = R.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"), n = d === "dark" ? "light" : "dark"; R.setAttribute("data-theme", n); try { localStorage.setItem("theme", n) } catch (e) { } };
var projectsToggle = document.getElementById("projects-toggle"), fourthProject = document.getElementById("project-four");
projectsToggle.onclick = function () {
    var showAll = fourthProject.hidden;
    fourthProject.hidden = !showAll;
    projectsToggle.textContent = showAll ? "Show fewer" : "View all projects";
    projectsToggle.setAttribute("aria-expanded", String(showAll));
    sc();
};
var rd = matchMedia("(prefers-reduced-motion:reduce)").matches;
function cnt(b) {
    var v = parseInt(b.textContent), x = b.textContent.replace(/\d+/, ""), t0 = null; if (rd || !v) return;
    function f(t) { t0 = t0 || t; var k = Math.min((t - t0) / 1000, 1); b.textContent = Math.round(v * (1 - Math.pow(1 - k, 3))) + x; if (k < 1) requestAnimationFrame(f) } requestAnimationFrame(f)
}
function splitHeading(heading) {
    var label = heading.textContent.replace(/\s+/g, " ").trim();
    if (!label) return;
    heading.setAttribute("aria-label", label);
    var fragment = document.createDocumentFragment();
    label.split(" ").forEach(function (word, index) {
        if (index) fragment.appendChild(document.createTextNode(" "));
        var span = document.createElement("span");
        span.className = "scroll-word";
        span.setAttribute("aria-hidden", "true");
        span.textContent = word;
        span.style.setProperty("--word-start", Math.min(index, 4) * 5 + "%");
        span.style.setProperty("--word-delay", Math.min(index, 5) * 30 + "ms");
        fragment.appendChild(span);
    });
    heading.replaceChildren(fragment);
}
if (!rd) document.querySelectorAll(".hero h1, main section h2").forEach(splitHeading);
var revealSelector = ".hero, .hero > * > *, .hero .row .btn, .hero .soc .ic, main section h2, main section p, .about > *, .split, .split > *, .sk, .pan, .pan > .tag, .pan > h2, .pan > .sub, .pan > .tl, .pan > .st, .st > div, .grid > .card, .box, .tech span, .cta, .cta > *, .cta li, footer";
var revealItems = document.querySelectorAll(revealSelector);
function revealIndex(item) {
    var siblings = Array.prototype.filter.call(item.parentNode.children, function (child) {
        return child.matches(revealSelector);
    });
    return Math.max(siblings.indexOf(item), 0);
}
if (!rd && document.documentElement.classList.contains("scroll-driven")) {
    revealItems.forEach(function (item) {
        var order = revealIndex(item);
        item.style.setProperty("--scroll-start", Math.min(order, 4) * 4 + "%");
        item.style.setProperty("--scroll-x", order % 2 ? "var(--scroll-side)" : "var(--scroll-side-negative)");
        item.style.setProperty("--scroll-exit-x", order % 2 ? "var(--scroll-side-negative)" : "var(--scroll-side)");
        item.classList.add("rv");
    });
} else if (!rd && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
    }, { threshold: .08, rootMargin: "0px 0px -4% 0px" });
    revealItems.forEach(function (item) {
        var order = revealIndex(item);
        item.style.setProperty("--reveal-delay", Math.min(order, 4) * 55 + "ms");
        item.style.setProperty("--reveal-x", order % 2 ? "6px" : "-6px");
        item.style.setProperty("--reveal-exit-x", order % 2 ? "-5px" : "5px");
        item.classList.add("rv");
        io.observe(item);
    });
}
if (!rd && "IntersectionObserver" in window) {
    var statsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            document.querySelectorAll(".st b").forEach(cnt);
            statsObserver.unobserve(entry.target);
        });
    }, { threshold: .35 });
    document.querySelectorAll(".st").forEach(function (stats) { statsObserver.observe(stats) });
}
var ls = document.querySelectorAll('nav a[href^="#"]:not(.rs)'), secs = document.querySelectorAll("main section"), lock = 0;
function mark(id) { ls.forEach(function (a) { var on = a.getAttribute("href") === "#" + id; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current") }) }
function spy() {
    if (Date.now() < lock) return; var y = innerHeight * .35, cur = "";
    secs.forEach(function (x) { if (x.getBoundingClientRect().top <= y) cur = x.dataset.nav || x.id });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = "contact"; mark(cur)
}
addEventListener("scroll", spy, { passive: true }); addEventListener("resize", spy); spy();
ls.forEach(function (a) { a.addEventListener("click", function () { mark(a.getAttribute("href").slice(1)); lock = Date.now() + 1000; setTimeout(spy, 1050) }) });

