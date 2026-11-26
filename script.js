document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".main-navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.05)";
    } else {
      navbar.style.boxShadow = "none";
    }
  });

  const navLinks = document.querySelectorAll(".nav-link");
  const navbarCollapse = document.getElementById("mainNav");
  const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse.classList.contains("show")) {
        bsCollapse.hide();
      }
    });
  });
});
