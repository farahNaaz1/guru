/**
 * Main Interaction Script for Guru Bakyesvara Pandiyan Portfolio
 * Handles Navigation, 3D Book Flip Viewer, Lightbox, Forms, and Scroll Interactions.
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Dynamic Year in Footer
    const yearElem = document.getElementById('current-year');
    if (yearElem) {
      yearElem.textContent = new Date().getFullYear();
    }

    // 2. Mobile Menu Navigation
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    const mobileClose = document.getElementById('mobile-menu-close');
    const drawerBackdrop = mobileDrawer ? mobileDrawer.querySelector('.drawer-backdrop') : null;
    const drawerLinks = document.querySelectorAll('.drawer-nav-link');

    function openMobileMenu() {
      if (!mobileDrawer) return;
      mobileDrawer.classList.add('open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
      if (!mobileDrawer) return;
      mobileDrawer.classList.remove('open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    if (mobileToggle) mobileToggle.addEventListener('click', openMobileMenu);
    if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeMobileMenu);

    drawerLinks.forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });

    // Close on Escape Key
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (mobileDrawer && mobileDrawer.classList.contains('open')) {
          closeMobileMenu();
        }
        closeLightbox();
      }
    });

    // 3. Navigation Active State on Scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

    function highlightActiveNav() {
      const scrollY = window.pageYOffset;

      sections.forEach(function (current) {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + sectionId) {
              link.classList.add('active');
            }
          });
        }
      });
    }

    window.addEventListener('scroll', highlightActiveNav, { passive: true });

    // 4. Book 3D Flipper (Front / Back Cover Toggle)
    const bookFlipper = document.getElementById('book-3d-flipper');
    const btnShowFront = document.getElementById('btn-show-front');
    const btnShowBack = document.getElementById('btn-show-back');
    const cardBookFlipBtn = document.getElementById('card-book-flip-btn');

    function showFrontCover() {
      if (!bookFlipper) return;
      bookFlipper.classList.remove('flipped');
      if (btnShowFront) btnShowFront.classList.add('active');
      if (btnShowBack) btnShowBack.classList.remove('active');
    }

    function showBackCover() {
      if (!bookFlipper) return;
      bookFlipper.classList.add('flipped');
      if (btnShowBack) btnShowBack.classList.add('active');
      if (btnShowFront) btnShowFront.classList.remove('active');
    }

    if (btnShowFront) btnShowFront.addEventListener('click', showFrontCover);
    if (btnShowBack) btnShowBack.addEventListener('click', showBackCover);

    // Card 3 Bento Action: Jump to book and show details
    if (cardBookFlipBtn) {
      cardBookFlipBtn.addEventListener('click', function (e) {
        e.preventDefault();
        const bookSection = document.getElementById('book');
        if (bookSection) {
          bookSection.scrollIntoView({ behavior: 'smooth' });
          setTimeout(function () {
            showBackCover();
          }, 600);
        }
      });
    }

    // 5. High-Resolution Cover Lightbox Modal
    const lightboxModal = document.getElementById('book-lightbox-modal');
    const btnZoomLightbox = document.getElementById('btn-zoom-lightbox');
    const lightboxClose = document.getElementById('lightbox-close-btn');
    const lightboxBackdrop = document.getElementById('lightbox-backdrop');
    const lightboxImg = document.getElementById('lightbox-active-img');
    const lbShowFront = document.getElementById('lb-show-front');
    const lbShowBack = document.getElementById('lb-show-back');

    const frontCoverSrc = 'assets/images/book-cover-front.jpg';
    const backCoverSrc = 'assets/images/book-cover-back.jpg';

    function openLightbox(showBack) {
      if (!lightboxModal || !lightboxImg) return;
      lightboxModal.classList.add('open');
      lightboxModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      if (showBack) {
        lightboxImg.src = backCoverSrc;
        lightboxImg.alt = 'Back Cover: 600 Seconds of Zugzwang';
        if (lbShowBack) lbShowBack.classList.add('active');
        if (lbShowFront) lbShowFront.classList.remove('active');
      } else {
        lightboxImg.src = frontCoverSrc;
        lightboxImg.alt = 'Front Cover: 600 Seconds of Zugzwang';
        if (lbShowFront) lbShowFront.classList.add('active');
        if (lbShowBack) lbShowBack.classList.remove('active');
      }
    }

    function closeLightbox() {
      if (!lightboxModal) return;
      lightboxModal.classList.remove('open');
      lightboxModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (btnZoomLightbox) {
      btnZoomLightbox.addEventListener('click', function () {
        const isFlipped = bookFlipper && bookFlipper.classList.contains('flipped');
        openLightbox(isFlipped);
      });
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

    if (lbShowFront) {
      lbShowFront.addEventListener('click', function () {
        if (lightboxImg) lightboxImg.src = frontCoverSrc;
        lbShowFront.classList.add('active');
        if (lbShowBack) lbShowBack.classList.remove('active');
      });
    }

    if (lbShowBack) {
      lbShowBack.addEventListener('click', function () {
        if (lightboxImg) lightboxImg.src = backCoverSrc;
        lbShowBack.classList.add('active');
        if (lbShowFront) lbShowFront.classList.remove('active');
      });
    }

    // 6. Pre-Order CTA interaction
    const btnPreorderInquire = document.getElementById('btn-preorder-inquire');
    if (btnPreorderInquire) {
      btnPreorderInquire.addEventListener('click', function (e) {
        e.preventDefault();
        const contactSection = document.getElementById('connect');
        const subjectSelect = document.getElementById('form-subject');
        const messageTextarea = document.getElementById('form-message');

        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
        if (subjectSelect) {
          subjectSelect.value = 'book';
        }
        if (messageTextarea) {
          messageTextarea.focus();
          messageTextarea.placeholder = 'Please let me know how I can secure a copy of 600 Seconds of Zugzwang upon publication...';
        }
      });
    }

    // 7. Contact Form Handling
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    const formSubmitBtn = document.getElementById('form-submit-btn');

    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('form-name').value.trim();
        const email = document.getElementById('form-email').value.trim();
        const subject = document.getElementById('form-subject').value;
        const message = document.getElementById('form-message').value.trim();

        if (!name || !email || !message) {
          if (formFeedback) {
            formFeedback.className = 'form-feedback-msg error';
            formFeedback.textContent = 'Please complete all required fields.';
            formFeedback.style.display = 'block';
          }
          return;
        }

        // Processing animation state
        if (formSubmitBtn) {
          formSubmitBtn.disabled = true;
          formSubmitBtn.innerHTML = '<span>Sending Dispatch...</span>';
        }

        setTimeout(function () {
          if (formFeedback) {
            formFeedback.className = 'form-feedback-msg success';
            formFeedback.innerHTML = '<strong>Inquiry Received.</strong> Thank you, ' + escapeHtml(name) + '. Your communication regarding <em>' + escapeHtml(subject || 'your inquiry') + '</em> has been dispatched. Guru Bakyesvara Pandiyan and team will respond shortly.';
            formFeedback.style.display = 'block';
          }

          contactForm.reset();

          if (formSubmitBtn) {
            formSubmitBtn.disabled = false;
            formSubmitBtn.innerHTML = '<span>Message Dispatched</span>';
            setTimeout(function () {
              formSubmitBtn.innerHTML = '<span>Send Message</span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>';
            }, 3000);
          }
        }, 700);
      });
    }

    function escapeHtml(string) {
      const div = document.createElement('div');
      div.textContent = string;
      return div.innerHTML;
    }

    // 8. Card 5: Interactive Intellectual Lenses Display
    const interestTags = document.querySelectorAll('.interest-tag');
    const lensActiveTitle = document.getElementById('lens-active-title');
    const lensActiveDesc = document.getElementById('lens-active-desc');

    if (interestTags.length > 0 && lensActiveTitle && lensActiveDesc) {
      interestTags.forEach(function (tag) {
        function activateLens() {
          interestTags.forEach(function (t) { t.classList.remove('active'); });
          tag.classList.add('active');
          const lensName = tag.getAttribute('data-lens') || tag.querySelector('.tag-name').textContent.trim();
          const lensDesc = tag.getAttribute('data-desc') || '';
          lensActiveTitle.textContent = 'Active Lens: ' + lensName;
          lensActiveDesc.textContent = lensDesc;
        }

        tag.addEventListener('mouseenter', activateLens);
        tag.addEventListener('click', activateLens);
        tag.addEventListener('focus', activateLens);
      });
    }

    // 9. Back to Top Button
    const backToTopBtn = document.getElementById('btn-back-to-top');
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }

    // 9. Smooth Scroll for all in-page links
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#' || targetId === '') return;

        const targetElem = document.querySelector(targetId);
        if (targetElem) {
          e.preventDefault();
          targetElem.scrollIntoView({
            behavior: 'smooth'
          });
          // Update URL without jump
          if (history.pushState) {
            history.pushState(null, null, targetId);
          }
        }
      });
    });
  });
})();
