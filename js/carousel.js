/* EduLearn Hero Carousel — Dots, Arrows & Pause-on-Interaction */
window.EduLearn = window.EduLearn || {};

window.EduLearn.carousel = (function () {
  let container = null;
  let cards = [];
  let dots = [];
  let activeIndex = 0;
  let autoSlideTimer = null;
  let resumeTimer = null;
  let isPausedByPointer = false;

  function updateActiveState(index) {
    activeIndex = index;
    cards.forEach((card, i) => {
      card.classList.toggle('is-active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
      dot.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
  }

  function scrollToSlide(index) {
    if (!container || !cards.length) return;
    const bounded = (index + cards.length) % cards.length;
    const targetCard = cards[bounded];
    container.scrollTo({
      left: targetCard.offsetLeft - container.offsetLeft,
      behavior: 'smooth'
    });
    updateActiveState(bounded);
  }

  function stop() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  function start() {
    stop();
    if (!container || cards.length <= 1) return;
    autoSlideTimer = setInterval(() => {
      const homePage = document.getElementById('homePage');
      if (!isPausedByPointer && homePage && !homePage.classList.contains('hidden')) {
        scrollToSlide(activeIndex + 1);
      }
    }, 5000);
  }

  function pauseTemporarily() {
    stop();
    if (resumeTimer) clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      if (!isPausedByPointer) start();
    }, 6000);
  }

  function init(onSlideClick) {
    container = document.getElementById('courseCarousel');
    const dotsWrap = document.getElementById('carouselDots');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');

    if (!container || !dotsWrap) return;

    const slides = window.EduLearn.data.heroSlides;
    container.innerHTML = slides
      .map(
        (slide, idx) => `
          <button
            class="thumbnail${idx === 0 ? ' is-active' : ''}"
            type="button"
            data-route="${slide.targetRoute}"
            aria-label="Open ${slide.title}"
            style="background:${slide.fallbackColor};"
          >
            <img
              src="${slide.image}"
              alt="${slide.alt}"
              loading="${idx === 0 ? 'eager' : 'lazy'}"
              decoding="async"
            >
          </button>
        `
      )
      .join('');

    dotsWrap.innerHTML = slides
      .map(
        (slide, idx) => `
          <button
            class="carousel-dot${idx === 0 ? ' is-active' : ''}"
            type="button"
            aria-label="Go to slide ${idx + 1}"
            aria-current="${idx === 0 ? 'true' : 'false'}"
            data-index="${idx}"
          ></button>
        `
      )
      .join('');

    cards = Array.from(container.querySelectorAll('.thumbnail'));
    dots = Array.from(dotsWrap.querySelectorAll('.carousel-dot'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const idx = cards.indexOf(entry.target);
            if (idx !== -1) updateActiveState(idx);
          }
        });
      },
      { root: container, threshold: [0.6] }
    );
    cards.forEach((card) => observer.observe(card));

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        if (typeof onSlideClick === 'function') {
          onSlideClick(card.dataset.route || 'batches');
        }
      });
    });

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        pauseTemporarily();
        scrollToSlide(Number(dot.dataset.index));
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        pauseTemporarily();
        scrollToSlide(activeIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        pauseTemporarily();
        scrollToSlide(activeIndex + 1);
      });
    }

    // Pause auto-slide on hover, touch, or keyboard focus
    const shell = container.closest('.carousel-shell');
    if (shell) {
      shell.addEventListener('mouseenter', () => {
        isPausedByPointer = true;
      });
      shell.addEventListener('mouseleave', () => {
        isPausedByPointer = false;
      });
      shell.addEventListener('focusin', () => {
        isPausedByPointer = true;
      });
      shell.addEventListener('focusout', () => {
        isPausedByPointer = false;
      });
    }

    container.addEventListener('touchstart', pauseTemporarily, { passive: true });
    container.addEventListener('wheel', pauseTemporarily, { passive: true });

    start();
  }

  return { init, start, stop, scrollToSlide };
})();
