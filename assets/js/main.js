(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Professional loader: waits for real page assets, with a short minimum display. */
  const loader = document.getElementById('siteLoader');
  const loaderStartedAt = performance.now();
  let loaderFinished = false;
  const finishLoader = () => {
    if (loaderFinished) return;
    loaderFinished = true;
    const minimumDuration = reducedMotion ? 0 : 350;
    const wait = Math.max(0, minimumDuration - (performance.now() - loaderStartedAt));
    window.setTimeout(() => {
      document.body.classList.remove('is-loading');
      if (!loader) return;
      loader.classList.add('is-leaving');
      loader.setAttribute('aria-hidden', 'true');
      window.setTimeout(() => loader.remove(), reducedMotion ? 0 : 950);
    }, wait);
  };
  window.addEventListener('load', finishLoader, { once: true });
  window.setTimeout(finishLoader, 5000);

  const header = document.getElementById('siteHeader');
  const menuButton = document.querySelector('.menu-button');
  const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks =
  mobileMenu?.querySelectorAll('a[href^="#"]') ?? [];

const desktopNavLinks = [
  ...document.querySelectorAll(
    '.desktop-nav a[href^="#"]'
  )
];

const mobileNavLinks = [
  ...document.querySelectorAll(
    '.mobile-menu-inner > a[href^="#"]'
  )
];

const navLinks = [
  ...desktopNavLinks,
  ...mobileNavLinks
];

  const setMenu = (open) => {
    if (!menuButton || !mobileMenu) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    mobileMenu.classList.toggle('open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
  };

  menuButton?.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  mobileMenu?.addEventListener('click', (event) => {
    if (event.target === mobileMenu) setMenu(false);
  });
  mobileLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) setMenu(false);
  });

  const onHeaderScroll = () => header?.classList.toggle('scrolled', window.scrollY > 24);
  onHeaderScroll();
  window.addEventListener('scroll', onHeaderScroll, { passive: true });

  const revealItems = document.querySelectorAll('[data-reveal]');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

/*
 * Stable navbar ScrollSpy.
 * Supports desktop and mobile navigation.
 */

const navTargetIds = [
  ...new Set(
    navLinks
      .map((link) =>
        link.getAttribute('href')
      )
      .filter(
        (href) =>
          href?.startsWith('#') &&
          href.length > 1
      )
      .map((href) =>
        href.slice(1)
      )
  )
];

const navSections = navTargetIds
  .map((id) =>
    document.getElementById(id)
  )
  .filter(Boolean);

let navAnimationFrame = null;

const setActiveNavItem = (activeId) => {
  navLinks.forEach((link) => {
    const linkId =
      link.getAttribute('href')?.slice(1);

    const isActive =
      Boolean(activeId) &&
      linkId === activeId;

    link.classList.toggle(
      'active',
      isActive
    );

    if (isActive) {
      link.setAttribute(
        'aria-current',
        'location'
      );
    } else {
      link.removeAttribute(
        'aria-current'
      );
    }
  });
};

const updateActiveNavItem = () => {
  navAnimationFrame = null;

  const headerHeight =
    header?.getBoundingClientRect()
      .height ?? 0;

  /*
   * The imaginary reading line is placed
   * below the fixed navbar.
   */
  const activationLine =
    headerHeight +
    Math.min(
      window.innerHeight * 0.22,
      160
    );

  let activeId = null;

  for (const section of navSections) {
    const rect =
      section.getBoundingClientRect();

    const containsActivationLine =
      rect.top <= activationLine &&
      rect.bottom > activationLine;

    if (containsActivationLine) {
      activeId = section.id;
      break;
    }
  }

  setActiveNavItem(activeId);
};

const requestNavUpdate = () => {
  if (navAnimationFrame !== null) {
    return;
  }

  navAnimationFrame =
    window.requestAnimationFrame(
      updateActiveNavItem
    );
};

window.addEventListener(
  'scroll',
  requestNavUpdate,
  { passive: true }
);

window.addEventListener(
  'resize',
  requestNavUpdate
);

window.visualViewport?.addEventListener(
  'resize',
  requestNavUpdate
);

window.addEventListener(
  'load',
  requestNavUpdate,
  { once: true }
);

/*
 * Show the chosen item immediately
 * when the user clicks a navigation link.
 */
