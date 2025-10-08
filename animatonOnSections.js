document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");
  if (header) {
    header.classList.add("header-animate");
    setTimeout(() => {
      header.classList.remove("header-animate");
    }, 1200);
  }

  const animatedElements = document.querySelectorAll(
    "section, article, .content, .box, .feature, .card, .product-card"
  );

  animatedElements.forEach(el => el.classList.add("scroll-animate"));

  const revealElements = () => {
    const windowHeight = window.innerHeight;
    animatedElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const isVisible = rect.top < windowHeight * 0.85 && rect.bottom > 80;
      if (isVisible) {
        el.classList.add("visible");
      } else {
        el.classList.remove("visible");
      }
    });
  };

  revealElements();
  window.addEventListener("scroll", revealElements);
  window.addEventListener("resize", revealElements);
});
