
/* =================================
   SHRIYA SHAH — PORTFOLIO INTERACTIONS
================================= */

document.addEventListener("DOMContentLoaded", () => {

  // 1. SCROLL REVEAL ANIMATIONS
  // Hero elements are excluded because they have
  // their own CSS animations.

  const revealElements = document.querySelectorAll(
    ".content-section, .intro-strip, .about-section"
  );

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });


  // 2. ACTIVE NAVIGATION HIGHLIGHT

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".navbar nav a");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.remove("active");

            if (
              link.getAttribute("href") ===
              "#" + entry.target.id
            ) {
              link.classList.add("active");
            }
          });
        }
      });
    },
    {
      rootMargin: "-25% 0px -65% 0px"
    }
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });


  // 3. BACK TO TOP BUTTON

  const backToTop = document.createElement("button");

  backToTop.innerHTML = "↑";
  backToTop.className = "back-to-top";
  backToTop.setAttribute("aria-label", "Back to top");

  document.body.appendChild(backToTop);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 450) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });


  // 4. AUTOMATIC FOOTER YEAR

  const footerYear = document.querySelector("footer p:last-child");

  if (footerYear) {
    footerYear.textContent =
      "© " + new Date().getFullYear() + " Shriya Shah";
  }


  // 5. SUBTLE BUTTON FEEDBACK

  const buttons = document.querySelectorAll(
    ".primary-button, .secondary-button, .nav-button"
  );

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.add("clicked");

      setTimeout(() => {
        button.classList.remove("clicked");
      }, 250);
    });
  });

});

