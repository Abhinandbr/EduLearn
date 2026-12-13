/* EduLearn Application Entry Point */
(function () {
  const { router, theme, carousel, views, data } = window.EduLearn;

  const brandArea = document.getElementById('brandArea');
  const homePage = document.getElementById('homePage');
  const sectionView = document.getElementById('sectionView');
  const profilePage = document.getElementById('profilePage');
  const menuButton = document.getElementById('menuButton');
  const settingsMenu = document.getElementById('settingsMenu');
  const logoutButton = document.getElementById('logoutButton');

  function setMenuOpen(open) {
    settingsMenu.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  }

  function renderBrandLogo() {
    brandArea.innerHTML =
      '<button class="brand-button" id="brandHomeButton" type="button" aria-label="EduLearn home">' +
      '<span class="brand">Edu<span>Learn</span></span>' +
      '</button>';
    document.getElementById('brandHomeButton').addEventListener('click', () => {
      router.navigate('home');
    });
  }

  function renderBackButton() {
    brandArea.innerHTML =
      '<button class="back-button" id="backButton" type="button">' +
      '<span aria-hidden="true">←</span> Back</button>';
    document.getElementById('backButton').addEventListener('click', () => {
      router.goBack();
    });
  }

  function focusViewHeading(container) {
    const target = container.querySelector('h1, h2, [tabindex="-1"]');
    if (target) {
      target.focus({ preventScroll: true });
    }
  }

  function handleRoute(route) {
    setMenuOpen(false);

    if (route === 'home') {
      homePage.classList.remove('hidden');
      homePage.hidden = false;
      sectionView.classList.add('hidden');
      sectionView.hidden = true;
      profilePage.classList.add('hidden');
      profilePage.hidden = true;
      renderBrandLogo();
      carousel.start();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    carousel.stop();
    homePage.classList.add('hidden');
    homePage.hidden = true;
    renderBackButton();

    if (route === 'profile') {
      sectionView.classList.add('hidden');
      sectionView.hidden = true;
      profilePage.classList.remove('hidden');
      profilePage.hidden = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      focusViewHeading(profilePage);
      return;
    }

    profilePage.classList.add('hidden');
    profilePage.hidden = true;
    sectionView.classList.remove('hidden');
    sectionView.hidden = false;
    sectionView.innerHTML = '';

    if (route === 'batches') {
      views.renderMyBatches(sectionView);
    } else if (route === 'settings') {
      views.renderSettings(sectionView);
    } else if (route === 'doubts') {
      views.renderDoubts(sectionView);
    } else if (route === 'history') {
      views.renderEmptySection(sectionView, {
        title: 'My History',
        icon: 'assets/images/study-zone/history.webp',
        description: 'Your recently watched classes and revision sessions will appear here once you start learning.'
      });
    } else if (route === 'downloads') {
      views.renderEmptySection(sectionView, {
        title: 'My Downloads',
        icon: 'assets/images/study-zone/downloads.webp',
        description: 'Downloaded PDF notes and offline study materials will appear here for quick revision.'
      });
    } else if (route.startsWith('course/')) {
      views.renderCourseView(sectionView, route.slice('course/'.length));
    } else if (route.startsWith('batch/')) {
      views.renderBatchDetails(sectionView, route.slice('batch/'.length));
    } else {
      router.navigate('home', { force: true });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    focusViewHeading(sectionView);
  }

  // Global delegated click handlers for [data-route] and [data-buy-batch]
  document.addEventListener('click', (event) => {
    const routeTrigger = event.target.closest('[data-route]');
    if (routeTrigger) {
      router.navigate(routeTrigger.dataset.route);
      return;
    }

    const buyTrigger = event.target.closest('[data-buy-batch]');
    if (buyTrigger) {
      const batch = data.recommendedBatches.find((b) => b.slug === buyTrigger.dataset.buyBatch);
      const name = batch ? batch.title : 'this batch';
      views.showToast(`Online enrolment for ${name} is coming soon.`);
      return;
    }

    if (!event.target.closest('.menu-wrap')) {
      setMenuOpen(false);
    }
  });

  menuButton.addEventListener('click', (event) => {
    event.stopPropagation();
    setMenuOpen(!settingsMenu.classList.contains('open'));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
  });

  if (logoutButton) {
    logoutButton.addEventListener('click', () => {
      views.showToast('You are currently viewing EduLearn in demo mode.');
    });
  }

  // Initialize application modules
  theme.init();
  views.renderHomeDynamic();
  views.renderProfile();
  carousel.init((targetRoute) => router.navigate(targetRoute));
  router.init(handleRoute);
})();
