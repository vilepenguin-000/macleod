/**
 * McLeod Air Inc. — Main JavaScript
 */

document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu toggle
    const toggle = document.getElementById('mobileToggle');
    const mobileNav = document.getElementById('mobileNav');

    if (toggle && mobileNav) {
        toggle.addEventListener('click', function () {
            toggle.classList.toggle('active');
            mobileNav.classList.toggle('open');
            document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
        });
    }

    // Header shadow on scroll
    const header = document.getElementById('siteHeader');
    if (header) {
        window.addEventListener('scroll', function () {
            header.classList.toggle('scrolled', window.scrollY > 10);
        }, { passive: true });
    }

    // Scroll-to-top button
    const scrollBtn = document.getElementById('scrollTop');
    if (scrollBtn) {
        window.addEventListener('scroll', function () {
            scrollBtn.classList.toggle('visible', window.scrollY > 600);
        }, { passive: true });

        scrollBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // FAQ accordion
    document.querySelectorAll('.faq-question').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const item = btn.closest('.faq-item');
            const isActive = item.classList.contains('active');

            item.closest('.faq-list').querySelectorAll('.faq-item').forEach(function (el) {
                el.classList.remove('active');
            });

            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            fetch(contactForm.action, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })
                .then(function (res) { return res.json(); })
                .then(function (result) {
                    if (result.success) {
                        contactForm.innerHTML = '<div class="form-success"><h3>Thank You!</h3><p>We\'ve received your message and will get back to you within 2 business hours during business days.</p><p><a href="tel:+16476224123" class="phone-cta">Need immediate help? Call 647-622-4123</a></p></div>';
                    } else {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                        alert('Something went wrong. Please call us directly at 647-622-4123.');
                    }
                })
                .catch(function () {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    alert('Something went wrong. Please call us directly at 647-622-4123.');
                });
        });
    }
});
