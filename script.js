/* Learning paths, saved progress, UI navigation, editor preview, and synthesized sounds. */
(() => {
  'use strict';

  const paths = [
    { id: 'html', slug: 'html5', title: 'HTML5', titleAr: 'HTML5', descriptionAr: 'تعلّم بناء هيكل صفحات الويب ومعنى محتواها.', icon: '🌐', level: 'Beginner', description: 'Build the structure and meaning behind every lovely web page.', tint: '#ffe5ef', lessons: ['Meet the web & HTML', 'Your first HTML page', 'Headings & paragraphs', 'Links & navigation', 'Images & alt text', 'Lists & page structure', 'Forms & buttons', 'Semantic HTML'] },
    { id: 'css', slug: 'css3', title: 'CSS3', titleAr: 'CSS3', descriptionAr: 'نسّق أفكارك بالألوان والتخطيطات وأضف لمستك الخاصة.', icon: '🎨', level: 'Beginner', description: 'Style your ideas with color, layout, and a little sparkle.', tint: '#ebe5ff', lessons: ['CSS selectors & rules', 'Colors & typography', 'The box model', 'Spacing & borders', 'Flexbox foundations', 'CSS Grid basics', 'Responsive design', 'Transitions & animation', 'Pseudo-classes', 'Putting it all together'] },
    { id: 'javascript', slug: 'javascript', title: 'JavaScript', titleAr: 'JavaScript', descriptionAr: 'أضف التفاعل والحيوية إلى صفحات الويب بالكود.', icon: '✨', level: 'Beginner', description: 'Bring your pages to life with playful, interactive code.', tint: '#fff2d6', lessons: ['Meet JavaScript', 'Variables & values', 'Strings & numbers', 'Arrays & objects', 'Making decisions', 'Loops & repetition', 'Functions', 'The DOM', 'Events & interactions', 'Working with forms', 'Async basics', 'Build a tiny project'] },
    { id: 'vue', slug: 'vue', title: 'Vue', titleAr: 'Vue', descriptionAr: 'أنشئ واجهات تفاعلية باستخدام إطار Vue ومكوّناته.', icon: '💚', level: 'Next step', description: 'Create reactive interfaces with a friendly component framework.', tint: '#ddf4ea', lessons: ['Welcome to Vue', 'Your first component', 'Template syntax', 'Reactive state', 'Event handling', 'Computed properties', 'Components & props', 'A mini Vue app'] }
  ];
  const TOTAL_LESSONS = paths.reduce((sum, path) => sum + path.lessons.length, 0);
  const lessonLibrary = window.CODING_LESSONS || [];
  const interfaceLanguageKey = 'codingJourney.interfaceLanguage';
  const lessonLanguageKey = 'codingJourney.lessonLanguage';
  let interfaceLanguage = localStorage.getItem(interfaceLanguageKey) === 'ar' ? 'ar' : 'en';
  let lessonLanguage = ['en','ar','both'].includes(localStorage.getItem(lessonLanguageKey)) ? localStorage.getItem(lessonLanguageKey) : 'both';
  const dynamicView = document.getElementById('dynamicView');
  const STORAGE = { progress: 'codingJourney.progress', theme: 'codingJourney.theme', muted: 'codingJourney.muted' };
  const starterProgress = ['html-0', 'html-1'];
  const elements = {
    pathNavigation: document.getElementById('pathNavigation'), pathCards: document.getElementById('pathCards'),
    overallProgress: document.getElementById('overallProgress'), overallPercent: document.getElementById('overallPercent'),
    overallCount: document.getElementById('overallCount'), search: document.getElementById('lessonSearch'),
    searchResults: document.getElementById('searchResults'),
    homeView: document.getElementById('homeView'), editorView: document.getElementById('editorView'),
    historyControls: document.getElementById('historyControls'), historyBack: document.getElementById('historyBack'),
    historyForward: document.getElementById('historyForward'),
    sidebar: document.getElementById('sidebar'), menuToggle: document.getElementById('menuToggle'),
    sidebarBackdrop: document.getElementById('sidebarBackdrop'), toast: document.getElementById('toast'),
    themeToggle: document.getElementById('themeToggle'), muteToggle: document.getElementById('muteToggle'),
    htmlCode: document.getElementById('htmlCode'), cssCode: document.getElementById('cssCode'),
    jsCode: document.getElementById('jsCode'), livePreview: document.getElementById('livePreview')
  };

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE.progress));
      if (Array.isArray(saved)) return new Set(saved.filter((key) => typeof key === 'string'));
    } catch (error) { console.warn('Saved lesson progress could not be read.', error); }
    return new Set(starterProgress);
  }
  const completedLessons = loadProgress();
  let toastTimer;
  let audioContext;
  let audioMaster;
  let parallaxFrame = 0;
  let routeHistoryIndex = 0;
  let furthestRouteHistoryIndex = 0;
  let lastRenderedRoute = '';
  let muted = localStorage.getItem(STORAGE.muted) === 'true';

  function getCompletedInPath(path) {
    return path.lessons.reduce((count, _, index) => count + Number(completedLessons.has(`${path.id}-${index}`)), 0);
  }

  function applyInterfaceLanguage(language, shouldRender = true) {
    interfaceLanguage = language === 'ar' ? 'ar' : 'en';
    const isArabic = interfaceLanguage === 'ar';
    document.documentElement.lang = isArabic ? 'ar' : 'en';
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.body.dir = isArabic ? 'rtl' : 'ltr';
    document.body.classList.toggle('site-rtl', isArabic);
    document.querySelectorAll('pre, textarea, .lesson-code-card pre, .editor-panel textarea').forEach((element) => {
      element.setAttribute('dir', 'ltr');
      element.style.direction = 'ltr';
      element.style.textAlign = 'left';
    });
    const toggle = document.getElementById('globalLanguageToggle');
    if (toggle) {
      toggle.textContent = isArabic ? 'عربي | EN' : 'EN | عربي';
      toggle.setAttribute('aria-label', toggle.textContent);
      toggle.setAttribute('aria-pressed', String(isArabic));
    }
    elements.search.placeholder = isArabic ? 'ابحث عن درس...' : 'Search lessons...';
    elements.search.setAttribute('aria-label', isArabic ? 'ابحث عن درس' : 'Search lessons');
    document.querySelector('.brand-copy p').textContent = isArabic ? 'تعلّم، استكشف، تدرّب، واصنع شيئاً مميزاً.' : 'Learn, Explore, Practice, and Create Something Amazing.';
    document.querySelector('.home-button').innerHTML = isArabic ? '⌂ <span>الرئيسية</span>' : '⌂ <span>Home</span>';
    document.querySelector('.header-editor span').textContent = isArabic ? 'المحرر المباشر' : 'Live Editor';
    document.querySelector('.sidebar-section .section-label').textContent = isArabic ? 'نظرة عامة' : 'OVERVIEW';
    const sidebarNav = document.querySelectorAll('.sidebar .nav-item');
    sidebarNav[0].innerHTML = isArabic ? '<span>⌂</span> لوحة الرئيسية' : '<span>⌂</span> Home Dashboard';
    sidebarNav[1].innerHTML = isArabic ? '<span>⌘</span> ملعب الكود المباشر <span class="nav-sparkle">✦</span>' : '<span>⌘</span> Live Code Playground <span class="nav-sparkle">✦</span>';
    document.querySelector('.paths-navigation .section-label').textContent = isArabic ? 'مسارات التعلّم' : 'LEARNING PATHS';
    document.querySelector('.welcome-card .eyebrow').textContent = isArabic ? 'مساحتك الصغيرة' : 'YOUR LITTLE CORNER';
    document.querySelector('.welcome-card h2').innerHTML = isArabic ? 'أهلاً بك! <span>🌷</span>' : 'Welcome! <span>🌷</span>';
    document.querySelector('.welcome-card>p').textContent = isArabic ? 'كل خطوة صغيرة هي إنجاز كبير.' : 'Every small step is a big win.';
    document.querySelector('.progress-caption span').textContent = isArabic ? 'تقدّم رحلتك' : 'Journey progress';
    document.querySelector('.sidebar-note p').textContent = isArabic ? 'خذها سطراً سطراً، أنت تتقدم بشكل رائع!' : "Take it one line at a time. You're doing lovely!";
    document.querySelector('.sidebar-footer').innerHTML = isArabic ? '<span class="tiny-flower">✿</span> صُنعت بفضول وقليل من السحر' : '<span class="tiny-flower">✿</span> Made with curiosity &amp; a little magic';
    document.querySelector('.masterclass-badge').innerHTML = '<span>✦</span> ' + (isArabic ? 'من مبتدئ إلى محترف متكامل' : 'BEGINNER TO FULL-STACK MASTERCLASS');
    const badges = document.querySelectorAll('.masterclass-badge');
    if (badges[1]) badges[1].innerHTML = `<span>✧</span> ${isArabic ? 'مساحتك الإبداعية' : 'YOUR CREATIVE STUDIO'}`;
    document.querySelector('#heroTitle').innerHTML = isArabic ? 'أهلاً بك في <span>رحلة تعلّم البرمجة</span>' : 'Welcome to <span>My Coding<br class="desktop-break"> Learning Journey</span>';
    document.querySelector('.hero-description').innerHTML = isArabic ? 'مساحة دافئة لتحويل فضولك إلى أشياء جميلة على الويب. لنتعلّم ونبدع ونتقدم معاً! <span>🌸</span>' : "A cozy little space to turn your curiosity into beautiful things on the web. Let's learn, create, and grow together! <span>🌸</span>";
    document.querySelector('.quote-card p').textContent = isArabic ? 'كل مبرمج محترف بدأ يوماً أمام ملف فارغ. خذ نفساً هادئاً، وتعلّم فكرة واحدة كل مرة، وشاهد أحلامك الإبداعية تكبر سطراً بعد سطر.' : 'Every master coder was once a beginner staring at an empty file. Breathe gently, take one concept at a time, and watch your creative dreams flourish line by line.';
    document.querySelector('.page-footer').innerHTML = isArabic ? 'واصل التعلّم، سطراً بعد سطر <span>✿</span>' : 'Keep blooming, one line at a time <span>✿</span>';
    document.querySelector('#editorTitle').innerHTML = isArabic ? 'ملعب <span>الكود المباشر</span>' : 'Live Code <span>Playground</span>';
    document.querySelector('#startLesson').innerHTML = isArabic ? 'ابدأ أول درس <span>←</span>' : 'Start First Lesson <span>→</span>';
    document.querySelector('.hero-actions [data-view="editor"]').innerHTML = isArabic ? '<span>⌘</span> افتح محرر الكود' : '<span>⌘</span> Open Code Editor';
    document.querySelector('#explorePaths').innerHTML = isArabic ? 'استكشف المسارات <span>↓</span>' : 'Explore Paths <span>↓</span>';
    document.querySelector('.section-title-row .eyebrow').textContent = isArabic ? 'اختر مغامرتك القادمة' : 'PICK YOUR NEXT ADVENTURE';
    document.querySelector('#pathsTitle').innerHTML = isArabic ? 'اختر مسار التعلّم <span>🌱</span>' : 'Choose Your Learning Path <span>🌱</span>';
    document.querySelector('.section-title-row p').textContent = isArabic ? 'ابدأ من أي مكان، فكل مسار يمنحك مهارة جديدة!' : 'Start anywhere. Every path brings a new superpower!';
    document.querySelector('#viewAllPaths').innerHTML = isArabic ? 'كل الدروس <span>←</span>' : 'View all lessons <span>→</span>';
    document.querySelector('.editor-heading>div>p').textContent = isArabic ? 'اصنع شيئاً جميلاً. ستتحدث المعاينة أثناء الكتابة! 🌷' : 'Make something wonderful. Your preview updates as you type! 🌷';
    document.querySelector('#resetEditor').textContent = isArabic ? '↺ إعادة المثال' : '↺ Reset example';
    document.querySelector('#refreshPreview').textContent = isArabic ? '↻ شغّل المعاينة' : '↻ Run preview';
    document.querySelector('.editor-tip').innerHTML = isArabic ? '<span>💡</span> جرّب تغيير العنوان في HTML أو الألوان في CSS. استمتع بالتجربة!' : '<span>💡</span> Try changing the heading in the HTML panel or the colors in CSS. Have fun experimenting!';
    document.querySelector('.playground-toolbar>span').textContent = isArabic ? 'مشروعك الإبداعي' : 'Untitled with a little magic';
    document.querySelector('.preview-label>span:first-child').innerHTML = '<b class="lang-dot preview-dot"></b> ' + (isArabic ? 'معاينة مباشرة' : 'LIVE PREVIEW');
    document.querySelector('.preview-status').innerHTML = `<i></i> ${isArabic ? 'جاهز' : 'Ready'}`;
    try { localStorage.setItem(interfaceLanguageKey, interfaceLanguage); } catch (error) { /* Storage may be disabled. */ }
    if (shouldRender) {
      const openPaths = [...document.querySelectorAll('[data-path-nav].open')].map((node) => node.dataset.pathNav);
      renderNavigation();
      renderPathCards();
      updateProgress();
      openPaths.forEach((id) => {
        const section = document.querySelector(`[data-path-nav="${id}"]`);
        if (section) { section.classList.add('open'); section.querySelector('.lesson-list').hidden = false; section.querySelector('[data-path-toggle]').setAttribute('aria-expanded','true'); }
      });
      filterLessons(elements.search.value);
      renderRoute();
    }
  }

  function renderNavigation() {
    const isArabic = interfaceLanguage === 'ar';
    elements.pathNavigation.innerHTML = paths.map((path) => {
      const count = getCompletedInPath(path);
      const lessons = path.lessons.map((lesson, index) => {
        const key = `${path.id}-${index}`;
        const content = findLessonByKey(key);
        const lessonTitle = isArabic ? content?.titleAr || lesson : lesson;
        const searchable = `${path.title} ${path.titleAr} ${lesson} ${content?.titleAr || ''}`.toLowerCase();
        return `<li class="lesson-item" data-lesson-row data-path-id="${path.id}" data-search-text="${escapeHTML(searchable)}"><input type="checkbox" id="lesson-${key}" data-lesson-key="${key}" aria-label="${isArabic ? 'تحديد إنجاز' : 'Mark complete'}: ${escapeHTML(lessonTitle)}" ${completedLessons.has(key) ? 'checked' : ''}><button class="lesson-link" type="button" data-open-lesson="${content?.id || ''}">${escapeHTML(lessonTitle)}</button></li>`;
      }).join('');
      return `<section class="learning-path-nav" data-path-nav="${path.id}" style="--path-tint:${path.tint}"><button class="path-nav-heading" type="button" aria-expanded="false" aria-controls="lessons-${path.id}" data-path-toggle="${path.id}"><span class="path-icon">${path.icon}</span><span class="path-nav-title">${isArabic ? path.titleAr : path.title}</span><span class="path-counter" data-path-count="${path.id}">${count}/${path.lessons.length}</span><span class="chevron">›</span></button><ul class="lesson-list" id="lessons-${path.id}" hidden>${lessons}</ul></section>`;
    }).join('');
  }

  function renderPathCards() {
    const isArabic = interfaceLanguage === 'ar';
    elements.pathCards.innerHTML = paths.map((path) => {
      const count = getCompletedInPath(path);
      const percent = Math.round((count / path.lessons.length) * 100);
      return `<article class="path-card" tabindex="0" role="button" aria-label="${isArabic ? 'استكشف مسار' : 'Explore'} ${path.titleAr} ${isArabic ? 'التعليمي' : 'learning path'}" data-path-card="${path.id}" style="--path-tint:${path.tint}"><div class="path-card-top"><span class="path-card-icon">${path.icon}</span><span class="level-badge">${isArabic ? path.id === 'vue' ? 'الخطوة التالية' : 'مبتدئ' : path.level}</span></div><h3>${isArabic ? path.titleAr : path.title}</h3><p class="path-card-description">${isArabic ? path.descriptionAr : path.description}</p><div class="card-progress-meta"><span>${isArabic ? `${count} من ${path.lessons.length} درس` : `${count} of ${path.lessons.length} lessons`}</span><strong>${percent}%</strong></div><div class="card-progress"><span style="width:${percent}%"></span></div></article>`;
    }).join('');
  }

  function updateProgress() {
    const completed = completedLessons.size;
    const percent = Math.round((completed / TOTAL_LESSONS) * 100);
    elements.overallProgress.style.width = `${percent}%`;
    elements.overallPercent.textContent = `${percent}%`;
    elements.overallCount.textContent = interfaceLanguage === 'ar' ? `${completed} من ${TOTAL_LESSONS} درس مكتمل` : `${completed} of ${TOTAL_LESSONS} lessons completed`;
    paths.forEach((path) => {
      const count = getCompletedInPath(path);
      const counter = document.querySelector(`[data-path-count="${path.id}"]`);
      if (counter) counter.textContent = `${count}/${path.lessons.length}`;
      const card = document.querySelector(`[data-path-card="${path.id}"]`);
      if (card) {
        const meta = card.querySelector('.card-progress-meta');
        const bar = card.querySelector('.card-progress span');
        const cardPercent = Math.round((count / path.lessons.length) * 100);
        meta.innerHTML = `<span>${count} of ${path.lessons.length} lessons</span><strong>${cardPercent}%</strong>`;
        bar.style.width = `${cardPercent}%`;
      }
    });
    try { localStorage.setItem(STORAGE.progress, JSON.stringify([...completedLessons])); }
    catch (error) { console.warn('Lesson progress could not be saved.', error); }
  }

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }

  function normalizeSearch(value) {
    return value.toLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').split(/\s+/).filter(Boolean).map((word) => word.startsWith('ال') && word.length > 3 ? word.slice(2) : word).join(' ');
  }

  function matchesSearch(text, query) {
    const searchable = normalizeSearch(text);
    return normalizeSearch(query).split(' ').filter(Boolean).every((word) => searchable.includes(word));
  }

  function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elements.toast.classList.remove('show'), 2600);
  }

  function closeSidebar() {
    document.body.classList.remove('sidebar-open');
    elements.menuToggle.setAttribute('aria-expanded', 'false');
    elements.menuToggle.setAttribute('aria-label', 'Open navigation');
  }

  function showView(name) { navigate(name === 'editor' ? '#/playground' : '#/home'); }

  function openPath(pathId) {
    const slug = paths.find((path) => path.id === pathId)?.slug || pathSlug(pathId);
    navigate(`#/path/${slug}`);
  }

  function filterLessons(query) {
    const searchTerm = query.trim();
    document.querySelectorAll('[data-lesson-row]').forEach((row) => {
      row.hidden = searchTerm !== '' && !matchesSearch(row.dataset.searchText, searchTerm);
    });
    document.querySelectorAll('[data-path-nav]').forEach((section) => {
      const visibleRows = [...section.querySelectorAll('[data-lesson-row]')].some((row) => !row.hidden);
      section.hidden = searchTerm !== '' && !visibleRows;
      if (searchTerm && visibleRows) {
        section.classList.add('open');
        section.querySelector('[data-path-toggle]').setAttribute('aria-expanded', 'true');
        section.querySelector('.lesson-list').hidden = false;
      }
    });
    document.querySelectorAll('[data-path-card]').forEach((card) => {
      const path = paths.find((item) => item.id === card.dataset.pathCard);
      card.hidden = searchTerm !== '' && !matchesSearch(`${path.title} ${path.titleAr} ${path.description} ${path.descriptionAr} ${path.lessons.join(' ')} ${lessonLibrary.filter(lesson => lesson.path === path.id).map(lesson => `${lesson.titleAr} ${(lesson.explanationAr || []).join(' ')}`).join(' ')}`, searchTerm);
    });
  }

  function pathSlug(pathId) { return paths.find((path) => path.id === pathId)?.slug || pathId; }
  function pathIdFromSlug(slug) { return paths.find((path) => path.slug === slug || path.id === slug)?.id; }
  function findLessonByKey(key) {
    const [pathId, index] = key.split('-');
    const path = paths.find((item) => item.id === pathId);
    return path ? lessonLibrary.find((lesson) => lesson.path === pathId && lesson.title === path.lessons[Number(index)]) : null;
  }
  function lessonRoute(lesson) { return `#/lesson/${lesson.id}`; }
  function navigate(route) {
    const normalized = route.startsWith('#') ? route : `#${route}`;
    if (location.hash === normalized) { renderRoute(); return; }
    const nextIndex = routeHistoryIndex + 1;
    const sharedState = { codingJourneyHistory: true, codingJourneyIndex: nextIndex, codingJourneyFurthest: nextIndex, codingJourneyRoute: normalized };
    try { history.replaceState({ ...(history.state || {}), codingJourneyHistory: true, codingJourneyIndex: routeHistoryIndex, codingJourneyFurthest: Math.max(furthestRouteHistoryIndex, nextIndex), codingJourneyRoute: location.hash || '#/home' }, '', location.href); } catch (error) { /* Keep routing usable if browser state is restricted. */ }
    history.pushState(sharedState, '', normalized);
    routeHistoryIndex = nextIndex;
    furthestRouteHistoryIndex = nextIndex;
    renderRoute();
  }

  function updateHistoryControls() {
    const route = location.hash || '#/home';
    const isHome = route === '#/home' || route === '#home' || route === '';
    elements.historyControls.hidden = isHome;
    elements.historyBack.disabled = false;
    elements.historyForward.disabled = routeHistoryIndex >= furthestRouteHistoryIndex;
    elements.historyBack.setAttribute('aria-label', interfaceLanguage === 'ar' ? 'رجوع' : 'Back');
    elements.historyForward.setAttribute('aria-label', interfaceLanguage === 'ar' ? 'قدّام' : 'Forward');
  }

  function initializeRouteHistory() {
    let route = location.hash || '#/home';
    const state = history.state;
    if (state?.codingJourneyHistory && state.codingJourneyRoute === route) {
      routeHistoryIndex = Number.isInteger(state.codingJourneyIndex) ? state.codingJourneyIndex : 0;
      furthestRouteHistoryIndex = Number.isInteger(state.codingJourneyFurthest) ? state.codingJourneyFurthest : routeHistoryIndex;
      return;
    }
    try {
      if (route !== '#/home' && route !== '#home') {
        history.replaceState({ codingJourneyHistory: true, codingJourneyIndex: 0, codingJourneyFurthest: 1, codingJourneyRoute: '#/home' }, '', '#/home');
        history.pushState({ codingJourneyHistory: true, codingJourneyIndex: 1, codingJourneyFurthest: 1, codingJourneyRoute: route }, '', route);
        routeHistoryIndex = 1;
        furthestRouteHistoryIndex = 1;
      } else {
        routeHistoryIndex = 0;
        furthestRouteHistoryIndex = 0;
        history.replaceState({ ...(state || {}), codingJourneyHistory: true, codingJourneyIndex: 0, codingJourneyFurthest: 0, codingJourneyRoute: route }, '', location.href);
      }
    } catch (error) {
      routeHistoryIndex = 0;
      furthestRouteHistoryIndex = 0;
      /* A missing state marker still gets the Back-to-home fallback. */
    }
  }

  function handleHistoryNavigation() {
    const route = location.hash || '#/home';
    const state = history.state;
    if (state?.codingJourneyHistory && state.codingJourneyRoute === route) {
      routeHistoryIndex = Number.isInteger(state.codingJourneyIndex) ? state.codingJourneyIndex : 0;
      furthestRouteHistoryIndex = Math.max(furthestRouteHistoryIndex, Number.isInteger(state.codingJourneyFurthest) ? state.codingJourneyFurthest : routeHistoryIndex);
    } else {
      routeHistoryIndex += 1;
      furthestRouteHistoryIndex = Math.max(furthestRouteHistoryIndex, routeHistoryIndex);
      try { history.replaceState({ ...(state || {}), codingJourneyHistory: true, codingJourneyIndex: routeHistoryIndex, codingJourneyFurthest: furthestRouteHistoryIndex, codingJourneyRoute: route }, '', location.href); } catch (error) { /* Hash navigation continues without metadata. */ }
    }
    renderRoute();
  }

  function goBack() {
    if (routeHistoryIndex > 0) history.back();
    else navigate('#/home');
  }
  function routeButton(route, label, className = '') {
    return `<button type="button" class="${className}" data-route="${route}">${label}</button>`;
  }
  function pathProgress(pathId) {
    const path = paths.find((item) => item.id === pathId);
    const count = path ? getCompletedInPath(path) : 0;
    return { count, total: path?.lessons.length || 0, percent: path ? Math.round((count / path.lessons.length) * 100) : 0 };
  }

  function renderAllLessons(filter = 'all') {
    const isArabic = interfaceLanguage === 'ar';
    const visiblePaths = filter === 'all' ? paths : paths.filter((path) => path.id === pathIdFromSlug(filter));
    const labels = isArabic ? ['الكل','HTML5','CSS3','JavaScript','Vue'] : ['All','HTML5','CSS3','JavaScript','Vue'];
    dynamicView.innerHTML = `<div class="catalog-page"><div class="page-heading"><span class="masterclass-badge"><span>✦</span> ${isArabic ? 'المنهج الكامل' : 'YOUR COMPLETE CURRICULUM'}</span><h1>${isArabic ? 'كل' : 'All'} <span>${isArabic ? 'الدروس' : 'Lessons'}</span></h1><p>${isArabic ? 'ثمانية وثلاثون خطوة صغيرة تقرّبك من فكرتك الكبيرة.' : 'Thirty-eight little steps, each one bringing you closer to your next big idea.'}</p></div><div class="filter-tabs" role="tablist" aria-label="${isArabic ? 'تصفية الدروس حسب المسار' : 'Filter lessons by path'}">${[['all','html5','css3','javascript','vue']].flat().map((key,index) => `<button type="button" role="tab" aria-selected="${filter === key}" class="filter-tab ${filter === key ? 'selected' : ''}" data-filter-path="${key}">${labels[index]}</button>`).join('')}</div>${visiblePaths.map((path) => `<section class="catalog-group"><div class="catalog-group-heading"><div><span class="path-icon" style="--path-tint:${path.tint}">${path.icon}</span><h2>${isArabic ? path.titleAr : path.title}</h2><span class="catalog-count">${pathProgress(path.id).count}/${path.lessons.length} ${isArabic ? 'مكتمل' : 'complete'}</span></div>${routeButton(`#/path/${path.slug}`, isArabic ? 'عرض المسار ←' : 'View path →', 'catalog-path-link')}</div><div class="catalog-lessons">${lessonLibrary.filter((lesson) => lesson.path === path.id).map((lesson) => lessonCard(lesson)).join('')}</div></section>`).join('')}</div>`;
  }

  function lessonCard(lesson) {
    const isArabic = interfaceLanguage === 'ar';
    const complete = completedLessons.has(lessonKey(lesson));
    return `<button type="button" class="catalog-lesson ${complete ? 'is-complete' : ''}" data-open-lesson="${lesson.id}"><span class="catalog-lesson-number">${String(Number(lesson.id.split('-').at(-1))).padStart(2,'0')}</span><span class="catalog-lesson-copy"><strong>${escapeHTML(isArabic ? lesson.titleAr : lesson.title)}</strong><small>${isArabic ? '١٠ دقائق · مبتدئ' : `${lesson.estimatedTime} · ${lesson.level}`}</small></span><span class="completed-badge" ${complete ? '' : 'hidden'}>✓ ${isArabic ? 'مكتمل' : 'Complete'}</span><span class="catalog-arrow">${isArabic ? '←' : '→'}</span></button>`;
  }

  function lessonKey(lesson) {
    const index = lessonLibrary.filter((item) => item.path === lesson.path).findIndex((item) => item.id === lesson.id);
    return `${lesson.path}-${index}`;
  }

  function pairedBlocks(englishMarkup, arabicMarkup, mode = lessonLanguage) {
    const english = `<div class="language-panel english-panel" lang="en" dir="ltr"><span class="language-badge">EN</span>${englishMarkup}</div>`;
    const arabic = `<div class="language-panel arabic-panel" lang="ar" dir="rtl"><span class="language-badge">عربي</span>${arabicMarkup}</div>`;
    if (mode === 'en') return `<div class="bilingual-layout single-language">${english}</div>`;
    if (mode === 'ar') return `<div class="bilingual-layout single-language">${arabic}</div>`;
    return `<div class="bilingual-layout">${english}${arabic}</div>`;
  }

  function bilingualHeading(english, arabic) {
    if (lessonLanguage === 'en') return `<h2>${english}</h2>`;
    if (lessonLanguage === 'ar') return `<h2 lang="ar" dir="rtl">${arabic}</h2>`;
    return `<h2><span lang="en" dir="ltr">${english}</span><span class="heading-divider"> / </span><span lang="ar" dir="rtl">${arabic}</span></h2>`;
  }

  function renderPathOverview(slug) {
    const pathId = pathIdFromSlug(slug);
    const path = paths.find((item) => item.id === pathId);
    if (!path) { renderNotFound(); return; }
    const progress = pathProgress(pathId);
    const isArabic = interfaceLanguage === 'ar';
    dynamicView.innerHTML = `<div class="path-overview-page"><div class="breadcrumbs">${routeButton('#/home',isArabic?'الرئيسية':'Home')}<span>›</span>${routeButton('#/lessons',isArabic?'كل الدروس':'All Lessons')}<span>›</span><strong>${isArabic ? path.titleAr : path.title}</strong></div><header class="path-overview-hero glass-card" style="--path-tint:${path.tint}"><span class="path-overview-icon">${path.icon}</span><span class="eyebrow">${isArabic ? 'مسار تعليمي · مبتدئ' : `${path.level.toUpperCase()} LEARNING PATH`}</span><h1>${isArabic ? 'تعلّم' : 'Learn'} <span>${isArabic ? path.titleAr : path.title}</span></h1><p>${isArabic ? path.descriptionAr : path.description}</p><div class="path-overview-progress"><div class="progress-track"><span data-path-progressbar style="width:${progress.percent}%"></span></div><strong data-path-progress-label>${isArabic ? `${progress.count} من ${progress.total} درس · ${progress.percent}%` : `${progress.count} of ${progress.total} lessons · ${progress.percent}%`}</strong></div></header><section class="catalog-group"><div class="catalog-group-heading"><div><h2>${isArabic ? `دروس ${path.titleAr}` : `Your ${path.title} lessons`}</h2><span class="catalog-count">${progress.total} ${isArabic ? 'دروس' : 'lessons'}</span></div></div><div class="catalog-lessons">${lessonLibrary.filter((lesson) => lesson.path === pathId).map((lesson) => lessonCard(lesson)).join('')}</div></section><div class="page-actions">${routeButton('#/lessons',isArabic?'تصفّح كل الدروس':'Browse all lessons','button button-soft')}</div></div>`;
  }

  function renderLesson(lessonId) {
    const lesson = lessonLibrary.find((item) => item.id === lessonId);
    if (!lesson) { renderNotFound(); return; }
    const isArabic = interfaceLanguage === 'ar';
    const samePath = lessonLibrary.filter((item) => item.path === lesson.path);
    const lessonIndex = samePath.findIndex((item) => item.id === lesson.id);
    const previous = samePath[lessonIndex - 1];
    const next = samePath[lessonIndex + 1];
    const complete = completedLessons.has(lessonKey(lesson));
    const modeNames = { en: 'English', ar: 'العربية', both: 'Both | الاثنين' };
    const introEn = lesson.explanation.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('');
    const introAr = (lesson.explanationAr || []).map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('');
    const pointsEn = `<ul>${lesson.keyPoints.map((point) => `<li>${escapeHTML(point)}</li>`).join('')}</ul>`;
    const pointsAr = `<ul>${(lesson.keyPointsAr || []).map((point) => `<li>${escapeHTML(point)}</li>`).join('')}</ul>`;
    const quizMarkup = lesson.quiz.map((question,index) => {
      const questionText = lessonLanguage === 'en'
        ? `<h3 lang="en" dir="ltr">${index + 1}. ${escapeHTML(question.question)}</h3>`
        : lessonLanguage === 'ar'
          ? `<h3 lang="ar" dir="rtl">${index + 1}. ${escapeHTML(question.questionAr || '')}</h3>`
          : `<div class="quiz-question-title"><h3 lang="en" dir="ltr">${index + 1}. ${escapeHTML(question.question)}</h3><h3 lang="ar" dir="rtl">${index + 1}. ${escapeHTML(question.questionAr || '')}</h3></div>`;
      const options = (question.options || []).map((option,optionIndex) => {
        const answerText = lessonLanguage === 'en'
          ? `<span lang="en" dir="ltr">${escapeHTML(option)}</span>`
          : lessonLanguage === 'ar'
            ? `<span lang="ar" dir="rtl">${escapeHTML(question.optionsAr?.[optionIndex] || '')}</span>`
            : `<span class="quiz-option-en" lang="en" dir="ltr">${escapeHTML(option)}</span><span class="quiz-option-ar" lang="ar" dir="rtl">${escapeHTML(question.optionsAr?.[optionIndex] || '')}</span>`;
        return `<button type="button" class="quiz-option" data-quiz-answer="${optionIndex}" data-correct="${optionIndex === question.correctIndex}" data-feedback-en="${escapeHTML(question.feedback || '')}" data-feedback-ar="${escapeHTML(question.feedbackAr || '')}">${answerText}</button>`;
      }).join('');
      return `<div class="quiz-question" data-quiz-question="${index}">${questionText}<div class="quiz-options">${options}</div><div class="quiz-feedback" aria-live="polite"></div></div>`;
    }).join('');
    const exampleMarkup = lesson.examples.map((example,index) => `<div class="lesson-code-card"><div class="lesson-code-toolbar"><span><i></i> ${example.language} example ${index + 1}</span><button type="button" class="copy-code-button" data-copy-code="${lesson.id}-${index}">${isArabic ? 'نسخ الكود' : 'Copy code'}</button></div><p class="code-comment-ar" lang="ar" dir="rtl">${escapeHTML(example.commentAr || 'يوضح هذا المثال الفكرة الأساسية.')}</p><pre dir="ltr"><code id="code-${lesson.id}-${index}">${escapeHTML(example.code)}</code></pre></div>`).join('');
    const title = isArabic ? lesson.titleAr : lesson.title;
    const titleHeading = lessonLanguage === 'both' ? `<h1><span lang="en" dir="ltr">${escapeHTML(lesson.title)}</span><span class="lesson-title-ar" lang="ar" dir="rtl">${escapeHTML(lesson.titleAr)}</span></h1>` : `<h1 lang="${lessonLanguage}" dir="${lessonLanguage === 'ar' ? 'rtl' : 'ltr'}">${escapeHTML(lessonLanguage === 'ar' ? lesson.titleAr : lesson.title)}</h1>`;
    dynamicView.innerHTML = `<article class="lesson-page" data-lesson-id="${lesson.id}"><nav class="breadcrumbs" aria-label="${isArabic ? 'مسار التنقل' : 'Breadcrumb'}">${routeButton('#/home',isArabic?'الرئيسية':'Home')}<span>›</span>${routeButton('#/path/' + lesson.pathSlug,isArabic?paths.find(path=>path.id===lesson.path).titleAr:lesson.pathName)}<span>›</span><strong>${escapeHTML(title)}</strong></nav><div class="lesson-language-switcher" role="group" aria-label="Lesson language">${[['en','English'],['ar','العربية'],['both','Both | الاثنين']].map(([key,label]) => `<button type="button" class="lesson-language-option ${lessonLanguage === key ? 'selected' : ''}" data-lesson-language="${key}" aria-pressed="${lessonLanguage === key}">${label}</button>`).join('')}</div><header class="lesson-heading"><div><span class="masterclass-badge"><span>✿</span> ${isArabic?lesson.pathName:lesson.pathName.toUpperCase()} · ${isArabic?'درس '+(lesson.level==='Beginner'?'مبتدئ':'متقدم'):lesson.level.toUpperCase()}</span>${titleHeading}<p class="lesson-meta">${isArabic?`${lesson.estimatedTime==='10 min'?'١٠':'١٥'} دقيقة قراءة · الدرس ${lessonIndex+1} من ${samePath.length}`:`${lesson.estimatedTime} read · ${lesson.level} lesson · ${lessonIndex + 1} of ${samePath.length}`}</p></div></header><div class="lesson-layout"><div class="lesson-main-column"><section class="lesson-content-card glass-card"><div class="lesson-section-title">${bilingualHeading('Explanation','الشرح')}</div>${pairedBlocks(introEn,introAr)}</section><section class="lesson-examples"><div class="lesson-section-title">${bilingualHeading('Code Examples','أمثلة الكود')} <span>✧</span></div>${exampleMarkup}</section><section class="lesson-content-card key-points-card"><div class="lesson-section-title">${bilingualHeading('Key Points','النقاط المهمة')}</div>${pairedBlocks(pointsEn,pointsAr)}</section><section class="lesson-quiz"><div class="quiz-heading"><span>✦ ${lessonLanguage==='ar'?'اختبار سريع':'QUICK CHECK'}</span>${bilingualHeading('Quiz','اختبار سريع')}<p>${lessonLanguage==='ar'?'اختر إجابة لتشاهد الملاحظات فوراً.':interfaceLanguage==='ar'?'اختر إجابة / Choose an answer':'Choose an answer to see instant feedback.'}</p></div>${quizMarkup}</section></div><aside class="lesson-aside glass-card"><span class="aside-flower">🌷</span><h2>${isArabic?'هل أنت مستعد للتجربة؟':'Ready to make it yours?'}</h2><p>${isArabic?'جرّب الفكرة وأكمل الدرس عندما تشعر أنك فهمتها.':'Practice the idea and mark this lesson complete when it feels right.'}</p><button class="button button-gradient lesson-try-button" data-try-lesson="${lesson.id}" type="button">${isArabic?'جرّبه بالمحرر':'Try it in the Live Editor'} <span>↗</span></button><button class="button button-soft lesson-complete-button ${complete ? 'is-complete' : ''}" data-complete-lesson="${lesson.id}" type="button">${complete ? (isArabic?'✓ تم الإنجاز':'✓ Completed') : (isArabic?'تم الإنجاز':'Mark as complete')}</button><div class="lesson-aside-note">${isArabic?'الخطوات الصغيرة تصنع فرقاً كبيراً. ✨':'Small, steady steps add up. ✨'}</div></aside></div><nav class="lesson-pagination" aria-label="${isArabic?'التنقل بين الدروس':'Lesson navigation'}">${previous ? `<button type="button" data-open-lesson="${previous.id}"><small>${isArabic?'السابق ←':'← PREVIOUS'}</small><span>${escapeHTML(isArabic?previous.titleAr:previous.title)}</span></button>` : '<span></span>'}${next ? `<button type="button" data-open-lesson="${next.id}" class="next-lesson"><small>${isArabic?'الدرس التالي →':'NEXT LESSON →'}</small><span>${escapeHTML(isArabic?next.titleAr:next.title)}</span></button>` : '<span></span>'}</nav></article>`;
  }

  function renderSearchResults(query) {
    const term = query.trim();
    if (!term) { elements.searchResults.hidden = true; elements.searchResults.innerHTML = ''; return; }
    const matches = lessonLibrary.filter((lesson) => matchesSearch(`${lesson.pathName} ${lesson.title} ${lesson.titleAr} ${(lesson.explanation || []).join(' ')} ${(lesson.explanationAr || []).join(' ')} ${(lesson.keyPointsAr || []).join(' ')}`,term)).slice(0, 8);
    const isArabic = interfaceLanguage === 'ar';
    elements.searchResults.innerHTML = matches.length ? `<p class="search-results-title">${isArabic?'الدروس':'LESSONS'} (${matches.length}${matches.length === 8 ? '+' : ''})</p>${matches.map((lesson) => `<button type="button" class="search-result-item" data-open-lesson="${lesson.id}"><span>${escapeHTML(isArabic?lesson.pathName:lesson.pathName)}</span><strong>${escapeHTML(isArabic?lesson.titleAr:lesson.title)}</strong><small>${lesson.estimatedTime}</small></button>`).join('')}<button class="search-all-results" data-route="#/lessons" type="button">${isArabic?'تصفّح كل الدروس ←':'Browse all 38 lessons →'}</button>` : `<p class="search-empty">${isArabic?'لم نعثر على دروس. جرّب كلمة أخرى.':'No lessons found. Try another word.'}</p>`;
    elements.searchResults.hidden = false;
  }

  async function copyLessonCode(codeId, button) {
    const code = document.getElementById(`code-${codeId}`)?.textContent || '';
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(code);
      else {
        const temporary = document.createElement('textarea');
        temporary.value = code;
        temporary.style.position = 'fixed';
        temporary.style.opacity = '0';
        document.body.appendChild(temporary);
        temporary.select();
        document.execCommand('copy');
        temporary.remove();
      }
      button.textContent = 'Copied! ✓';
      showToast(interfaceLanguage === 'ar' ? 'تم نسخ الكود ✨' : 'Code copied to your clipboard ✨');
      setTimeout(() => { if (button.isConnected) button.textContent = interfaceLanguage === 'ar' ? 'نسخ الكود' : 'Copy code'; }, 1500);
    } catch (error) {
      showToast(interfaceLanguage === 'ar' ? 'تعذّر النسخ. يمكنك تحديد الكود ونسخه يدوياً.' : 'Copy was blocked by the browser. You can still select the code.');
    }
  }

  function answerQuiz(button) {
    const question = button.closest('[data-quiz-question]');
    if (!question) return;
    const buttons = [...question.querySelectorAll('[data-quiz-answer]')];
    const isCorrect = button.dataset.correct === 'true';
    buttons.forEach((option) => {
      option.disabled = true;
      if (option.dataset.correct === 'true') option.classList.add('answer-correct');
      if (option === button && !isCorrect) option.classList.add('answer-incorrect');
    });
    const feedback = question.querySelector('.quiz-feedback');
    const englishMessage = button.dataset.feedbackEn.replace(/^Exactly!\s*/i, '');
    const arabicMessage = button.dataset.feedbackAr.replace(/^بالضبط!\s*/, '');
    const englishFeedback = isCorrect ? button.dataset.feedbackEn : `Not quite — ${englishMessage}`;
    const arabicFeedback = isCorrect ? button.dataset.feedbackAr : `ليست هذه الإجابة الصحيحة — ${arabicMessage}`;
    if (lessonLanguage === 'both') {
      feedback.innerHTML = `<span lang="en" dir="ltr">${escapeHTML(englishFeedback)}</span><span lang="ar" dir="rtl">${escapeHTML(arabicFeedback)}</span>`;
    } else if (lessonLanguage === 'ar') {
      feedback.innerHTML = `<span lang="ar" dir="rtl">${escapeHTML(arabicFeedback)}</span>`;
    } else {
      feedback.innerHTML = `<span lang="en" dir="ltr">${escapeHTML(englishFeedback)}</span>`;
    }
    feedback.classList.toggle('is-correct', isCorrect);
    feedback.classList.toggle('is-incorrect', !isCorrect);
  }

  function completeLesson(lessonId) {
    const lesson = lessonLibrary.find((item) => item.id === lessonId);
    if (!lesson) return;
    const key = lessonKey(lesson);
    if (!completedLessons.has(key)) {
      completedLessons.add(key);
      updateProgress();
      playSound('success');
      showToast(interfaceLanguage === 'ar' ? 'أُنجز الدرس! أنت تتقدم بشكل رائع. 🌸' : 'Lesson complete! Look at you, blooming already. 🌸');
    }
    renderLesson(lessonId);
  }

  function syncDynamicProgress() {
    dynamicView.querySelectorAll('.catalog-lesson[data-open-lesson]').forEach((card) => {
      const lesson = lessonLibrary.find((item) => item.id === card.dataset.openLesson);
      if (!lesson) return;
      const complete = completedLessons.has(lessonKey(lesson));
      card.classList.toggle('is-complete', complete);
      const badge = card.querySelector('.completed-badge');
      if (badge) badge.hidden = !complete;
    });
    const route = location.hash.replace(/^#\/?/, '').split('/');
    if (route[0] === 'path') {
      const progress = pathProgress(pathIdFromSlug(route[1]));
      const bar = dynamicView.querySelector('[data-path-progressbar]');
      const label = dynamicView.querySelector('[data-path-progress-label]');
      if (bar) bar.style.width = `${progress.percent}%`;
      if (label) label.textContent = interfaceLanguage === 'ar' ? `${progress.count} من ${progress.total} درس · ${progress.percent}%` : `${progress.count} of ${progress.total} lessons · ${progress.percent}%`;
    }
  }

  function sendLessonToEditor(lessonId) {
    const lesson = lessonLibrary.find((item) => item.id === lessonId);
    if (!lesson) return;
    const example = lesson.examples[0];
    elements.htmlCode.value = '';
    elements.cssCode.value = '';
    elements.jsCode.value = '';
    if (example.language === 'CSS') elements.cssCode.value = example.code;
    else if (example.language === 'JavaScript') elements.jsCode.value = example.code;
    else if (example.language === 'Vue') elements.htmlCode.value = `<pre class="vue-code-sample">${escapeHTML(example.code)}</pre>`;
    else elements.htmlCode.value = example.code;
    navigate('#/playground');
    updatePreview();
    showToast(interfaceLanguage === 'ar' ? `أصبح مثال «${lesson.titleAr}» جاهزاً للتجربة ✨` : `Ready to experiment with “${lesson.title}” ✨`);
  }

  function renderNotFound() {
    dynamicView.innerHTML = `<section class="not-found glass-card"><span>🌱</span><h1>That page wandered off</h1><p>Choose a lesson or head back to your dashboard.</p>${routeButton('#/home','Back to home','button button-gradient')}</section>`;
  }

  function renderRoute() {
    const route = location.hash.replace(/^#\/?/, '') || 'home';
    const [page, slug] = route.split('/');
    const isHome = page === 'home';
    const isPlayground = page === 'playground';
    elements.homeView.hidden = !isHome;
    elements.editorView.hidden = !isPlayground;
    dynamicView.hidden = isHome || isPlayground;
    elements.homeView.classList.toggle('active', isHome);
    elements.editorView.classList.toggle('active', isPlayground);
    dynamicView.classList.toggle('active', !isHome && !isPlayground);
    document.querySelectorAll('.sidebar .nav-item').forEach((button) => {
      const active = (isHome && button.dataset.view === 'home') || (isPlayground && button.dataset.view === 'editor');
      button.classList.toggle('active', active);
    });
    const activeLesson = page === 'lesson' ? lessonLibrary.find((lesson) => lesson.id === slug) : null;
    const activePath = page === 'path' ? pathIdFromSlug(slug) : activeLesson?.path;
    document.querySelectorAll('[data-path-nav]').forEach((node) => {
      const active = Boolean(activePath && node.dataset.pathNav === activePath);
      node.classList.toggle('route-active', active);
      if (active) {
        node.classList.add('open');
        node.querySelector('.lesson-list').hidden = false;
        node.querySelector('[data-path-toggle]').setAttribute('aria-expanded','true');
      }
    });
    document.querySelectorAll('.lesson-link').forEach((button) => button.classList.toggle('active-lesson', Boolean(activeLesson && button.dataset.openLesson === activeLesson.id)));
    if (!isHome && !isPlayground) {
      if (page === 'lesson') renderLesson(slug);
      else if (page === 'path') renderPathOverview(slug);
      else if (page === 'lessons') renderAllLessons();
      else renderNotFound();
    }
    if (isPlayground && (!lastRenderedRoute.endsWith('/playground') || !elements.livePreview.srcdoc)) updatePreview();
    elements.searchResults.hidden = true;
    closeSidebar();
    updateHistoryControls();
    lastRenderedRoute = location.hash || '#/home';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* Web Audio sounds are synthesized on demand; no sound assets are loaded. */
  function getAudioContext() {
    if (!audioContext) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioContext = new AudioContextClass();
        audioMaster = audioContext.createGain();
        audioMaster.gain.value = 0.065;
        audioMaster.connect(audioContext.destination);
      }
    }
    if (audioContext?.state === 'suspended') audioContext.resume().catch(() => {});
    return audioContext;
  }

  function playTone(frequency, startAt, duration, waveform = 'sine', endFrequency = frequency) {
    const context = getAudioContext();
    if (!context || !audioMaster || muted) return;
    const oscillator = context.createOscillator();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    const delay = context.createDelay(.4);
    const feedback = context.createGain();
    const wet = context.createGain();
    const dry = context.createGain();
    const pitchFactor = 1 + (Math.random() * .06 - .03);
    const peak = waveform === 'triangle' ? .62 : .72;
    const attack = .01;
    const decay = Math.min(.38, Math.max(.2, duration));

    oscillator.type = waveform;
    oscillator.frequency.setValueAtTime(frequency * pitchFactor, startAt);
    if (endFrequency !== frequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency * pitchFactor, startAt + Math.min(.12, duration * .5));
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2000, startAt);
    filter.Q.value = .55;
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(peak, startAt + attack);
    gain.gain.exponentialRampToValueAtTime(.0001, startAt + decay);
    delay.delayTime.setValueAtTime(.11, startAt);
    feedback.gain.value = .16;
    wet.gain.value = .18;
    dry.gain.value = .78;

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(dry);
    dry.connect(audioMaster);
    gain.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(audioMaster);
    oscillator.start(startAt);
    oscillator.stop(startAt + decay + .02);
    oscillator.onended = () => {
      oscillator.disconnect();
      filter.disconnect();
      gain.disconnect();
      delay.disconnect();
      feedback.disconnect();
      wet.disconnect();
      dry.disconnect();
    };
  }

  function playSound(type, detail) {
    if (muted) return;
    const context = getAudioContext();
    if (!context) return;
    const now = context.currentTime + .005;
    if (type === 'click') playTone(520, now, .24, 'sine', 555);
    if (type === 'toggle') {
      if (detail === 'dark') {
        playTone(587.33, now, .3, 'sine', 523.25);
        playTone(440, now + .1, .32, 'triangle', 392);
      } else {
        playTone(440, now, .3, 'sine', 523.25);
        playTone(587.33, now + .1, .32, 'triangle', 659.25);
      }
    }
    if (type === 'open') playTone(320, now, .36, 'sine', 560);
    if (type === 'success') [523.25, 659.25, 783.99, 880].forEach((frequency, index) => playTone(frequency, now + index * .085, .34, index % 2 ? 'triangle' : 'sine'));
  }

  function resumeAudio() {
    if (!muted) getAudioContext();
  }

  function applyTheme(isDark, shouldPlaySound = false) {
    document.body.classList.toggle('dark-theme', isDark);
    elements.themeToggle.textContent = isDark ? '☀' : '☾';
    elements.themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    elements.themeToggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    try { localStorage.setItem(STORAGE.theme, isDark ? 'dark' : 'light'); } catch (error) { /* Storage may be unavailable in private browsing. */ }
    if (shouldPlaySound) playSound('toggle', isDark ? 'dark' : 'light');
  }

  function applyMuteState() {
    elements.muteToggle.textContent = muted ? '♫̸' : '♫';
    elements.muteToggle.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
    elements.muteToggle.title = muted ? 'Unmute sound' : 'Mute sound';
    try { localStorage.setItem(STORAGE.muted, String(muted)); } catch (error) { /* Storage may be unavailable in private browsing. */ }
  }

  const example = {
    html: '<main class="hello-card">\n  <div class="flower">✿</div>\n  <p class="eyebrow">A LITTLE NOTE FOR YOU</p>\n  <h1>Hello, <span>world!</span></h1>\n  <p class="message">Your next great idea starts with one line of code.</p>\n  <button id="helloButton">Send a little joy ✨</button>\n  <p id="result" class="result"></p>\n</main>',
    css: 'body {\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  margin: 0;\n  background: linear-gradient(135deg, #fff4f8, #f1edff);\n  font-family: Poppins, sans-serif;\n  color: #554763;\n}\n.hello-card {\n  width: min(320px, 80vw);\n  padding: 32px 26px;\n  text-align: center;\n  background: white;\n  border: 1px solid #fff;\n  border-radius: 24px;\n  box-shadow: 0 16px 45px #cdb9d966;\n}\n.flower { font-size: 34px; color: #e88eae; }\n.eyebrow { color: #a68baa; font-size: 10px; letter-spacing: 2px; }\nh1 { margin: 8px 0; font-size: 30px; }\nh1 span { color: #db82ad; }\n.message { color: #92879b; font-size: 13px; line-height: 1.7; }\nbutton { border: 0; border-radius: 12px; padding: 12px 17px; color: white; background: linear-gradient(110deg, #ed8daf, #a994e8); cursor: pointer; }\n.result { min-height: 20px; color: #a77daa; font-size: 12px; }',
    js: "const helloButton = document.getElementById('helloButton');\nconst result = document.getElementById('result');\nif (helloButton && result) {\n  helloButton.addEventListener('click', () => {\n    result.textContent = 'You are doing amazing! 🌷';\n  });\n}"
  };

  let previewTimer;
  let previewRunId = 0;
  const previewError = document.getElementById('previewError');
  function updatePreview() {
    if (!elements.livePreview) return;
    const runId = ++previewRunId;
    if (previewError) { previewError.hidden = true; previewError.textContent = ''; }
    const html = elements.htmlCode.value.replace(/<\/script/gi, '<\\/script');
    const css = elements.cssCode.value.replace(/<\/style/gi, '<\\/style');
    const js = elements.jsCode.value.replace(/<\/script/gi, '<\\/script');
    const parentOrigin = location.origin === 'null' ? '*' : location.origin;
    const errorBridge = `<script>addEventListener('error',function(event){event.preventDefault();parent.postMessage({type:'coding-journey-preview-error',run:${runId},message:event.message||'JavaScript error'},'${parentOrigin}')});addEventListener('unhandledrejection',function(event){event.preventDefault();parent.postMessage({type:'coding-journey-preview-error',run:${runId},message:event.reason&&event.reason.message||String(event.reason||'JavaScript error')},'${parentOrigin}')});<\/script>`;
    elements.livePreview.srcdoc = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{min-height:100%;margin:0;background:#fff!important}body{box-sizing:border-box;padding:12px;color:#2d2a32;font-family:Arial,sans-serif}' + (css ? '\n' + css : '') + '</style></head><body>' + html + errorBridge + '<script>\n' + js + '\n</script></body></html>';
    elements.livePreview.dataset.runId = String(runId);
  }

  window.addEventListener('message', (event) => {
    if (event.source !== elements.livePreview?.contentWindow || event.data?.type !== 'coding-journey-preview-error') return;
    if (String(event.data.run) !== elements.livePreview.dataset.runId || !previewError) return;
    previewError.textContent = `${interfaceLanguage === 'ar' ? 'خطأ في JavaScript: ' : 'JavaScript error: '}${event.data.message}`;
    previewError.hidden = false;
  });

  function setEditorExample() {
    elements.htmlCode.value = example.html;
    elements.cssCode.value = example.css;
    elements.jsCode.value = example.js;
    updatePreview();
  }

  applyInterfaceLanguage(interfaceLanguage, false);
  renderNavigation();
  renderPathCards();
  updateProgress();
  createFloatingParticles();
  enableBackgroundParallax();
  const savedTheme = localStorage.getItem(STORAGE.theme);
  applyTheme(savedTheme === 'dark');
  applyMuteState();
  setEditorExample();
  if (!location.hash) location.hash = '#/home';
  initializeRouteHistory();
  renderRoute();
  window.addEventListener('popstate', handleHistoryNavigation);
  window.addEventListener('hashchange', handleHistoryNavigation);

  document.addEventListener('pointerdown', resumeAudio, { once: true });
  document.addEventListener('keydown', resumeAudio, { once: true });

  /* One delegated pair of listeners covers controls/cards added in the future. */
  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target.closest('button, a, [data-path-card], input[type="checkbox"]') : null;
    if (!target || target.disabled) return;
    if (target.matches('input[type="checkbox"]')) return;
    playSound('click');
  });
  document.addEventListener('click', (event) => {
    if (event.target.closest('#historyBack')) { goBack(); return; }
    if (event.target.closest('#historyForward') && !elements.historyForward.disabled) { history.forward(); return; }
    if (event.target.closest('#globalLanguageToggle')) {
      applyInterfaceLanguage(interfaceLanguage === 'ar' ? 'en' : 'ar');
      return;
    }
    const lessonLanguageButton = event.target.closest('[data-lesson-language]');
    if (lessonLanguageButton) {
      lessonLanguage = lessonLanguageButton.dataset.lessonLanguage;
      try { localStorage.setItem(lessonLanguageKey, lessonLanguage); } catch (error) { /* Storage may be disabled. */ }
      const currentLesson = location.hash.match(/^#\/lesson\/([^/]+)/)?.[1];
      if (currentLesson) renderLesson(currentLesson);
      return;
    }
    const lessonLink = event.target.closest('[data-open-lesson]');
    if (lessonLink?.dataset.openLesson) { navigate(lessonRoute(lessonLibrary.find((lesson) => lesson.id === lessonLink.dataset.openLesson))); return; }
    const routeLink = event.target.closest('[data-route]');
    if (routeLink) { navigate(routeLink.dataset.route); return; }
    const filterTab = event.target.closest('[data-filter-path]');
    if (filterTab) { renderAllLessons(filterTab.dataset.filterPath); return; }
    const copyButton = event.target.closest('[data-copy-code]');
    if (copyButton) { copyLessonCode(copyButton.dataset.copyCode, copyButton); return; }
    const answerButton = event.target.closest('[data-quiz-answer]');
    if (answerButton) { answerQuiz(answerButton); return; }
    const markComplete = event.target.closest('[data-complete-lesson]');
    if (markComplete) { completeLesson(markComplete.dataset.completeLesson); return; }
    const tryLesson = event.target.closest('[data-try-lesson]');
    if (tryLesson) { sendLessonToEditor(tryLesson.dataset.tryLesson); return; }
    const viewButton = event.target.closest('[data-view]');
    if (viewButton) { showView(viewButton.dataset.view); return; }
    const pathButton = event.target.closest('[data-path-toggle]');
    if (pathButton) {
      const section = pathButton.closest('[data-path-nav]');
      const list = section.querySelector('.lesson-list');
      const willOpen = pathButton.getAttribute('aria-expanded') !== 'true';
      pathButton.setAttribute('aria-expanded', String(willOpen));
      list.hidden = !willOpen;
      section.classList.toggle('open', willOpen);
      return;
    }
    const pathCard = event.target.closest('[data-path-card]');
    if (pathCard) { openPath(pathCard.dataset.pathCard); return; }
    if (event.target.closest('#menuToggle')) {
      const isOpen = document.body.classList.toggle('sidebar-open');
      elements.menuToggle.setAttribute('aria-expanded', String(isOpen));
      elements.menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      playSound('open');
      return;
    }
    if (event.target.closest('#sidebarBackdrop')) { closeSidebar(); return; }
    if (event.target.closest('#themeToggle')) { applyTheme(!document.body.classList.contains('dark-theme'), true); return; }
    if (event.target.closest('#muteToggle')) { muted = !muted; applyMuteState(); if (!muted) playSound('toggle'); return; }
    if (event.target.closest('#startLesson')) {
      const firstPath = paths.find((path) => path.id === 'html');
      const firstIncomplete = lessonLibrary.find((lesson) => lesson.path === firstPath.id && !completedLessons.has(lessonKey(lesson)));
      if (firstIncomplete) navigate(lessonRoute(firstIncomplete));
      else showToast('HTML5 is complete — what a lovely achievement! ✨');
      return;
    }
    if (event.target.closest('#viewAllPaths')) { navigate('#/lessons'); return; }
    if (event.target.closest('#explorePaths')) {
      document.getElementById('learningPaths').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (event.target.closest('#refreshPreview')) { updatePreview(); showToast('Preview refreshed ✨'); return; }
    if (event.target.closest('#resetEditor')) { setEditorExample(); showToast('Your starter example is back. Have fun! 🌷'); return; }
    if (event.target.closest('.notification-button')) showToast('You’re all caught up! Keep up the lovely work. ✨');
  });

  document.addEventListener('change', (event) => {
    const checkbox = event.target.closest('input[type="checkbox"][data-lesson-key]');
    if (!checkbox) return;
    if (checkbox.checked) {
      completedLessons.add(checkbox.dataset.lessonKey);
      playSound('success');
      showToast(interfaceLanguage === 'ar' ? 'أُنجز الدرس! أنت تتقدم بشكل رائع. 🌸' : 'Lesson complete! Look at you, blooming already. 🌸');
    } else {
      completedLessons.delete(checkbox.dataset.lessonKey);
      playSound('click');
    }
    updateProgress();
    if (dynamicView && !dynamicView.hidden) syncDynamicProgress();
  });

  elements.pathNavigation.addEventListener('click', (event) => {
    if (event.target.closest('input[type="checkbox"]')) event.stopPropagation();
  }, true);
  elements.search.addEventListener('input', () => {
    filterLessons(elements.search.value);
    renderSearchResults(elements.search.value);
  });
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      elements.search.focus();
    }
    if (event.key === 'Escape' && document.body.classList.contains('sidebar-open')) closeSidebar();
    if (event.key === 'Escape') elements.searchResults.hidden = true;
    const focusedCard = event.target.closest?.('[data-path-card]');
    if (focusedCard && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      openPath(focusedCard.dataset.pathCard);
    }
  });

  [elements.htmlCode, elements.cssCode, elements.jsCode].forEach((editor) => {
    editor.addEventListener('input', () => {
      clearTimeout(previewTimer);
      previewTimer = setTimeout(updatePreview, 300);
    });
    editor.addEventListener('keydown', (event) => {
      if (event.key === 'Tab') {
        event.preventDefault();
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        editor.setRangeText('  ', start, end, 'end');
        editor.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
  });

  function createFloatingParticles() {
    const particleRoot = document.getElementById('floatingParticles');
    if (!particleRoot || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const symbols = ['✦', '✧', '✿', '❀', '·', '♡'];
    const colors = ['#d52f78', '#8150df', '#c24b91', '#9c62e8', '#d97565'];
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < 24; index += 1) {
      const particle = document.createElement('span');
      particle.className = 'floating-particle';
      particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      particle.style.setProperty('--particle-left', `${Math.random() * 100}%`);
      particle.style.setProperty('--particle-size', `${9 + Math.random() * 14}px`);
      particle.style.setProperty('--particle-duration', `${20 + Math.random() * 24}s`);
      particle.style.setProperty('--particle-delay', `${-Math.random() * 42}s`);
      particle.style.setProperty('--particle-drift', `${-55 + Math.random() * 110}px`);
      particle.style.setProperty('--particle-rotation', `${-130 + Math.random() * 260}deg`);
      particle.style.setProperty('--particle-color', colors[Math.floor(Math.random() * colors.length)]);
      fragment.appendChild(particle);
    }
    particleRoot.appendChild(fragment);
  }

  function enableBackgroundParallax() {
    const background = document.getElementById('ambientBackground');
    if (!background || window.matchMedia('(max-width: 700px), (pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
    document.addEventListener('pointermove', (event) => {
      if (parallaxFrame) return;
      parallaxFrame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - .5) * 18;
        const y = (event.clientY / window.innerHeight - .5) * 18;
        background.style.setProperty('--parallax-x', `${x.toFixed(1)}px`);
        background.style.setProperty('--parallax-y', `${y.toFixed(1)}px`);
        parallaxFrame = 0;
      });
    }, { passive: true });
  }
})();
