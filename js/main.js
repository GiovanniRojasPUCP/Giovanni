/**
 * ============================================================================
 * Main JavaScript - Giovanni Rojas Portfolio
 * 100% Vanilla ES6+ without external dependencies
 * ============================================================================
 */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initCopyButtons();
  initParallax();
  setCurrentYear();
});

/**
 * Handles navigation bar interactions, active links spy, and mobile menu toggle.
 */
function initNavigation() {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("primary-navigation");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  // Mobile menu toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      navMenu.classList.toggle("is-open", !isExpanded);
    });

    // Close menu when clicking a navigation link
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
      });
    });

    // Close menu on pressing Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
        navToggle.focus();
      }
    });

    // Close when clicking outside of the header
    document.addEventListener("click", (e) => {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
      }
    });
  }

  // Active section indicator on scroll using IntersectionObserver
  if ("IntersectionObserver" in window && sections.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -55% 0px",
      threshold: 0,
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const href = link.getAttribute("href");
            if (href === `#${currentId}`) {
              link.classList.add("active");
            } else if (href && href.startsWith("#")) {
              link.classList.remove("active");
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach((section) => sectionObserver.observe(section));
  }
}

/**
 * Copy to clipboard utility with interactive toast message.
 */
function initCopyButtons() {
  const copyButtons = document.querySelectorAll(".btn-copy");
  const toast = document.getElementById("toast-notice");
  const toastText = document.getElementById("toast-text");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    if (toastText) toastText.textContent = message;
    toast.classList.add("show");

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const textToCopy = btn.getAttribute("data-copy");
      if (!textToCopy) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(textToCopy);
        } else {
          // Fallback for non-HTTPS or older browsers
          const textArea = document.createElement("textarea");
          textArea.value = textToCopy;
          textArea.style.position = "fixed";
          textArea.style.left = "-999999px";
          textArea.style.top = "-999999px";
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand("copy");
          textArea.remove();
        }

        showToast(`¡Copiado: ${textToCopy}!`);

        // Micro-animation on button
        btn.style.transform = "scale(0.92)";
        setTimeout(() => {
          btn.style.transform = "";
        }, 150);
      } catch (err) {
        showToast("Error al copiar texto");
      }
    });
  });
}

/**
 * Subtle desktop mouse parallax on hero isometric scene and floating elements.
 * Respects prefers-reduced-motion.
 */
function initParallax() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || window.innerWidth < 1024) return;

  const heroSection = document.querySelector(".hero-section");
  const isoScene = document.getElementById("hero-isometric-scene");
  const floatingLetters = document.querySelectorAll(".block-letter");

  if (!heroSection || !isoScene) return;

  let ticking = false;
  let mouseX = 0;
  let mouseY = 0;

  heroSection.addEventListener("mousemove", (e) => {
    const rect = heroSection.getBoundingClientRect();
    mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    mouseY = (e.clientY - rect.top) / rect.height - 0.5;

    if (!ticking) {
      window.requestAnimationFrame(() => {
        const moveX = mouseX * 16;
        const moveY = mouseY * 12;

        isoScene.style.transform = `translate3d(${moveX * 0.8}px, ${moveY * 0.8}px, 0)`;

        ticking = false;
      });
      ticking = true;
    }
  });

  heroSection.addEventListener("mouseleave", () => {
    isoScene.style.transform = "translate3d(0, 0, 0)";
    isoScene.style.transition = "transform 0.4s ease-out";
    setTimeout(() => {
      isoScene.style.transition = "";
    }, 400);
  });
}

/**
 * Sets current year in the footer dynamically.
 */
function setCurrentYear() {
  const yearElement = document.getElementById("current-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}
