// animation-control.js

window.addEventListener("DOMContentLoaded", () => {
  const isFirstVisit = sessionStorage.getItem("visited");

  if (isFirstVisit) {
    // Remove animation classes on second+ visits
    document.body.classList.remove("animate");
    document.querySelectorAll(".animate-on-load").forEach(el => {
      el.classList.remove("animate-on-load");
    });
  } else {
    sessionStorage.setItem("visited", "true");
  }
});
