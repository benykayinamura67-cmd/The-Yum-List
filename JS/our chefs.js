
document.addEventListener("DOMContentLoaded", function () {

  const hero = document.querySelector("#yumChefsHero");

  if (!hero) return;

  const track = hero.querySelector(".yum-chef-track");
  const slides = hero.querySelectorAll(".yum-chef-slide");
  const nextBtn = hero.querySelector(".yum-chef-next");
  const prevBtn = hero.querySelector(".yum-chef-prev");
  const counter = hero.querySelector("#yumCurrentSlide");
  const progress = hero.querySelector("#yumChefsProgress");

  let current = 0;
  let timer;

  const total = slides.length;
  const interval = 6500;

  function showSlide(index) {

    current = (index + total) % total;

    // Move the entire picture and story horizontally
    track.style.transform = `translateX(-${current * 100}%)`;

    // Update active slide
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === current);
    });

    // Update counter
    counter.textContent = String(current + 1).padStart(2, "0");

    // Update progress bar
    progress.style.width = `${((current + 1) / total) * 100}%`;
  }

  function nextSlide() {
    showSlide(current + 1);
  }

  function previousSlide() {
    showSlide(current - 1);
  }

  function startAutoplay() {
    clearInterval(timer);
    timer = setInterval(nextSlide, interval);
  }

  nextBtn.addEventListener("click", function () {
    nextSlide();
    startAutoplay();
  });

  prevBtn.addEventListener("click", function () {
    previousSlide();
    startAutoplay();
  });

  // Pause when the visitor hovers over the hero
  hero.addEventListener("mouseenter", function () {
    clearInterval(timer);
  });

  hero.addEventListener("mouseleave", function () {
    startAutoplay();
  });

  // Mobile swipe support
  let touchStartX = 0;

  hero.addEventListener("touchstart", function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  hero.addEventListener("touchend", function (e) {

    const touchEndX = e.changedTouches[0].screenX;
    const difference = touchEndX - touchStartX;

    if (Math.abs(difference) > 50) {
      if (difference < 0) {
        nextSlide();
      } else {
        previousSlide();
      }

      startAutoplay();
    }

  }, { passive: true });

  showSlide(0);
  startAutoplay();

});
