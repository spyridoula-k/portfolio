// Scroll to projects from "View my work" button
const viewWorkBtn = document.getElementById("viewWorkBtn");
const projectsSection = document.getElementById("projects");

if (viewWorkBtn && projectsSection) {
  viewWorkBtn.addEventListener("click", () => {
    projectsSection.scrollIntoView({ behavior: "smooth" });
  });
}

// Back to top button
const backToTopBtn = document.getElementById("backToTop");

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Εμφάνιση/κρύψιμο ανάλογα με το scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 350) {
      backToTopBtn.classList.remove("hidden");
    } else {
      backToTopBtn.classList.add("hidden");
    }
  });

  // start hidden
  backToTopBtn.classList.add("hidden");
}
