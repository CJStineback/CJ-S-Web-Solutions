const motionButton = document.getElementById("motion");
motionButton.hidden = false;
motionButton.addEventListener("click", () => {
    const paused = motionButton.parentElement.classList.toggle("paused");
    motionButton.textContent = paused ? "Resume motion" : "Pause motion";
});