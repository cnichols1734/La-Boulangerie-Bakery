/* ==========================================================
   La Boulangerie — Main JavaScript
   Loading → Scroll Reveal → Mobile Nav → Header Scroll
   ========================================================== */

(function () {
    'use strict';

    /* --- Page Loader --- */
    const loader = document.getElementById('pageLoader');
    if (loader) {
        loader.classList.add('loading');
        window.addEventListener('load', function () {
            loader.classList.remove('loading');
            loader.classList.add('done');
            setTimeout(function () {
                loader.classList.add('hidden');
            }, 500);
            setTimeout(function () {
                loader.remove();
            }, 900);
        });
    }

    /* --- Scroll Reveal (IntersectionObserver) --- */
    function initReveal() {
        // Add stagger delays to children within grid containers
        var staggerParents = document.querySelectorAll(
            '.creations-grid, .reviews-grid, .flavors-list, .order-methods'
        );
        staggerParents.forEach(function (parent) {
            var children = parent.querySelectorAll('.reveal');
            children.forEach(function (el, i) {
                el.style.transitionDelay = (i * 0.08) + 's';
            });
        });

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
        );

        document.querySelectorAll('.reveal').forEach(function (el) {
            observer.observe(el);
        });
    }

    /* --- Mobile Navigation Drawer --- */
    function initMobileNav() {
        var toggle = document.getElementById('menuToggle');
        var drawer = document.getElementById('mobileDrawer');
        var overlay = document.getElementById('mobileOverlay');
        var close = document.getElementById('drawerClose');

        if (!toggle || !drawer || !overlay) return;

        function openDrawer() {
            drawer.classList.add('open');
            overlay.classList.add('open');
            document.body.style.overflow = 'hidden';
        }

        function closeDrawer() {
            drawer.classList.remove('open');
            overlay.classList.remove('open');
            document.body.style.overflow = '';
        }

        toggle.addEventListener('click', openDrawer);
        if (close) close.addEventListener('click', closeDrawer);
        overlay.addEventListener('click', closeDrawer);

        // Close drawer when a link is clicked
        var drawerLinks = drawer.querySelectorAll('a[href^="#"]');
        drawerLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                closeDrawer();
            });
        });
    }

    /* --- Header Scroll State --- */
    function initHeaderScroll() {
        var header = document.getElementById('siteHeader');
        if (!header) return;

        var scrolled = false;
        window.addEventListener('scroll', function () {
            if (window.scrollY > 60 && !scrolled) {
                header.classList.add('scrolled');
                scrolled = true;
            } else if (window.scrollY <= 60 && scrolled) {
                header.classList.remove('scrolled');
                scrolled = false;
            }
        }, { passive: true });
    }

    /* --- Smooth Scroll for Anchor Links --- */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function (link) {
            link.addEventListener('click', function (e) {
                var target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    e.preventDefault();
                    var headerHeight = 66;
                    var top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    window.scrollTo({ top: top, behavior: 'smooth' });
                }
            });
        });
    }

    /* --- Init Everything --- */
    document.addEventListener('DOMContentLoaded', function () {
        initReveal();
        initMobileNav();
        initHeaderScroll();
        initSmoothScroll();
    });

})();
