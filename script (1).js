const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  toggle.textContent =
    document.body.classList.contains("light-mode") ? "🌙" : "☀️";
});

document.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.pageX) / 25;
  const y = (window.innerHeight / 2 - e.pageY) / 25;

  gsap.to(".circle-wrapper", {
    rotateY: x,
    rotateX: -y,
    duration: 1,
    ease: "power3.out"
  });
});
