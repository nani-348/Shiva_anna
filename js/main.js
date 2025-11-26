/**
 * Bhagavathi IT Solutions - Main JavaScript
 */

(function() {
    'use strict';

    // Wait for DOM to be ready
    document.addEventListener('DOMContentLoaded', init);

    function init() {
        initMobileNav();
        initNavbarScroll();
        initContactForm();
        initGallery();
        initAnimations();
        setActiveNavLink();
    }

    // ========================================
    // Mobile Navigation
    // ========================================
    function initMobileNav() {
        var toggle = document.getElementById('mobile-toggle');
        var menu = document.getElementById('nav-menu');

        if (!toggle || !menu) return;

        // Toggle menu on click
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggle.classList.toggle('active');
            menu.classList.toggle('active');
        });

        // Close menu when clicking a link
        var links = menu.getElementsByTagName('a');
        for (var i = 0; i < links.length; i++) {
            links[i].addEventListener('click', function() {
                toggle.classList.remove('active');
                menu.classList.remove('active');
            });
        }

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (menu.classList.contains('active')) {
                if (!menu.contains(e.target) && !toggle.contains(e.target)) {
                    toggle.classList.remove('active');
                    menu.classList.remove('active');
                }
            }
        });

        // Close on resize to desktop
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                toggle.classList.remove('active');
                menu.classList.remove('active');
            }
        });
    }

    // ========================================
    // Navbar Scroll Effect
    // ========================================
    function initNavbarScroll() {
        var navbar = document.getElementById('navbar');
        if (!navbar) return;

        function onScroll() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        window.addEventListener('scroll', onScroll);
        onScroll();
    }

    // ========================================
    // Contact Form
    // ========================================
    function initContactForm() {
        var form = document.getElementById('contact-form');
        if (!form) return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            var btn = form.querySelector('button[type="submit"]');
            var originalText = btn.textContent;
            
            btn.textContent = 'Sending...';
            btn.disabled = true;

            setTimeout(function() {
                btn.textContent = 'Request Sent!';
                btn.style.background = '#22c55e';
                
                setTimeout(function() {
                    form.reset();
                    btn.textContent = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 2000);

                alert('Thank you! We will contact you shortly.');
            }, 1000);
        });
    }

    // ========================================
    // Gallery
    // ========================================
    function initGallery() {
        var items = document.querySelectorAll('.gallery-item');
        var lightbox = document.getElementById('lightbox');
        var lightboxImg = document.getElementById('lightbox-img');
        var closeBtn = document.querySelector('.lightbox-close');
        var filterBtns = document.querySelectorAll('.filter-btn');

        if (items.length > 0 && lightbox && lightboxImg) {
            // Open lightbox
            items.forEach(function(item) {
                item.addEventListener('click', function() {
                    var img = item.querySelector('img');
                    if (img) {
                        lightboxImg.src = img.src;
                        lightboxImg.alt = img.alt;
                        lightbox.classList.add('active');
                    }
                });
            });

            // Close lightbox
            function closeLightbox() {
                lightbox.classList.remove('active');
            }

            if (closeBtn) {
                closeBtn.addEventListener('click', closeLightbox);
            }

            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });

            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    closeLightbox();
                }
            });
        }

        // Filter buttons
        if (filterBtns.length > 0) {
            filterBtns.forEach(function(btn) {
                btn.addEventListener('click', function() {
                    filterBtns.forEach(function(b) { b.classList.remove('active'); });
                    btn.classList.add('active');

                    var filter = btn.dataset.filter;
                    items.forEach(function(item) {
                        if (filter === 'all' || item.dataset.category === filter) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    });
                });
            });
        }
    }

    // ========================================
    // Scroll Animations
    // ========================================
    function initAnimations() {
        if (!('IntersectionObserver' in window)) return;

        var elements = document.querySelectorAll('.service-card, .feature, .review-card, .contact-method, .mv-card, .gallery-item, .service-detail-card');

        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        elements.forEach(function(el, i) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            el.style.transitionDelay = (i * 0.05) + 's';
            observer.observe(el);
        });
    }

    // ========================================
    // Active Nav Link
    // ========================================
    function setActiveNavLink() {
        var path = window.location.pathname;
        var page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
        var links = document.querySelectorAll('.nav-link');

        links.forEach(function(link) {
            var href = link.getAttribute('href');
            if (href === page) {
                link.classList.add('active');
            }
        });
    }

})();
