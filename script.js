/* =========================================================
   23 Years of Love — interactions & magic
   - Floating petals + fireflies
   - Navbar scroll style + mobile menu
   - "Open Our Family Story" smooth scroll
   - Parent modals (Amma / Daddy)
   - Scroll reveal animations
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------------------------
     1. FLOATING MAGIC LAYER — petals + glowing fireflies
     Adjust PETAL_COUNT / FIREFLY_COUNT to add more or fewer.
  ---------------------------------------------------------- */
  const magicLayer = document.getElementById('magicLayer');
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const PETAL_COUNT = isMobile ? 8 : 14;
  const FIREFLY_COUNT = isMobile ? 10 : 18;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function rand(min, max) { return Math.random() * (max - min) + min; }

  if (magicLayer && !prefersReduced) {
    // Falling flower petals
    for (let i = 0; i < PETAL_COUNT; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.style.left = rand(0, 100) + 'vw';
      petal.style.animationDuration = rand(8, 16) + 's';
      petal.style.animationDelay = rand(0, 12) + 's';
      const size = rand(10, 20);
      petal.style.width = size + 'px';
      petal.style.height = size + 'px';
      // soft pink / golden petals
      petal.style.background = Math.random() > 0.5
        ? 'radial-gradient(circle at 30% 30%, #f8d8d2, #f0b6ae)'
        : 'radial-gradient(circle at 30% 30%, #fbe6b0, #f4c95d)';
      magicLayer.appendChild(petal);
    }

    // Glowing fireflies / floating lights
    for (let i = 0; i < FIREFLY_COUNT; i++) {
      const fly = document.createElement('span');
      fly.className = 'firefly';
      fly.style.left = rand(0, 100) + 'vw';
      fly.style.animationDuration = rand(10, 20) + 's, ' + rand(2, 4) + 's';
      fly.style.animationDelay = rand(0, 14) + 's, ' + rand(0, 3) + 's';
      const size = rand(5, 11);
      fly.style.width = size + 'px';
      fly.style.height = size + 'px';
      magicLayer.appendChild(fly);
    }
  }

  /* ----------------------------------------------------------
     2. NAVBAR — scroll style change + mobile toggle
  ---------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });
    // close menu after clicking a link (mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ----------------------------------------------------------
     3. "Open Our Family Story" button -> smooth scroll to story
  ---------------------------------------------------------- */
  const openStoryBtn = document.getElementById('openStoryBtn');
  if (openStoryBtn) {
    openStoryBtn.addEventListener('click', function () {
      const story = document.getElementById('story');
      if (story) story.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ----------------------------------------------------------
     4. PARENT MODALS (Amma / Daddy)
  ---------------------------------------------------------- */
  const cards = document.querySelectorAll('.parent-card');
  let lastFocused = null;

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    lastFocused = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('[data-close]');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  cards.forEach(function (card) {
    const targetId = card.getAttribute('data-modal');
    card.addEventListener('click', function () { openModal(targetId); });
    // keyboard support (Enter / Space)
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(targetId);
      }
    });
  });

  // close on X button or clicking the dark overlay
  document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.hasAttribute('data-close')) {
        closeModal(overlay);
      }
    });
  });

  // close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      const openOverlay = document.querySelector('.modal-overlay.open');
      if (openOverlay) closeModal(openOverlay);
    }
  });

  /* ----------------------------------------------------------
     5. SCROLL REVEAL — fade sections in as they appear
  ---------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    // fallback: just show everything
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ----------------------------------------------------------
     6. SCROLL PROGRESS BAR
  ---------------------------------------------------------- */
  const progressBar = document.getElementById('scrollProgress');
  if (progressBar) {
    window.addEventListener('scroll', function () {
      const h = document.documentElement;
      const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
      progressBar.style.width = (scrolled * 100) + '%';
    });
  }

  /* ----------------------------------------------------------
     7. HERO COUNTER — days married since 18 June 2003
  ---------------------------------------------------------- */
  const WEDDING_DATE = new Date(2003, 5, 18); // months are 0-indexed (5 = June)
  const daysEl = document.getElementById('countDays');
  const yearsEl = document.getElementById('countYears');
  if (daysEl) {
    const today = new Date();
    const diffDays = Math.floor((today - WEDDING_DATE) / (1000 * 60 * 60 * 24));
    const years = Math.floor(diffDays / 365.25);
    if (yearsEl) yearsEl.textContent = years;
    // count-up animation
    let current = 0;
    const target = diffDays;
    const step = Math.max(1, Math.floor(target / 60));
    const timer = setInterval(function () {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      daysEl.textContent = current.toLocaleString('en-IN');
    }, 25);
  }

  /* ----------------------------------------------------------
     8. 23 REASONS WE LOVE YOU — auto-build flip cards
     EDIT THE 23 REASONS HERE:
  ---------------------------------------------------------- */
  const reasons = [
    'మీరు మాకు ప్రేమ నేర్పారు',
    'మీరు మాకు గౌరవం నేర్పారు',
    'మీరు మాకు కష్టం విలువ నేర్పారు',
    'మీరు మాకు మనుషులను ప్రేమించడం నేర్పారు',
    'మీరు మాకు కుటుంబం అంటే ఏమిటో చూపించారు',
    'మీరు మాకు నిజాయితీ నేర్పారు',
    'మీరు మాకు ఓర్పు నేర్పారు',
    'మీరు మా కోసం ఎన్నో త్యాగాలు చేశారు',
    'మీరు మాకు కష్టం తెలియకుండా పెంచారు',
    'మీరు మా కలలను మీ కలలుగా చేసుకున్నారు',
    'మీరు మాకు ధైర్యం నేర్పారు',
    'మీరు మాకు పెద్దలను గౌరవించడం నేర్పారు',
    'మీరు మాకు సహాయం చేయడం నేర్పారు',
    'మీరు మాకు దేవుని మీద నమ్మకం నేర్పారు',
    'మీరు మా ప్రతి విజయం వెనుక నిలబడ్డారు',
    'మీరు మాకు మంచి అలవాట్లు నేర్పారు',
    'మీరు మాకు చదువు విలువ నేర్పారు',
    'మీరు మా కోసం నిద్రలేని రాత్రులు గడిపారు',
    'మీరు మాకు మంచి మనసు నేర్పారు',
    'మీరు మాకు ఎప్పుడూ అండగా నిలిచారు',
    'మీరు మాకు సంతోషంగా ఉండడం నేర్పారు',
    'మీరు మాకు జీవితం అంటే ఏమిటో నేర్పారు',
    'మీరు మా తల్లిదండ్రులు కావడం మా అదృష్టం'
  ];

  const reasonsGrid = document.getElementById('reasonsGrid');
  if (reasonsGrid) {
    reasons.forEach(function (text, i) {
      const card = document.createElement('div');
      card.className = 'reason-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.innerHTML =
        '<div class="reason-face reason-front">' +
          '<span class="reason-num">' + (i + 1) + '</span>' +
          '<span class="reason-hint">Tap 💛</span>' +
        '</div>' +
        '<div class="reason-face reason-back">' +
          '<span class="heart">❤️</span>' +
          '<span>' + text + '</span>' +
        '</div>';
      const flip = function () { card.classList.toggle('flipped'); };
      card.addEventListener('click', flip);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
      });
      reasonsGrid.appendChild(card);
    });
  }

  /* ----------------------------------------------------------
     9. GALLERY LIGHTBOX (fullscreen + soft zoom)
  ---------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.photo-hang').forEach(function (fig) {
    fig.addEventListener('click', function () {
      const full = fig.getAttribute('data-full');
      const caption = fig.getAttribute('data-caption') || '';
      if (lightbox && lightboxImg) {
        lightboxImg.src = full;
        lightboxCaption.textContent = caption;
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });

  /* ----------------------------------------------------------
     10. MAGICAL SURPRISE SEQUENCE
     - dark sky, twinkling stars, falling petals
     - photos appear one by one
     - message lines reveal slowly
     - soft background music (WhatsApp audio) when surprise opens
  ---------------------------------------------------------- */
  const surpriseBtn = document.getElementById('surpriseBtn');
  const stage = document.getElementById('surpriseStage');
  const starsBox = document.getElementById('surpriseStars');
  const skipBtn = document.getElementById('surpriseSkip');
  const audio = document.getElementById('surpriseAudio');
  const surprisePhotos = document.querySelectorAll('#surprisePhotos img');
  const messageLines = document.querySelectorAll('#surpriseMessage .sm-line, #surpriseMessage .sm-sign');
  let sequenceTimers = [];

  function buildStars() {
    if (!starsBox || starsBox.childElementCount > 0) return;
    // twinkling stars
    for (let i = 0; i < 70; i++) {
      const s = document.createElement('span');
      s.className = 'star';
      s.style.left = rand(0, 100) + 'vw';
      s.style.top = rand(0, 100) + 'vh';
      s.style.animationDelay = rand(0, 2.4) + 's';
      starsBox.appendChild(s);
    }
    // falling petals inside the night sky
    if (!prefersReduced) {
      for (let i = 0; i < 18; i++) {
        const p = document.createElement('span');
        p.className = 'sky-petal';
        p.style.left = rand(0, 100) + 'vw';
        p.style.animationDuration = rand(7, 14) + 's';
        p.style.animationDelay = rand(0, 8) + 's';
        starsBox.appendChild(p);
      }
    }
  }

  function openSurprise() {
    if (!stage) return;
    buildStars();
    stage.classList.add('open');
    stage.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // try to play music (may be blocked until user gesture — this IS a gesture)
    if (audio) {
      audio.volume = 0.5;
      audio.currentTime = 0;
      const playPromise = audio.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(function () { /* file missing or autoplay blocked */ });
      }
    }

    // reveal photos one by one
    surprisePhotos.forEach(function (img, i) {
      sequenceTimers.push(setTimeout(function () { img.classList.add('show'); }, 600 + i * 700));
    });

    // reveal message lines after photos
    const startDelay = 600 + surprisePhotos.length * 700 + 400;
    messageLines.forEach(function (line, i) {
      sequenceTimers.push(setTimeout(function () { line.classList.add('show'); }, startDelay + i * 1400));
    });
  }

  function closeSurprise() {
    if (!stage) return;
    stage.classList.remove('open');
    stage.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (audio) { audio.pause(); audio.currentTime = 0; }
    sequenceTimers.forEach(clearTimeout);
    sequenceTimers = [];
    surprisePhotos.forEach(function (img) { img.classList.remove('show'); });
    messageLines.forEach(function (line) { line.classList.remove('show'); });
  }

  if (surpriseBtn) surpriseBtn.addEventListener('click', openSurprise);
  if (skipBtn) skipBtn.addEventListener('click', closeSurprise);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && stage && stage.classList.contains('open')) closeSurprise();
  });

});
