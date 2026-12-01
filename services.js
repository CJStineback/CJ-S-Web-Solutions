const planet = document.querySelector("#jupiter");
const toggle = document.querySelector("#motion");
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
let playRequested = !motionPreference.matches;

function updatePlayback() {
    if (!playRequested || document.hidden) {
        planet.pause();
        return;
    }
    if (!planet.hasAttribute("src")) planet.src = "assets/services-jupiter.mp4";
    planet.play().catch(() => { toggle.textContent = "Play motion"; });
}

toggle.hidden = false;
toggle.addEventListener("click", () => {
    playRequested = planet.paused;
    updatePlayback();
});
planet.addEventListener("play", () => { toggle.textContent = "Pause motion"; });
planet.addEventListener("pause", () => { toggle.textContent = "Play motion"; });
motionPreference.addEventListener("change", () => {
    playRequested = !motionPreference.matches;
    updatePlayback();
});
document.addEventListener("visibilitychange", updatePlayback);
updatePlayback();
