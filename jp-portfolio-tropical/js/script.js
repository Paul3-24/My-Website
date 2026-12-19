/* =========================================================
   John Paul Gamo — Portfolio scripts
   Small, dependency-free helpers.
   ========================================================= */
(function () {
  "use strict";

  const header = document.querySelector(".site-header");
  const nav = document.getElementById("site-nav");
  const toggle = document.querySelector(".nav-toggle");

  /* ---------- Header shadow on scroll ---------- */
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".visually-hidden").textContent = open ? "Close menu" : "Open menu";
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Highlight the nav link of the section in view ---------- */
  const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => observer.observe(s));
  }

  /* ---------- Project links that are still "#" ----------
     Shows "Link coming soon" instead of a dead link.
     Replace href="#" in index.html with your real URL to enable it. */
  document.querySelectorAll("[data-project-link]").forEach((link) => {
    const href = link.getAttribute("href");
    if (href && href !== "#") {
      link.target = "_blank";
      link.rel = "noopener";
      return;
    }
    link.removeAttribute("href");
    if (link.classList.contains("project-link")) {
      link.classList.add("is-pending");
      link.setAttribute("aria-disabled", "true");
      link.textContent = "Link coming soon";
    }
  });

  /* ---------- Resume download ----------
     If the PDF hasn't been added to /resume yet, show a note instead of a 404. */
  const resumeLinks = document.querySelectorAll("#resume-link, [data-resume]");
  const resumeNote = document.getElementById("resume-note");
  const resumeUrl = document.getElementById("resume-link").getAttribute("href");

  if (location.protocol.startsWith("http")) {
    fetch(resumeUrl, { method: "HEAD" })
      .then((res) => {
        const type = res.headers.get("content-type") || "";
        if (!res.ok || !type.includes("pdf")) throw new Error("missing");
      })
      .catch(() => {
        resumeLinks.forEach((link) => {
          link.addEventListener("click", (e) => {
            e.preventDefault();
            resumeNote.hidden = false;
            resumeNote.textContent = "My resume PDF will be available here soon. Please reach me by email in the meantime.";
          });
        });
      });
  }

  /* ---------- Certificate lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = lightbox.querySelector("img");

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
      if (typeof lightbox.showModal === "function") lightbox.showModal();
      else window.open(lightboxImg.src, "_blank");
    });
  });
  lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
