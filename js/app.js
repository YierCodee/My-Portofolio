// ============================================
//  Stitch Portfolio — app.js
//  Interactivity for: /home/ilham/Downloads/portofolio2/
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // ── 1. Mobile Navigation Menu ──────────────────────────────
    const menuBtn     = document.getElementById('menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileMenu  = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    const connectBtnMobile = document.getElementById('connect-btn-mobile');

    const openMobileMenu = () => {
        if (!mobileMenu) return;
        mobileMenu.classList.remove('-translate-y-full');
        mobileMenu.classList.add('translate-y-0');
        document.body.style.overflow = 'hidden';
    };

    const closeMobileMenu = () => {
        if (!mobileMenu) return;
        mobileMenu.classList.remove('translate-y-0');
        mobileMenu.classList.add('-translate-y-full');
        document.body.style.overflow = '';
    };

    if (menuBtn)      menuBtn.addEventListener('click', openMobileMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMobileMenu);
    mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

    // ── 2. Hire Me Modal ───────────────────────────────────────
    const hireMeBtn       = document.getElementById('hireMeBtn');
    const hireModal       = document.getElementById('hireModal');
    const closeModalBtn   = document.getElementById('closeModalBtn');
    const modalInner      = hireModal ? hireModal.querySelector('[data-modal-inner]') : null;

    const openHireModal = () => {
        if (!hireModal) return;
        hireModal.classList.remove('opacity-0', 'pointer-events-none');
        if (modalInner) { 
            modalInner.classList.remove('scale-95'); 
            modalInner.classList.add('scale-100'); 
        }
        document.body.style.overflow = 'hidden';
        // If mobile menu is open, close it
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu && mobileMenu.classList.contains('translate-y-0')) {
            closeMobileMenu();
        }
    };

    const closeHireModal = () => {
        if (!hireModal) return;
        hireModal.classList.add('opacity-0', 'pointer-events-none');
        if (modalInner) { 
            modalInner.classList.remove('scale-100'); 
            modalInner.classList.add('scale-95'); 
        }
        document.body.style.overflow = '';
    };

    if (hireMeBtn)       hireMeBtn.addEventListener('click', openHireModal);
    if (closeModalBtn)    closeModalBtn.addEventListener('click', closeHireModal);
    // Close modal on outside click
    if (hireModal) {
        hireModal.addEventListener('click', (e) => {
            if (e.target === hireModal) {
                closeHireModal();
            }
        });
    }

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeHireModal();
    });

    // ── 3. Smooth Scroll Navigation ───────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ── 4. Scroll-to-Top FAB ──────────────────────────────────
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            const shouldShow = window.scrollY > 300;
            scrollTopBtn.classList.toggle('opacity-0', !shouldShow);
            scrollTopBtn.classList.toggle('pointer-events-none', !shouldShow);
        });
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ── 5. Active Nav Highlight (Scroll Spy) ──────────────────
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    const sections = document.querySelectorAll('section[id]');

    const onScroll = () => {
        let currentId = '';
        sections.forEach(section => {
            const top = section.offsetTop - 100;
            if (window.scrollY >= top) currentId = section.id;
        });

        navLinks.forEach(link => {
            const isActive = link.getAttribute('href') === `#${currentId}`;
            link.classList.toggle('text-primary', isActive);
            link.classList.toggle('border-b-4', isActive);
            link.classList.toggle('border-primary', isActive);
        });
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    // ── 6. Toast Notification ─────────────────────────────────
    const toast        = document.getElementById('toast');
    const toastIcon    = document.getElementById('toast-icon');
    const toastMessage = document.getElementById('toast-message');

    const showToast = (message, type = 'success') => {
        if (!toast) return;
        toastMessage.textContent = message;

        // Colors based on type
        toast.classList.remove('bg-[#fde047]', 'bg-red-500', 'bg-secondary-container');
        if (type === 'success') {
            toast.classList.add('bg-[#fde047]');
            toastIcon.textContent = 'check_circle';
        } else if (type === 'error') {
            toast.classList.add('bg-red-500');
            toastIcon.classList.add('text-white');
            toastMessage.classList.add('text-white');
            toastIcon.textContent = 'error';
        }

        toast.classList.remove('translate-y-20', 'opacity-0', 'pointer-events-none');

        setTimeout(() => {
            toast.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
            toastIcon.classList.remove('text-white');
            toastMessage.classList.remove('text-white');
        }, 4000);
    };

    // ── 7. Contact Form Submission (Web3Forms) ─────────────────
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name    = document.getElementById('name')?.value.trim();
            const email   = document.getElementById('email')?.value.trim();
            const message = document.getElementById('message')?.value.trim();
            const submitBtn = contactForm.querySelector('button[type="submit"]');

            // Validasi
            if (!name || !email || !message) {
                showToast('Harap isi semua kolom form!', 'error');
                return;
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showToast('Format email tidak valid!', 'error');
                return;
            }

            // Loading state
            const originalHTML = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `Mengirim... <span class="material-symbols-outlined text-base">sync</span>`;
            submitBtn.classList.add('opacity-75', 'cursor-not-allowed');

            try {
                const res = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify({
                        access_key: '1d42d3da-30d4-40b8-95ee-c4548321c58a', // Ganti dengan access key kamu
                        name, email, message
                    })
                });
                const result = await res.json();
                if (res.ok) {
                    showToast('Pesan berhasil dikirim! Terima kasih 🎉', 'success');
                    contactForm.reset();
                } else {
                    showToast(result.message || 'Terjadi kesalahan. Coba lagi.', 'error');
                }
            } catch {
                showToast('Gagal terhubung. Periksa koneksi internet.', 'error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalHTML;
                submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
            }
        });
    }

    // ── 8. Sticker Micro-Animation (Hover) ────────────────────
    document.querySelectorAll('.bento-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.querySelectorAll('.sticker').forEach(s => {
                const r = (Math.random() * 24 - 12).toFixed(1);
                s.style.transition = 'transform 0.15s ease-out';
                s.style.transform = `rotate(${r}deg) scale(1.06)`;
            });
        });
        card.addEventListener('mouseleave', () => {
            card.querySelectorAll('.sticker').forEach(s => {
                s.style.transform = '';
            });
        });
    });

    // ── 9. Intersection Observer: Fade-in on Scroll ───────────
    const fadeEls = document.querySelectorAll('.fade-in');
    if (fadeEls.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('opacity-100', 'translate-y-0');
                    entry.target.classList.remove('opacity-0', 'translate-y-8');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        fadeEls.forEach(el => {
            el.classList.add('opacity-0', 'translate-y-8', 'transition-all', 'duration-700');
            observer.observe(el);
        });
    }

    console.log('✅ Stitch Portfolio JS loaded.');
});
