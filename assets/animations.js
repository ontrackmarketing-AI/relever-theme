/**
 * RELEVER THEME - GSAP ANIMATIONS
 * Premium scroll-triggered animations and micro-interactions
 */

document.addEventListener('DOMContentLoaded', function() {
  // Check if GSAP is loaded
  if (typeof gsap === 'undefined') {
    console.warn('GSAP not loaded, animations disabled');
    return;
  }

  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // Simple fade in without animation for reduced motion users
    document.querySelectorAll('.fade-up, .fade-in, .scale-in, .slide-left, .slide-right').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  /**
   * FADE UP ANIMATIONS
   * Elements with .fade-up class animate in when scrolled into view
   */
  function initFadeUpAnimations() {
    const fadeElements = document.querySelectorAll('.fade-up');

    fadeElements.forEach((element, index) => {
      gsap.fromTo(element,
        {
          y: 60,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          delay: element.style.animationDelay ? parseFloat(element.style.animationDelay) : 0
        }
      );
    });
  }

  /**
   * PARALLAX BACKGROUND
   * Smooth parallax effect on hero backgrounds
   */
  function initParallaxBackgrounds() {
    const parallaxBgs = document.querySelectorAll('[data-parallax-bg]');

    parallaxBgs.forEach(bg => {
      gsap.to(bg, {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: bg.parentElement,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    });
  }

  /**
   * HEADER SCROLL EFFECT
   * Glass morphism effect on scroll
   */
  function initHeaderScroll() {
    const header = document.querySelector('[data-header]');
    if (!header) return;

    let lastScrollY = 0;

    ScrollTrigger.create({
      start: 'top -100',
      onUpdate: (self) => {
        const scrollY = window.scrollY;

        // Add scrolled class
        if (scrollY > 50) {
          header.classList.add('header--scrolled');
        } else {
          header.classList.remove('header--scrolled');
        }

        // Hide/show on scroll direction
        if (scrollY > lastScrollY && scrollY > 200) {
          header.style.transform = 'translateY(-100%)';
        } else {
          header.style.transform = 'translateY(0)';
        }

        lastScrollY = scrollY;
      }
    });
  }

  /**
   * MAGNETIC BUTTONS
   * Buttons that follow cursor slightly
   */
  function initMagneticButtons() {
    const magneticBtns = document.querySelectorAll('.btn--magnetic');

    magneticBtns.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
          x: x * 0.2,
          y: y * 0.2,
          duration: 0.3,
          ease: 'power2.out'
        });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: 'elastic.out(1, 0.5)'
        });
      });
    });
  }

  /**
   * HERO TEXT ANIMATION
   * Staggered reveal of hero text elements
   */
  function initHeroAnimation() {
    const heroText = document.querySelector('[data-hero-text]');
    if (!heroText) return;

    const badge = heroText.querySelector('.hero__badge');
    const title = heroText.querySelector('.hero__title');
    const subtitle = heroText.querySelector('.hero__subtitle');
    const cta = heroText.querySelector('.hero__cta-group');

    const tl = gsap.timeline({ delay: 0.3 });

    if (badge) {
      tl.fromTo(badge,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
      );
    }

    if (title) {
      tl.fromTo(title,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
        '-=0.3'
      );
    }

    if (subtitle) {
      tl.fromTo(subtitle,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      );
    }

    if (cta) {
      tl.fromTo(cta,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        '-=0.3'
      );
    }

    // Product animation
    const heroProduct = document.querySelector('[data-hero-product]');
    if (heroProduct) {
      const productImage = heroProduct.querySelector('.hero__product-image');
      const benefits = heroProduct.querySelectorAll('.hero__benefit');

      gsap.fromTo(productImage,
        { scale: 0.8, opacity: 0, y: 50 },
        { scale: 1, opacity: 1, y: 0, duration: 1, ease: 'power2.out', delay: 0.5 }
      );

      benefits.forEach((benefit, i) => {
        gsap.fromTo(benefit,
          { x: 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            delay: 0.8 + (i * 0.1)
          }
        );
      });
    }
  }

  /**
   * STAGGERED GRID ANIMATIONS
   * For pillars, ingredients, and other grid layouts
   */
  function initStaggeredGrids() {
    const grids = document.querySelectorAll('.three-pillars__grid, .ingredients__grid');

    grids.forEach(grid => {
      const items = grid.children;

      gsap.fromTo(items,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }

  /**
   * TIMELINE PROGRESS ANIMATION
   * Animated progress line for results timeline
   */
  function initTimelineAnimation() {
    const timeline = document.querySelector('[data-results-timeline]');
    if (!timeline) return;

    const progressLine = timeline.querySelector('.results-timeline__line-progress');
    const stages = timeline.querySelectorAll('.results-timeline__stage');

    if (progressLine) {
      gsap.fromTo(progressLine,
        { width: '0%' },
        {
          width: '100%',
          duration: 1.5,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 60%',
            toggleActions: 'play none none none'
          }
        }
      );
    }

    stages.forEach((stage, i) => {
      gsap.fromTo(stage,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 60%',
            toggleActions: 'play none none none'
          },
          delay: 0.3 + (i * 0.2)
        }
      );
    });
  }

  /**
   * COUNTER ANIMATION
   * Animate numbers counting up
   */
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');

    counters.forEach(counter => {
      const target = counter.innerText;
      const isPercentage = target.includes('%');
      const number = parseInt(target.replace(/\D/g, ''));

      gsap.fromTo(counter,
        { innerText: 0 },
        {
          innerText: number,
          duration: 2,
          ease: 'power2.out',
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: counter,
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          onUpdate: function() {
            counter.innerText = Math.round(this.targets()[0].innerText) + (isPercentage ? '%' : '');
          }
        }
      );
    });
  }

  /**
   * SCROLL INDICATOR
   * Smooth scroll on click
   */
  function initScrollIndicator() {
    const scrollIndicator = document.querySelector('[data-scroll-indicator]');
    if (!scrollIndicator) return;

    scrollIndicator.addEventListener('click', () => {
      const hero = document.querySelector('.hero');
      if (!hero) return;

      const nextSection = hero.nextElementSibling;
      if (nextSection) {
        gsap.to(window, {
          scrollTo: { y: nextSection, offsetY: 80 },
          duration: 1,
          ease: 'power2.inOut'
        });
      }
    });
  }

  /**
   * SMOOTH ANCHOR SCROLL
   * Smooth scrolling for anchor links
   */
  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;

        e.preventDefault();

        gsap.to(window, {
          scrollTo: { y: target, offsetY: 100 },
          duration: 1,
          ease: 'power2.inOut'
        });
      });
    });
  }

  /**
   * IMAGE REVEAL
   * Smooth reveal for lazy-loaded images
   */
  function initImageReveals() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    images.forEach(img => {
      img.addEventListener('load', function() {
        gsap.fromTo(this,
          { opacity: 0, scale: 1.05 },
          { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' }
        );
      });
    });
  }

  // Initialize all animations
  initFadeUpAnimations();
  initParallaxBackgrounds();
  initHeaderScroll();
  initMagneticButtons();
  initHeroAnimation();
  initStaggeredGrids();
  initTimelineAnimation();
  initCounters();
  initScrollIndicator();
  initSmoothAnchors();
  initImageReveals();

  // Refresh ScrollTrigger on resize
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);
  });

  console.log('Relever Theme animations initialized');
});
