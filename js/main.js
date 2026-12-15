/* =========================================================
   ADITHRA GROUP — Main JS
   Navigation, scroll effects, reveal animations
   ========================================================= */
(function () {
    'use strict';

    // ---------- Sticky header shadow on scroll ----------
    const header = document.querySelector('.site-header');
    if (header) {
        const onScroll = () => {
            if (window.scrollY > 8) {
                header.classList.add('is-scrolled');
            } else {
                header.classList.remove('is-scrolled');
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // ---------- Mobile navigation ----------
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.primary-nav');
    if (hamburger && nav) {
        const toggleNav = (force) => {
            const willOpen = typeof force === 'boolean' ? force : !nav.classList.contains('is-open');
            nav.classList.toggle('is-open', willOpen);
            hamburger.setAttribute('aria-expanded', String(willOpen));
            document.body.style.overflow = willOpen ? 'hidden' : '';
        };
        hamburger.addEventListener('click', () => toggleNav());

        // Close on nav link click
        nav.querySelectorAll('a').forEach((a) => {
            a.addEventListener('click', () => toggleNav(false));
        });

        // Close on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && nav.classList.contains('is-open')) {
                toggleNav(false);
                hamburger.focus();
            }
        });

        // Close on resize to desktop
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                if (window.innerWidth > 768 && nav.classList.contains('is-open')) {
                    toggleNav(false);
                }
            }, 120);
        });
    }

    // ---------- Reveal on scroll ----------
    const revealTargets = document.querySelectorAll('.reveal');
    if (revealTargets.length && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealTargets.forEach((el) => io.observe(el));
    } else {
        revealTargets.forEach((el) => el.classList.add('is-visible'));
    }

    // ---------- Current year in footer ----------
    const yearEl = document.querySelector('[data-year]');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // ---------- Floating "Back to Home" pill on sub-pages ----------
    // Shows on services.html and solutions.html so visitors who land on a
    // specific anchor from the home page have a one-click way back.
    const path = location.pathname;
    const onSubPage = /(?:^|\/)(services|solutions)(?:\.html)?$/.test(path);
    const notOnHome = !/\/(index\.html)?$/.test(path);
    if (onSubPage && notOnHome) {
        const back = document.createElement('a');
        back.href = 'index.html';
        back.className = 'back-pill';
        back.setAttribute('aria-label', 'Back to Home');
        back.innerHTML = '<span class="back-pill-arrow" aria-hidden="true">←</span><span class="back-pill-text">Back to Home</span>';

        // Smart back: use history.back() if the user came from this site
        back.addEventListener('click', (e) => {
            try {
                if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
                    e.preventDefault();
                    history.back();
                }
            } catch (_) {}
        });

        document.body.appendChild(back);

        // Fade in once the user has scrolled past the page hero
        const toggleVisibility = () => {
            if (window.scrollY > 160) back.classList.add('is-visible');
            else back.classList.remove('is-visible');
        };
        window.addEventListener('scroll', toggleVisibility, { passive: true });
        toggleVisibility();
    }
})();
