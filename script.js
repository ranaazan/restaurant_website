document.addEventListener("DOMContentLoaded", () => {
  let slideIndex = 0;
  const slides = document.querySelectorAll(".slideshow .slide");
  const dots = document.querySelectorAll(".slideshow .dot");

  function showSlide(n) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active");
      dots[i].classList.remove("active");
    });
    slides[n].classList.add("active");
    dots[n].classList.add("active");
  }

  function nextSlide() {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
  }

  // Auto-slide every 5 seconds
  setInterval(nextSlide, 5000);

  // Dot click event
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      slideIndex = i;     // update index
      showSlide(slideIndex);
    });
  });

  // Show first slide
  showSlide(slideIndex);
});
