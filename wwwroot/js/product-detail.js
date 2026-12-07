/**
 * VIBIO GAME STUDIO — Product Detail Screenshot Gallery & Lightbox
 */
(function () {
    'use strict';

    const $ = (s, root = document) => root.querySelector(s);
    const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));

    document.addEventListener('DOMContentLoaded', () => {
        const mainImg = $('#pdMainImage');
        const thumbs = $$('.pd-thumb-item');
        const counter = $('#pdShotCounter');
        const prevBtn = $('#pdPrevBtn');
        const nextBtn = $('#pdNextBtn');
        const zoomBtn = $('#pdZoomBtn');
        const lightbox = $('#pdLightbox');
        const lbImg = $('#pdLbImg');
        const lbClose = $('#pdLbClose');
        const lbPrev = $('#pdLbPrev');
        const lbNext = $('#pdLbNext');

        if (!mainImg || thumbs.length === 0) return;

        const sources = thumbs.map(t => t.dataset.src).filter(Boolean);
        let current = 0;

        function setSlide(idx) {
            current = (idx + sources.length) % sources.length;
            const src = sources[current];
            mainImg.style.opacity = '0.35';
            setTimeout(() => {
                mainImg.src = src;
                mainImg.style.opacity = '1';
            }, 90);
            if (lbImg && lightbox?.classList.contains('is-open')) {
                lbImg.src = src;
            }
            thumbs.forEach((t, i) => t.classList.toggle('active', i === current));
            if (counter) {
                counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(sources.length).padStart(2, '0')}`;
            }
        }

        function openLightbox() {
            if (!lightbox || !lbImg) return;
            lbImg.src = sources[current];
            lightbox.classList.add('is-open');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            if (!lightbox) return;
            lightbox.classList.remove('is-open');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }

        thumbs.forEach(t => {
            t.addEventListener('click', () => setSlide(parseInt(t.dataset.index, 10) || 0));
        });

        prevBtn?.addEventListener('click', () => setSlide(current - 1));
        nextBtn?.addEventListener('click', () => setSlide(current + 1));
        zoomBtn?.addEventListener('click', openLightbox);
        mainImg.addEventListener('click', openLightbox);
        lbClose?.addEventListener('click', closeLightbox);
        lbPrev?.addEventListener('click', () => setSlide(current - 1));
        lbNext?.addEventListener('click', () => setSlide(current + 1));
        lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

        window.addEventListener('keydown', e => {
            if (e.key === 'Escape' && lightbox?.classList.contains('is-open')) closeLightbox();
            if (e.key === 'ArrowLeft') setSlide(current - 1);
            if (e.key === 'ArrowRight') setSlide(current + 1);
        });

        // Reflect unlocked 20K Premium Combo state (0đ Free on MS Store) on Product Detail pages
        try {
            const raw = localStorage.getItem('vibio_premium_combo_v1');
            const saved = raw ? JSON.parse(raw) : null;
            if (saved && saved.licenseKey) {
                const priceVal = $('.pd-price-value');
                const priceBadge = $('.pd-price-badge');
                const buyBtnSpan = $('.pd-btn-msstore span');
                if (priceVal) priceVal.textContent = '0 ₫ (Premium)';
                if (priceBadge) priceBadge.textContent = 'ĐÃ MỞ KHÓA COMBO 20K';
                if (buyBtnSpan) buyBtnSpan.textContent = 'Tải Miễn Phí Trên Microsoft Store';
            }
        } catch { }
    });
})();

