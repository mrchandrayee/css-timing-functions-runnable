const dots = document.querySelectorAll(".dot");
const replay = document.getElementById("replay");
const toggle = document.getElementById("toggle");

replay.addEventListener("click", () => {
  dots.forEach((dot) => {
    dot.style.animation = "none";
    void dot.offsetWidth;
    dot.style.animation = "";
  });
  document.body.classList.remove("paused");
  toggle.textContent = "Pause";
  toggle.setAttribute("aria-pressed", "false");
});

toggle.addEventListener("click", () => {
  const paused = document.body.classList.toggle("paused");
  toggle.textContent = paused ? "Play" : "Pause";
  toggle.setAttribute("aria-pressed", String(paused));
});
