// ===== custom cursor (same as other pages) =====
const cursorCircle = document.querySelector(".cursor-circle");
const cursorEls = document.querySelectorAll(".cursor");
const hoverEls = document.querySelectorAll(".getHover");

window.addEventListener("mousemove", (e) => {
  const x = e.clientX;
  const y = e.clientY;

  cursorEls.forEach((el) => {
    el.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    el.style.opacity = "1";
  });
});

hoverEls.forEach((el) => {
  el.addEventListener("mouseenter", () => cursorCircle.classList.add("biggerCursor"));
  el.addEventListener("mouseleave", () => cursorCircle.classList.remove("biggerCursor"));
});

// ===== simple GSAP intro =====
const tl = gsap.timeline({
  defaults: { duration: 1.1, ease: "power3.inOut" },
});

tl.from("nav", { y: -40, opacity: 0 })
  .from(".projects-layout", { opacity: 0, y: 30 }, "-=0.6")
  .from(".bottom-section", { opacity: 0, y: 20 }, "-=0.6");