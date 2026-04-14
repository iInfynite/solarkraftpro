document.addEventListener('DOMContentLoaded', () => {
    // Loader
    const loader = document.getElementById('loader');
    setTimeout(() => {
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }
    }, 1500);

    // Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu = document.querySelector('.close-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMenu() {
        if (mobileMenu) {
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        }
    }

    if (hamburger) hamburger.addEventListener('click', toggleMenu);
    if (closeMenu) closeMenu.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (mobileMenu && mobileMenu.classList.contains('active') &&
            !mobileMenu.contains(e.target) &&
            !hamburger.contains(e.target)) {
            toggleMenu();
        }
    });

    // Modals (Impressum & Privacy)
    const modalImpressum = document.getElementById('modal-impressum');
    const modalPrivacy = document.getElementById('modal-privacy');

    // Open Buttons
    const openImpressum = document.getElementById('open-impressum');
    const openPrivacy = document.getElementById('open-privacy');
    const floatImpressum = document.getElementById('float-impressum');
    const floatPrivacy = document.getElementById('float-privacy');

    // Close Buttons
    const closeModals = document.querySelectorAll('.close-modal');

    function openModal(modal) {
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    function closeModal(modal) {
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    }

    // Event Listeners for Open
    if (openImpressum) openImpressum.addEventListener('click', (e) => { e.preventDefault(); openModal(modalImpressum); });
    if (openPrivacy) openPrivacy.addEventListener('click', (e) => { e.preventDefault(); openModal(modalPrivacy); });
    if (floatImpressum) floatImpressum.addEventListener('click', () => openModal(modalImpressum));
    if (floatPrivacy) floatPrivacy.addEventListener('click', () => openModal(modalPrivacy));

    // Event Listeners for Close
    closeModals.forEach(btn => {
        btn.addEventListener('click', () => {
            closeModal(modalImpressum);
            closeModal(modalPrivacy);
        });
    });

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modalImpressum) closeModal(modalImpressum);
        if (e.target === modalPrivacy) closeModal(modalPrivacy);
    });

    // Cookie Banner
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptCookies = document.getElementById('accept-cookies');
    const rejectCookies = document.getElementById('reject-cookies');

    if (cookieBanner && !localStorage.getItem('cookiesAccepted')) {
        setTimeout(() => {
            cookieBanner.style.display = 'block';
        }, 2000);
    }

    if (acceptCookies) {
        acceptCookies.addEventListener('click', () => {
            localStorage.setItem('cookiesAccepted', 'true');
            if (cookieBanner) cookieBanner.style.display = 'none';
        });
    }

    if (rejectCookies) {
        rejectCookies.addEventListener('click', () => {
            localStorage.setItem('cookiesAccepted', 'false');
            if (cookieBanner) cookieBanner.style.display = 'none';
        });
    }

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
