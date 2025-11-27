// ===== custom cursor (same as your other pages) =====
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

// ===== intro animation =====
const tl = gsap.timeline({
  defaults: { duration: 1.1, ease: "power3.inOut" },
});

tl.from("nav", { y: -40, opacity: 0 })
  .from(".about-layout", { opacity: 0, y: 30 }, "-=0.6")
  .from(".bottom-section", { opacity: 0, y: 20 }, "-=0.6");

// subtle float on image cards
gsap.to(".about-image-frame", {
  y: -8,
  duration: 5,
  ease: "sine.inOut",
  repeat: -1,
  yoyo: true,
});

// ===== scroll → highlight left tabs =====
const sections = document.querySelectorAll(".about-section");
const progressItems = document.querySelectorAll(".about-progress-item");
const scrollContainer = document.querySelector(".about-sections");

function setActiveSection(name) {
  progressItems.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === name);
  });
}

function scrollToSection(name) {
  const target = document.querySelector(`.about-section[data-section="${name}"]`);
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

// clicking the About tab in the top nav should always go to Summary on this page
const aboutNavLink = document.querySelector(".nav-about > a");

if (aboutNavLink) {
  aboutNavLink.addEventListener("click", (e) => {
    e.preventDefault();
    scrollToSection("summary");
    history.replaceState(null, "", "#summary");
  });
}

// click on left labels
progressItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    scrollToSection(btn.dataset.section);
  });
});

// Observe which section is visible inside the scrolling container
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const name = entry.target.dataset.section;
        entry.target.classList.add("visible");
        setActiveSection(name);
        history.replaceState(null, "", `#${name}`);
      }
    });
  },
  {
    root: scrollContainer, // <- scroll inside .about-sections
    threshold: 0.55,
  }
);

sections.forEach((sec) => observer.observe(sec));

// Support deep links: about.html#scouting
function initFromHash() {
  const hash = window.location.hash.replace("#", "");
  if (!hash) return;
  const allowed = ["summary", "scouting", "lego"];
  if (!allowed.includes(hash)) return;
  scrollToSection(hash);
}

initFromHash();
window.addEventListener("hashchange", initFromHash);
