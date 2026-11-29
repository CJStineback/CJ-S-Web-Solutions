const sky = document.querySelector(".sky-film");
const skyToggle = document.querySelector(".sky-toggle");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let enabled = !reducedMotion.matches;
try {
    const saved = sessionStorage.getItem("starfield-motion");
    if (saved !== null) enabled = saved === "on";
} catch {}

function showState() {
    skyToggle.textContent = sky.paused ? "Play starfield" : "Pause starfield";
}

function syncSky() {
    if (!enabled || document.hidden) {
        sky.pause();
        return;
    }
    if (!sky.hasAttribute("src")) sky.src = "assets/space-sky.mp4";
    sky.play().catch(showState);
}
skyToggle.hidden = false;
skyToggle.addEventListener("click", () => {
    enabled = sky.paused;
    try { sessionStorage.setItem("starfield-motion", enabled ? "on" : "off"); } catch {}
    syncSky();
});
sky.addEventListener("play", showState);
sky.addEventListener("pause", showState);
reducedMotion.addEventListener("change", () => {
    enabled = !reducedMotion.matches;
    syncSky();
});
document.addEventListener("visibilitychange", syncSky);
syncSky();
