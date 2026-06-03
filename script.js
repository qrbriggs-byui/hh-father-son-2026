const tabButtons = document.querySelectorAll(".tab-btn[data-target]");
const panels = document.querySelectorAll(".panel");
const rsvpButton = document.querySelector('.tab-btn[data-url]');

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.target;
    if (!targetId) return;

    tabButtons.forEach((b) => b.classList.remove("active"));
    panels.forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(targetId)?.classList.add("active");
  });
});

if (rsvpButton) {
  rsvpButton.addEventListener("click", () => {
    const url = rsvpButton.dataset.url;
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  });
}