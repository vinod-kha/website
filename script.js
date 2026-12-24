const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const year = document.getElementById("year");
const rotator = document.querySelector(".hero-rotator");
const locationButtons = document.querySelectorAll("[data-location]");
const locationDetails = document.querySelectorAll("[data-detail]");
const accordion = document.querySelector("[data-accordion]");
const sectionLinks = document.querySelectorAll('.site-nav a[href^="#"]');
const heroVideo = document.getElementById("hero-video");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

const startHeroVideo = () => {
  if (!heroVideo) return;
  const tryPlay = () => {
    const play = heroVideo.play();
    if (play && typeof play.catch === "function") {
      play.catch(() => {
        // Autoplay can fail until user gesture; muted + playsinline usually works.
      });
    }
  };
  if (heroVideo.readyState >= 2) tryPlay();
  else heroVideo.addEventListener("loadeddata", tryPlay, { once: true });
};

startHeroVideo();

const onScroll = () => {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 12);
};

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    });
  });
}

if (rotator) {
  const slides = Array.from(rotator.querySelectorAll("span"));
  let index = 0;

  window.setInterval(() => {
    slides[index].classList.remove("is-active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("is-active");
  }, 3200);
}

locationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-location");
    locationButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    locationDetails.forEach((detail) => {
      detail.classList.toggle("is-hidden", detail.getAttribute("data-detail") !== key);
    });
  });
});

if (accordion) {
  accordion.querySelectorAll("details").forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      accordion.querySelectorAll("details").forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });
}

const sections = Array.from(sectionLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const setActiveLink = () => {
  const offset = window.scrollY + 120;
  let current = sections[0];

  sections.forEach((section) => {
    if (section.offsetTop <= offset) current = section;
  });

  sectionLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
  });
};

window.addEventListener("scroll", setActiveLink, { passive: true });
setActiveLink();

const milestones = document.querySelectorAll("[data-milestone]");
if (milestones.length && "IntersectionObserver" in window) {
  const milestoneObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        milestoneObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.35,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  milestones.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
    milestoneObserver.observe(item);
  });
} else {
  milestones.forEach((item) => item.classList.add("is-in"));
}
