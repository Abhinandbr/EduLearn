/* EduLearn Dynamic View Renderers */
window.EduLearn = window.EduLearn || {};

window.EduLearn.views = (function () {
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(() => {
      toast.classList.remove('visible');
    }, 3000);
  }

  function renderHomeDynamic() {
    const { studyZone, recommendedBatches } = window.EduLearn.data;

    const studyGrid = document.getElementById('studyGrid');
    if (studyGrid) {
      studyGrid.innerHTML = studyZone
        .map(
          (item) => `
            <button class="study-card" type="button" data-route="${item.route}">
              <span class="study-card-icon-wrap" aria-hidden="true">
                <img src="${item.icon}" alt="" loading="lazy" decoding="async">
              </span>
              <span>${item.label}</span>
            </button>
          `
        )
        .join('');
    }

    const batchesWrap = document.getElementById('recommendedBatches');
    if (batchesWrap) {
      batchesWrap.innerHTML = recommendedBatches
        .map(
          (batch) => `
            <article class="recommended-batch-card">
              <img
                class="batch-banner-image"
                src="${batch.banner}"
                alt="${batch.bannerAlt}"
                loading="lazy"
                decoding="async"
              >
              <div class="recommended-batch-content">
                <div class="batch-meta-row">
                  <span class="batch-target">${batch.targetLabel}</span>
                  <span class="batch-language">${batch.language}</span>
                </div>
                <h3 class="recommended-batch-title">${batch.title}</h3>
                <div class="batch-exam-type">
                  <span aria-hidden="true">▤</span>
                  <span>${batch.examType}</span>
                </div>
                <div class="batch-status">
                  <span class="batch-status-dot" aria-hidden="true"></span>
                  <strong>${batch.status}</strong>
                  <span class="batch-status-divider">|</span>
                  <span>${batch.startedText}</span>
                </div>
                <div class="batch-purchase-row">
                  <div class="batch-price-area">
                    <div class="batch-price-line">
                      <span class="batch-current-price">${batch.currentPrice}</span>
                      <span class="batch-old-price">${batch.oldPrice}</span>
                    </div>
                    <div class="batch-discount">${batch.discount}</div>
                  </div>
                  <button
                    class="batch-buy-button"
                    type="button"
                    data-buy-batch="${batch.slug}"
                  >Buy Now</button>
                  <button
                    class="batch-details-button"
                    type="button"
                    data-route="batch/${batch.slug}"
                    aria-label="View ${batch.title} details"
                  >›</button>
                </div>
              </div>
            </article>
          `
        )
        .join('');
    }
  }

  function renderProfile() {
    const profile = window.EduLearn.data.studentProfile;
    const nameEl = document.getElementById('profileName');
    const detailsEl = document.getElementById('studentDetails');

    if (nameEl) nameEl.textContent = profile.name;
    if (detailsEl) {
      detailsEl.innerHTML = profile.details
        .map(
          (row) => `
            <div class="detail-row">
              <span class="detail-label">${row.label}</span>
              <span class="detail-value">${row.value}</span>
            </div>
          `
        )
        .join('');
    }
  }

  function renderMyBatches(container) {
    const { myBatches } = window.EduLearn.data;
    container.className = 'section-view batches-page';
    container.innerHTML = `
      <h1 tabindex="-1">My Batches</h1>
      <div class="batch-list">
        ${myBatches
          .map(
            (batch) => `
              <button class="batch-item" type="button" data-route="course/${batch.slug}">
                <img
                  class="batch-thumb"
                  src="${batch.thumb}"
                  alt="${batch.alt}"
                  loading="lazy"
                  decoding="async"
                >
                <span class="batch-title-wrap">
                  ${batch.active ? '<span class="active-badge">Active</span>' : ''}
                  <span class="batch-title">${batch.title}</span>
                  <span class="batch-subtitle">${batch.subtitle}</span>
                </span>
                <span class="batch-chevron" aria-hidden="true">›</span>
              </button>
            `
          )
          .join('')}
      </div>
    `;
  }

  function renderCourseView(container, slug) {
    const batch = window.EduLearn.data.myBatches.find((b) => b.slug === slug);
    if (!batch) {
      renderMyBatches(container);
      return;
    }

    container.className = 'section-view course-detail-page';

    if (batch.previewImage) {
      container.innerHTML = `
        <h1 tabindex="-1">${batch.title}</h1>
        <div class="ldc-preview-frame">
          <img src="${batch.previewImage}" alt="${batch.previewAlt}" decoding="async">
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <h1 tabindex="-1">${batch.title}</h1>
      <article class="detail-card">
        <img class="detail-banner" src="${batch.thumb}" alt="${batch.alt}" decoding="async">
        <div class="detail-body">
          <div class="batch-meta-row">
            <span class="batch-target">Kerala PSC</span>
            <span class="batch-language">മലയാളം</span>
          </div>
          <p class="detail-lead">${batch.subtitle}. Structured video lectures, SCERT notes, and practice tests for this batch are coming in the next phase.</p>
          <button class="primary-cta" type="button" data-route="batches">Back to My Batches</button>
        </div>
      </article>
    `;
  }

  function renderBatchDetails(container, slug) {
    const batch = window.EduLearn.data.recommendedBatches.find((b) => b.slug === slug);
    if (!batch) {
      renderMyBatches(container);
      return;
    }

    container.className = 'section-view course-detail-page';
    container.innerHTML = `
      <h1 tabindex="-1">${batch.title}</h1>
      <article class="detail-card">
        <img class="detail-banner" src="${batch.banner}" alt="${batch.bannerAlt}" decoding="async">
        <div class="detail-body">
          <div class="batch-meta-row">
            <span class="batch-target">${batch.targetLabel}</span>
            <span class="batch-language">${batch.language}</span>
          </div>
          <div class="batch-status">
            <span class="batch-status-dot" aria-hidden="true"></span>
            <strong>${batch.status}</strong>
            <span class="batch-status-divider">|</span>
            <span>${batch.startedText}</span>
          </div>
          <p class="detail-lead">${batch.summary}</p>
          <ul class="detail-highlights">
            ${batch.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
          <div class="batch-purchase-row">
            <div class="batch-price-area">
              <div class="batch-price-line">
                <span class="batch-current-price">${batch.currentPrice}</span>
                <span class="batch-old-price">${batch.oldPrice}</span>
              </div>
              <div class="batch-discount">${batch.discount}</div>
            </div>
            <button class="batch-buy-button" type="button" data-buy-batch="${batch.slug}">
              Buy Now
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderEmptySection(container, config) {
    container.className = 'section-view';
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon" aria-hidden="true">
          <img src="${config.icon}" alt="">
        </div>
        <h1 tabindex="-1">${config.title}</h1>
        <p>${config.description}</p>
        <button class="primary-cta" type="button" data-route="batches">Explore My Batches</button>
      </div>
    `;
  }

  function renderSettings(container) {
    const isDark = window.EduLearn.theme.isDark();
    container.className = 'section-view settings-page';
    container.innerHTML = `
      <h1 tabindex="-1">Settings</h1>
      <p class="settings-intro">Manage your EduLearn experience.</p>
      <div class="settings-group-title">Account</div>
      <div class="settings-list">
        <button class="settings-row" type="button" data-route="profile" id="settingsProfileButton">
          <span class="settings-icon" aria-hidden="true">👤</span>
          <span class="settings-copy">
            <span class="settings-label">My Profile</span>
            <span class="settings-description">View your student information</span>
          </span>
          <span class="settings-value" aria-hidden="true">›</span>
        </button>
      </div>
      <div class="settings-group-title">Appearance</div>
      <div class="settings-list">
        <button class="settings-row" type="button" id="settingsThemeButton" aria-pressed="${isDark}">
          <span class="settings-icon" id="settingsThemeIcon" aria-hidden="true">${isDark ? '🌙' : '☀️'}</span>
          <span class="settings-copy">
            <span class="settings-label">Dark mode</span>
            <span class="settings-description" id="settingsThemeDescription">${isDark ? 'Dark appearance is enabled' : 'Light appearance is enabled'}</span>
          </span>
          <span class="settings-switch ${isDark ? 'active' : ''}" id="settingsThemeSwitch" aria-hidden="true"></span>
        </button>
      </div>
      <div class="settings-group-title">About</div>
      <div class="settings-list">
        <div class="settings-row">
          <span class="settings-icon" aria-hidden="true">ℹ️</span>
          <span class="settings-copy">
            <span class="settings-label">App version</span>
            <span class="settings-description">You are using the EduLearn demo website</span>
          </span>
          <span class="settings-value settings-version">1.0.0</span>
        </div>
        <button class="settings-row" type="button" data-route="doubts">
          <span class="settings-icon" aria-hidden="true">🛟</span>
          <span class="settings-copy">
            <span class="settings-label">Help &amp; support</span>
            <span class="settings-description">Visit My Doubts to get help navigating EduLearn</span>
          </span>
          <span class="settings-value" aria-hidden="true">›</span>
        </button>
        <button class="settings-row" type="button" id="aboutEduLearnBtn">
          <span class="settings-icon" aria-hidden="true">📄</span>
          <span class="settings-copy">
            <span class="settings-label">About EduLearn</span>
            <span class="settings-description">Kerala PSC learning platform project</span>
          </span>
          <span class="settings-value" aria-hidden="true">›</span>
        </button>
      </div>
    `;

    container.querySelector('#settingsThemeButton').addEventListener('click', () => {
      window.EduLearn.theme.toggle();
    });

    container.querySelector('#aboutEduLearnBtn').addEventListener('click', () => {
      showToast('EduLearn v1.0.0 — Kerala PSC Exam Preparation Platform');
    });
  }

  function renderDoubts(container) {
    container.className = 'section-view chat-page';
    container.innerHTML = `
      <div class="chat-heading">
        <div class="chat-bot-avatar" aria-hidden="true">E</div>
        <div>
          <div class="chat-heading-title" tabindex="-1">EduLearn Assistant</div>
          <div class="chat-heading-status">Demo chat interface</div>
        </div>
      </div>
      <div class="chat-messages" id="chatMessages" aria-live="polite"></div>
      <div class="chat-suggestions" id="chatSuggestions">
        <button class="chat-suggestion" type="button" data-question="Where can I find my courses?">My courses</button>
        <button class="chat-suggestion" type="button" data-question="How do I change the theme?">Change theme</button>
        <button class="chat-suggestion" type="button" data-question="How do I go back home?">Go home</button>
      </div>
      <form class="chat-composer" id="chatForm">
        <textarea class="chat-input" id="chatInput" rows="1" placeholder="Type your message..." aria-label="Type your message"></textarea>
        <button class="chat-send" type="submit" aria-label="Send message" title="Send message">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M22 2 11 13"></path><path d="m22 2-7 20-4-9-9-4 20-7Z"></path>
          </svg>
        </button>
      </form>
    `;

    const greetings = [
      'Hello! Welcome to EduLearn. How can I guide you around the website?',
      'Hi there! I am your EduLearn Assistant. What would you like to find?',
      'Hello! Need help finding a section or using EduLearn?'
    ];

    const messages = container.querySelector('#chatMessages');
    const input = container.querySelector('#chatInput');
    const form = container.querySelector('#chatForm');
    const suggestions = container.querySelector('#chatSuggestions');

    function addChatMessage(reply, sender) {
      const row = document.createElement('div');
      row.className = 'chat-row ' + sender;
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble';

      const text = typeof reply === 'string' ? reply : reply.text;
      bubble.textContent = text;

      if (reply && typeof reply === 'object' && reply.actionLabel && reply.actionRoute) {
        const br = document.createElement('br');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chat-action-btn';
        btn.dataset.route = reply.actionRoute;
        btn.textContent = reply.actionLabel;
        bubble.appendChild(br);
        bubble.appendChild(btn);
      }

      row.appendChild(bubble);
      messages.appendChild(row);
      messages.scrollTop = messages.scrollHeight;
    }

    function showTypingThen(reply) {
      const row = document.createElement('div');
      row.className = 'chat-row bot';
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble chat-typing';
      bubble.setAttribute('aria-label', 'Assistant is typing');
      bubble.innerHTML = '<span></span><span></span><span></span>';
      row.appendChild(bubble);
      messages.appendChild(row);
      messages.scrollTop = messages.scrollHeight;
      window.setTimeout(() => {
        row.remove();
        addChatMessage(reply, 'bot');
      }, 550);
    }

    function normalize(text) {
      return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    }

    function getAssistantReply(raw) {
      const q = normalize(raw);
      const has = (...words) => words.some((word) => q.includes(word));

      if (has('hello', 'hi', 'hey', 'good morning', 'good evening', 'good afternoon')) {
        return 'Hello! 😊 I can help you find your way around EduLearn. Try asking about courses, your profile, settings, the theme, or the home page.';
      }
      if (has('thank', 'thanks', 'thx')) {
        return "You're welcome! Happy learning. Let me know if you need help using EduLearn.";
      }
      if (has('course', 'batch', 'batches', 'ldc', 'lgs', 'cpo', 'vfa', 'excise')) {
        return {
          text: 'You can find your courses in My Study Zone → My Batches, or open the menu (☰) and choose Courses.',
          actionLabel: 'Open My Batches →',
          actionRoute: 'batches'
        };
      }
      if (has('profile', 'student id', 'my details', 'account')) {
        return {
          text: 'Open the menu (☰) in the top-right corner and select Profile to view your student details.',
          actionLabel: 'Open Profile →',
          actionRoute: 'profile'
        };
      }
      if (has('theme', 'dark mode', 'light mode', 'brightness', 'appearance')) {
        return {
          text: 'Use the sun/moon button in the top-right corner or toggle Dark mode in Settings. Your theme choice is saved automatically.',
          actionLabel: 'Open Settings →',
          actionRoute: 'settings'
        };
      }
      if (has('home', 'homepage', 'main page', 'go back', 'return')) {
        return {
          text: 'You can return to the homepage using the Back button, or tap the EduLearn logo whenever it is visible.',
          actionLabel: 'Go Home →',
          actionRoute: 'home'
        };
      }
      if (has('doubt', 'chat', 'ask question', 'ask a question', 'help')) {
        return 'You are already in My Doubts. Type your message in the box at the bottom and tap the send button. I can currently help with website navigation.';
      }
      if (has('history', 'previous class', 'watched')) {
        return {
          text: 'My History is available in the My Study Zone section on the homepage.',
          actionLabel: 'Open My History →',
          actionRoute: 'history'
        };
      }
      if (has('download', 'downloads', 'offline')) {
        return {
          text: 'My Downloads is available in My Study Zone on the homepage.',
          actionLabel: 'Open My Downloads →',
          actionRoute: 'downloads'
        };
      }
      if (has('setting', 'menu', 'hamburger', 'navigation')) {
        return {
          text: 'Tap the three-line menu (☰) in the top-right corner. It contains Profile, Courses, and Settings.',
          actionLabel: 'Open Settings →',
          actionRoute: 'settings'
        };
      }
      if (has('what can you do', 'who are you', 'your name', 'about you')) {
        return 'I am EduLearn Assistant, your website guide. I can help you locate courses, profile, My Study Zone sections, and display settings.';
      }
      return "Sorry, I can only help with navigating and using the EduLearn website right now. Try asking where to find your courses, profile, settings, or how to change the theme.";
    }

    addChatMessage(greetings[Math.floor(Math.random() * greetings.length)], 'bot');

    function sendMessage(text) {
      const message = text.trim();
      if (!message) return;
      addChatMessage(message, 'user');
      input.value = '';
      showTypingThen(getAssistantReply(message));
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      sendMessage(input.value);
      input.focus();
    });

    suggestions.addEventListener('click', (event) => {
      const button = event.target.closest('[data-question]');
      if (!button) return;
      sendMessage(button.dataset.question);
    });

    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        form.requestSubmit();
      }
    });
  }

  return {
    showToast,
    renderHomeDynamic,
    renderProfile,
    renderMyBatches,
    renderCourseView,
    renderBatchDetails,
    renderEmptySection,
    renderSettings,
    renderDoubts
  };
})();
