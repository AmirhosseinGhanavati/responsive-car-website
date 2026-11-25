/*=============== SHOW / HIDE MENU ===============*/
const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");
const navClose = document.getElementById("nav-close");

/* باز کردن منو */
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

/* بستن منو */
if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

/* بستن منو با کلیک روی لینک‌ها */
const navLink = document.querySelectorAll(".nav-link");

function linkAction() {
  navMenu.classList.remove("show-menu");
}
navLink.forEach((n) => n.addEventListener("click", linkAction));

/*=============== CHANGE HEADER BACKGROUND ===============*/
function scrollHeader() {
  const header = document.getElementById("header");
  if (window.scrollY >= 50) {
    header.classList.add("scroll-header");
  } else {
    header.classList.remove("scroll-header");
  }
}
window.addEventListener("scroll", scrollHeader);

/*=============== SWIPER POPULAR ===============*/
let swiperPopular = new Swiper(".popular--container", {
  loop: true,
  spaceBetween: 24,
  slidesPerView: "auto",
  grabCursor: true,
  pagination: {
    el: ".swiper-pagination",
    dynamicBullets: true,
  },
  breakpoints: {
    768: {
      slidesPerView: 3,
    },
    1024: {
      spaceBetween: 48,
    },
  },
});

/*=============== MIXITUP FILTER FEATURED ===============*/
let mixerFeatured = mixitup(".featured--content", {
  selectors: {
    target: ".featured--card",
  },
  animation: {
    duration: 300,
  },
});

/* Active featured filter button */
const linkFeatured = document.querySelectorAll(".featured--item");

function activeFeatured() {
  linkFeatured.forEach((i) => i.classList.remove("active-featured"));
  this.classList.add("active-featured");
}
linkFeatured.forEach((i) => i.addEventListener("click", activeFeatured));

/*=============== SHOW SCROLL UP ===============*/
function scrollUp() {
  const scrollUp = document.getElementById("scroll-up");
  if (window.scrollY >= 350) {
    scrollUp.classList.add("show-scroll");
  } else {
    scrollUp.classList.remove("show-scroll");
  }
}
window.addEventListener("scroll", scrollUp);

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight,
      sectionTop = current.offsetTop - 58,
      sectionId = current.getAttribute("id"),
      link = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);

    if (!link) return;

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      link.classList.add("active-link");
    } else {
      link.classList.remove("active-link");
    }
  });
}
window.addEventListener("scroll", scrollActive);

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2500,
  delay: 400,
});

sr.reveal(".home--title, .popular--container, .features--img, .featured--filters");
sr.reveal(".home--subtitle", { delay: 500 });
sr.reveal(".home--elec", { delay: 600 });
sr.reveal(".home--img", { delay: 800 });
sr.reveal(".home--car-data", { delay: 900, interval: 100, origin: "bottom" });
sr.reveal(".home--button", { delay: 1000, origin: "bottom" });
sr.reveal(".about--group, .offer--data", { origin: "left" });
sr.reveal(".about--data, .offer--img", { origin: "right" });
sr.reveal(".features--map", { delay: 600, origin: "bottom" });
sr.reveal(".features--card", { interval: 300 });
sr.reveal(".featured--card, .logos--content, .footer--content", { interval: 100 });