navLinks.forEach((link) => {
  link.addEventListener(
    'click',
    () => {
      const targetId =
        link
          .getAttribute('href')
          ?.slice(1);

      if (targetId) {
        setActiveNavItem(targetId);
      }
    }
  );
});

requestNavUpdate();

  /*
   * True full-card sticky stack.
   * Each complete card shrinks when the next card approaches.
   */
  const executionStack = document.querySelector('[data-execution-stack]');

  if (executionStack) {
    const cards = [
      ...executionStack.querySelectorAll('[data-execution-card]')
    ];

    const previousButton = executionStack.querySelector(
      '[data-execution-prev]'
    );

    const nextButton = executionStack.querySelector(
      '[data-execution-next]'
    );

    const currentLabel = executionStack.querySelector(
      '[data-execution-current]'
    );

    const totalLabel = executionStack.querySelector(
      '[data-execution-total]'
    );

    const progressBar = executionStack.querySelector(
      '[data-execution-progress]'
    );

    const dotsHost = executionStack.querySelector(
      '[data-execution-dots]'
    );

    let activeIndex = 0;
    let stickyTop = 92;
    let stackDocumentTop = 0;
    let ticking = false;

    const clamp = (value, min = 0, max = 1) =>
      Math.min(max, Math.max(min, value));

    const smoothStep = (value) => {
      const t = clamp(value);
      return t * t * (3 - 2 * t);
    };

    const formatNumber = (value) =>
      String(value).padStart(2, '0');

    if (dotsHost) {
      dotsHost.textContent = '';
    }

    cards.forEach((card, index) => {
      card.style.setProperty(
        '--stack-index',
        String(index)
      );

      card.setAttribute(
        'aria-posinset',
        String(index + 1)
      );

      card.setAttribute(
        'aria-setsize',
        String(cards.length)
      );

      if (!dotsHost) return;

      const dot = document.createElement('button');

      dot.type = 'button';
      dot.className = 'execution-slider-dot';

      dot.setAttribute(
        'aria-label',
        `عرض نموذج التنفيذ ${index + 1}`
      );

      dot.addEventListener(
        'click',
        () => goToCard(index)
      );

      dotsHost.appendChild(dot);
    });

    const dots = [
      ...executionStack.querySelectorAll(
        '.execution-slider-dot'
      )
    ];

    const resetCard = (card) => {
      card.style.setProperty(
        '--stack-scale',
        '1'
      );

      card.style.setProperty(
        '--stack-shift',
        '0px'
      );

      card.style.setProperty(
        '--stack-brightness',
        '1'
      );

      card.style.setProperty(
        '--stack-opacity',
        '1'
      );
    };

    const updateControls = (index) => {
      activeIndex = clamp(
        index,
        0,
        cards.length - 1
      );

      cards.forEach((card, cardIndex) => {
        const current =
          cardIndex === activeIndex;

        card.classList.toggle(
          'is-active',
          current
        );

        card.setAttribute(
          'aria-hidden',
          String(!current)
        );

        card.style.pointerEvents =
          current ? 'auto' : 'none';
      });

      dots.forEach((dot, dotIndex) => {
        const current =
          dotIndex === activeIndex;

        dot.classList.toggle(
          'is-active',
          current
        );

        if (current) {
          dot.setAttribute(
            'aria-current',
            'true'
          );
        } else {
          dot.removeAttribute(
            'aria-current'
          );
        }
      });

      if (currentLabel) {
        currentLabel.textContent =
          formatNumber(activeIndex + 1);
      }

      if (totalLabel) {
        totalLabel.textContent =
          formatNumber(cards.length);
      }

      if (progressBar) {
        progressBar.style.width =
          `${((activeIndex + 1) /
            cards.length) * 100}%`;
      }
    };

    const renderStack = () => {
      if (!cards.length) return;

      if (reducedMotion) {
        cards.forEach(resetCard);
        updateControls(0);
        return;
      }

      const viewportHeight =
        window.visualViewport?.height ||
        window.innerHeight;

      const stackRect =
        executionStack.getBoundingClientRect();

      executionStack.classList.toggle(
        'is-stack-active',
        stackRect.top <
          viewportHeight * 0.8 &&
          stackRect.bottom >
            stickyTop + 120
      );

      let visibleIndex = 0;

      cards.forEach((card, index) => {
        const cardRect =
          card.getBoundingClientRect();

        /*
         * تحديد الكارد الظاهرة حاليًا.
         */

        if (
          cardRect.top <=
          stickyTop +
            cardRect.height * 0.32
        ) {
          visibleIndex = index;
        }

        const nextCard =
          cards[index + 1];

        /*
         * آخر كارد ليس بعدها كارد أخرى،
         * لذلك تظل بحجمها الطبيعي.
         */

        if (!nextCard) {
          resetCard(card);
          return;
        }

        const nextTop =
          nextCard.getBoundingClientRect().top;

        /*
         * يبدأ تصغير الكارد السابقة
         * بمجرد دخول الكارد التالية
         * من أسفل الشاشة.
         */

        const animationStart =
          viewportHeight * 0.96;

        /*
         * يكتمل التصغير قبل وصول
         * الكارد الجديدة إلى مكان التثبيت.
         */

        const animationEnd =
          stickyTop +
          Math.min(
            card.offsetHeight * 0.22,
            120
          );

        const rawProgress =
          (animationStart - nextTop) /
          (animationStart -
            animationEnd);

        const progress = smoothStep(
          clamp(rawProgress)
        );

        /*
         * التصغير يطبق على الكارد كاملة:
         * الصورة + النص + الخلفية.
         */

        card.style.setProperty(
          '--stack-scale',
          String(
            1 - progress * 0.10
          )
        );

        card.style.setProperty(
          '--stack-shift',
          `${-progress * 32}px`
        );

        card.style.setProperty(
          '--stack-brightness',
          String(
            1 - progress * 0.20
          )
        );

        /*
         * لا نقلل الشفافية حتى تظهر
         * الكارد القديمة وهي تصغر.
         */

        card.style.setProperty(
          '--stack-opacity',
          '1'
        );
      });

      updateControls(visibleIndex);
    };

    const requestRender = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        renderStack();
        ticking = false;
      });
    };

    const layoutStack = () => {
      const headerHeight =
        document
          .getElementById('siteHeader')
          ?.offsetHeight || 68;

      stickyTop = Math.max(
        10,
        headerHeight + 10
      );

      stackDocumentTop =
        window.scrollY +
        executionStack
          .getBoundingClientRect()
          .top;

      executionStack.style.setProperty(
        '--stack-top',
        `${stickyTop}px`
      );

      renderStack();
    };

    function goToCard(index) {
      const targetIndex = clamp(
        index,
        0,
        cards.length - 1
      );

      const targetTop =
        stackDocumentTop +
        cards[targetIndex].offsetTop -
        stickyTop;

      window.scrollTo({
        top: targetTop,
        behavior: reducedMotion
          ? 'auto'
          : 'smooth'
      });
    }

    previousButton?.addEventListener(
      'click',
      () => goToCard(activeIndex - 1)
    );

    nextButton?.addEventListener(
      'click',
      () => goToCard(activeIndex + 1)
    );

    executionStack.addEventListener(
      'keydown',
      (event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          goToCard(activeIndex + 1);
        }

        if (event.key === 'ArrowRight') {
          event.preventDefault();
          goToCard(activeIndex - 1);
        }
      }
    );

    window.addEventListener(
      'scroll',
      requestRender,
      { passive: true }
    );

    window.addEventListener(
      'resize',
      () =>
        window.requestAnimationFrame(
          layoutStack
        )
    );

    window.visualViewport
      ?.addEventListener(
        'resize',
        () =>
          window.requestAnimationFrame(
            layoutStack
          )
      );

    layoutStack();

    window.addEventListener(
      'load',
      layoutStack,
      { once: true }
    );
  }

  const utmKeys = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid'];
  const params = new URLSearchParams(window.location.search);
  utmKeys.forEach((key) => {
    const value = params.get(key) || sessionStorage.getItem(`mqawlak_${key}`) || '';
    if (params.get(key)) sessionStorage.setItem(`mqawlak_${key}`, params.get(key));
    document.querySelectorAll(`input[name="${key}"]`).forEach((input) => { input.value = value; });
  });

  const pushEvent = (payload) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ page_location: window.location.href, ...payload });
  };

  document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
    link.addEventListener('click', () => pushEvent({ event: 'click_call', link_url: link.href, button_location: link.closest('header') ? 'header' : 'page' }), { passive: true });
  });
  document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
    link.addEventListener('click', () => pushEvent({ event: 'click_whatsapp', link_url: link.href, button_location: link.closest('.floating-actions') ? 'floating' : 'page' }), { passive: true });
  });

  const form = document.querySelector('[data-whatsapp-form]');
  if (form) {
    const submit = form.querySelector('button[type="submit"]');
    const status = form.querySelector('.form-status');
    let started = false;
    let submitting = false;
    const showError = (name, message) => {
      const field = form.elements[name];
      const error = form.querySelector(`[data-error-for="${name}"]`);
      if (field && field.classList) field.classList.toggle('is-invalid', Boolean(message));
      if (error) error.textContent = message || '';
    };
    const clearErrors = () => ['name','phone','service','location','message','privacy'].forEach((name) => showError(name, ''));
    form.addEventListener('input', () => {
      if (!started) { started = true; pushEvent({ event: 'form_start', form_name: 'project-request' }); }
    }, { passive: true });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (submitting) return;
      clearErrors();
      if (form.elements['bot-field']?.value) return;
      const data = Object.fromEntries(new FormData(form).entries());
      const errors = {};
      if (!String(data.name || '').trim()) errors.name = 'اكتب الاسم من فضلك.';
      const phone = String(data.phone || '').replace(/\s+/g, '');
      if (!phone) errors.phone = 'رقم الجوال مطلوب.';
      else if (!/^(\+?966|0)?5\d{8}$/.test(phone)) errors.phone = 'اكتب رقم سعودي صحيح يبدأ بـ 05 أو +9665.';
      if (!data.service) errors.service = 'اختار نوع الخدمة المطلوبة.';
      if (!String(data.location || '').trim()) errors.location = 'اكتب حي أو منطقة المشروع.';
      if (String(data.message || '').trim().length < 12) errors.message = 'اكتب وصفًا مختصرًا للمشروع.';
      if (!data.privacy) errors.privacy = 'يجب الموافقة على سياسة الخصوصية لإرسال الطلب.';
      if (Object.keys(errors).length) {
        Object.entries(errors).forEach(([name, message]) => showError(name, message));
        status.textContent = 'راجع الحقول المطلوبة ثم حاول مرة أخرى.';
        status.className = 'form-status error';
        pushEvent({ event: 'form_error', form_name: 'project-request' });
        form.querySelector('.is-invalid')?.focus();
        return;
      }
      submitting = true;
      submit.disabled = true;
      submit.innerHTML = 'جاري تجهيز رسالة واتساب... <i class="fa-solid fa-spinner fa-spin"></i>';
      status.textContent = 'سيتم فتح واتساب لإرسال تفاصيل الطلب.';
      status.className = 'form-status success';
      pushEvent({ event: 'form_submit_attempt', form_name: 'project-request', service_name: data.service });
      const message = [
        'السلام عليكم، أريد طلب معاينة لمشروع عبر موقع مقاولك.',
        '',
        `الاسم: ${data.name}`,
        `رقم الجوال: ${data.phone}`,
        `الخدمة المطلوبة: ${data.service}`,
        `حي / منطقة المشروع: ${data.location}`,
        data.preferred_time ? `أفضل وقت للتواصل: ${data.preferred_time}` : '',
        '',
        `تفاصيل المشروع: ${data.message}`,
        '',
        data.utm_source ? `utm_source: ${data.utm_source}` : '',
        data.utm_campaign ? `utm_campaign: ${data.utm_campaign}` : '',
        data.gclid ? `gclid: ${data.gclid}` : ''
      ].filter(Boolean).join('\n');
      const url = `https://wa.me/966505525722?text=${encodeURIComponent(message)}`;
      pushEvent({ event: 'generate_lead', form_name: 'project-request', service_name: data.service });
      window.open(url, '_blank', 'noopener,noreferrer');
      window.setTimeout(() => { window.location.href = 'thank-you.html'; }, 850);
    });
  }

  document.querySelectorAll('.faq-list details').forEach((item) => {
    item.addEventListener('toggle', () => { if (item.open) pushEvent({ event: 'faq_open', question: item.querySelector('summary')?.textContent?.trim() }); });
  });
  const heroVideo = document.querySelector('.hero-media');
  heroVideo?.addEventListener('play', () => pushEvent({ event: 'video_play', button_location: 'hero' }), { once: true });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
