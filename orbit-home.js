const video = document.querySelector(".space-window video");
const button = document.getElementById("motion");
const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateLabel() {
    button.textContent = video.paused ? "Play motion" : "Pause motion";
}

function playVideo() {
    if (!video.hasAttribute("src")) video.src = video.dataset.src;
    video.play().catch(updateLabel);
}

function followPreference() {
    if (preference.matches) video.pause();
    else playVideo();
    updateLabel();
}

button.hidden = false;
button.addEventListener("click", () => {
    if (video.paused) playVideo();
    else video.pause();
});
video.addEventListener("play", updateLabel);
video.addEventListener("pause", updateLabel);
preference.addEventListener("change", followPreference);
followPreference();
