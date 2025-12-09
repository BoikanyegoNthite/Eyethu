/**
* Template Name: Axis
* Template URL: https://bootstrapmade.com/axis-bootstrap-corporate-template/
* Updated: Sep 13 2025 with Bootstrap v5.3.8
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();
(function () {
  // Configuration
  const COOKIE_NAME = 'eyethu_cookie_consent';
  const COOKIE_EXPIRE_DAYS = 365; // 1 year

  // Helpers
  function setCookie(name, value, days) {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24*60*60*1000));
    document.cookie = name + "=" + encodeURIComponent(value) + ";expires=" + expires.toUTCString() + ";path=/;SameSite=Lax";
  }
  function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return decodeURIComponent(parts.pop().split(';').shift());
    return null;
  }
  function showConsent() {
    const el = document.getElementById('cookieConsent');
    if (!el) return;
    el.removeAttribute('hidden');
    // add a small entrance animation
    el.style.transform = 'translateY(8px)';
    el.style.opacity = '0';
    el.style.transition = 'transform .25s ease, opacity .25s ease';
    requestAnimationFrame(() => {
      el.style.transform = 'translateY(0)';
      el.style.opacity = '1';
    });
  }
  function hideConsent() {
    const el = document.getElementById('cookieConsent');
    if (!el) return;
    el.style.transform = 'translateY(8px)';
    el.style.opacity = '0';
    setTimeout(() => {
      el.setAttribute('hidden','');
    }, 250);
  }

  // apply choice: accepts object { essential: true/false, analytics: true/false }
  function applyConsentChoice(choice) {
    // Save to cookie
    setCookie(COOKIE_NAME, JSON.stringify(choice), COOKIE_EXPIRE_DAYS);
    // Hide banner
    hideConsent();

    // Example: enable/disable analytics or other scripts
    // If analytics are allowed, you can initialize analytics here.
    // e.g. if (choice.analytics) { initGoogleAnalytics(); }
    // For now, we just log the choice
    console.log('Cookie consent stored:', choice);
  }

  // DOM ready
  document.addEventListener('DOMContentLoaded', function () {
    try {
      const stored = getCookie(COOKIE_NAME);
      if (!stored) {
        // no consent yet -> show banner
        showConsent();
      } else {
        // there is a stored consent: you could parse and apply it
        let parsed = null;
        try { parsed = JSON.parse(stored); } catch(e) { parsed = null; }
        console.log('Cookie consent found:', parsed);
        // If parsed.analytics is true, initialize analytics scripts here
      }

      // Wire up buttons
      const btnAccept = document.getElementById('cookieAccept');
      const btnReject = document.getElementById('cookieReject');
      const btnManage = document.getElementById('cookieManage');

      if (btnAccept) btnAccept.addEventListener('click', function () {
        // Accept all (essential + analytics)
        applyConsentChoice({ essential: true, analytics: true, timestamp: new Date().toISOString() });
      });

      if (btnReject) btnReject.addEventListener('click', function () {
        // Accept only essential (reject analytics)
        applyConsentChoice({ essential: true, analytics: false, timestamp: new Date().toISOString() });
      });

      if (btnManage) btnManage.addEventListener('click', function () {
        // For now, show a simple manage alert — you can replace this with a modal later
        // Or reopen a detailed modal to choose individual settings
        // We'll just open an accessible confirm dialog as a placeholder:
        const allowAnalytics = confirm('Allow analytics cookies? Click OK to allow analytics, Cancel to reject non-essential cookies.');
        applyConsentChoice({ essential: true, analytics: allowAnalytics, timestamp: new Date().toISOString() });
      });

      // Optional: expose a global function to show the consent again
      window.eyethuCookie = {
        show: showConsent,
        getChoice: function () { try { return JSON.parse(getCookie(COOKIE_NAME)); } catch(e) { return null; } },
        clear: function () { setCookie(COOKIE_NAME, '', -1); showConsent(); }
      };

    } catch (err) {
      console.error('Cookie consent error:', err);
    }
  });
})();
