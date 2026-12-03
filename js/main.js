/* PhiComp — interações do site */
(function () {
  'use strict';

  /* ---- navegação fixa + estado ---- */
  var nav = document.querySelector('.nav');
  if (nav) {
    var navLinks = Array.prototype.slice.call(nav.querySelectorAll('.nav__links a[href^="#"]'));
    var navTargets = navLinks.map(function (a) {
      return document.querySelector(a.getAttribute('href'));
    });

    var onScroll = function () {
      nav.classList.toggle('is-stuck', window.scrollY > 12);

      /* destaca o link da seção que está no topo */
      var mark = window.scrollY + 140;
      var active = -1;
      navTargets.forEach(function (sec, i) {
        if (sec && sec.offsetTop <= mark) active = i;
      });
      navLinks.forEach(function (a, i) {
        a.classList.toggle('is-active', i === active);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    var burger = nav.querySelector('.burger');
    if (burger) {
      burger.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.querySelectorAll('.nav__links a').forEach(function (a) {
        a.addEventListener('click', function () {
          nav.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  /* ---- revelar elementos ao rolar ---- */
  var revealables = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealables.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealables.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---- ano no rodapé ---- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
