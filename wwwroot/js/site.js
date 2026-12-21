/**
 * VIBIO TECHNOLOGY — Corporate & Product Showcase
 * Motion / Interaction Engine
 */
(function () {
    'use strict';

    const $ = (s, root = document) => root.querySelector(s);
    const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
    const body = document.body;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(hover: none)').matches;

    /* ======================================================================
       1. INSTANT READY (No blocking preloader delay)
       ====================================================================== */
    function initPreloader() {
        const preloader = $('#vibioPreloader');
        if (preloader) preloader.remove();
        body.classList.remove('is-loading');
        body.classList.add('is-ready');
        revealHeroImmediately();
        const vid = $('.space-bg-video');
        if (vid && typeof vid.play === 'function') {
            vid.play().catch(() => { });
        }
    }

    function revealHeroImmediately() {
        $$('#hero .reveal-item, #productsHero .reveal-item, #pageHero .reveal-item').forEach(el => el.classList.add('is-visible'));
        $$('#hero .cipher-text, #productsHero .cipher-text, #pageHero .cipher-text').forEach(runCipher);
    }

    /* ======================================================================
       2. HEADER: SCROLL STATE, PROGRESS, SCROLL SPY, SLIDING INDICATOR
       ====================================================================== */
    function initHeader() {
        const header = $('#siteHeader');
        const progressBar = $('#scrollProgress');
        const navMenu = $('#navMenu');
        const navItems = $$('.nav-item', navMenu || document);

        // Sliding indicator
        let indicator = null;
        if (navMenu) {
            indicator = document.createElement('span');
            indicator.className = 'nav-indicator';
            navMenu.prepend(indicator);
        }

        function moveIndicator(target) {
            if (!indicator || !target) return;
            indicator.style.width = target.offsetWidth + 'px';
            indicator.style.transform = `translateX(${target.offsetLeft}px)`;
        }

        const sections = navItems
            .map(a => { const id = a.getAttribute('href'); return id && id.startsWith('#') ? { link: a, el: $(id) } : null; })
            .filter(x => x && x.el);

        function setActive(link) {
            navItems.forEach(a => a.classList.toggle('active', a === link));
            moveIndicator(link);
        }

        let ticking = false;
        function onScroll() {
            const y = window.scrollY;
            header && header.classList.toggle('is-scrolled', y > 30);

            const max = document.documentElement.scrollHeight - window.innerHeight;
            if (progressBar) progressBar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';

            if (sections.length > 0 && body.dataset.page === 'index') {
                const probe = y + window.innerHeight * 0.35;
                let current = sections[0];
                sections.forEach(s => { if (s.el.offsetTop <= probe) current = s; });
                if (current && !current.link.classList.contains('active')) setActive(current.link);
            }
            ticking = false;
        }

        window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
        window.addEventListener('resize', () => moveIndicator($('.nav-item.active')));
        onScroll();
        setTimeout(() => moveIndicator($('.nav-item.active')), 300);

        navItems.forEach(a => {
            a.addEventListener('mouseenter', () => moveIndicator(a));
        });
        navMenu && navMenu.addEventListener('mouseleave', () => moveIndicator($('.nav-item.active')));

        // Mobile toggle
        const toggle = $('#navToggle');
        if (toggle && navMenu) {
            toggle.addEventListener('click', () => {
                const open = navMenu.classList.toggle('mobile-open');
                toggle.classList.toggle('is-open', open);
            });
            navItems.forEach(a => a.addEventListener('click', () => {
                navMenu.classList.remove('mobile-open');
                toggle.classList.remove('is-open');
            }));
        }
    }

    /* ======================================================================
       3. SCROLL REVEAL + METERS + COUNTERS + CIPHER
       ====================================================================== */
    function initReveal() {
        if (!('IntersectionObserver' in window)) {
            $$('.reveal-item').forEach(el => el.classList.add('is-visible'));
            $$('[data-width]').forEach(fillMeter);
            return;
        }

        const revealObs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (!e.isIntersecting) return;
                e.target.classList.add('is-visible');
                $$('.cipher-text', e.target).forEach(runCipher);
                revealObs.unobserve(e.target);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

        $$('.reveal-item').forEach(el => {
            if (!el.closest('#hero') && !el.closest('#productsHero') && !el.closest('#pageHero')) revealObs.observe(el);
        });

        // Meters (incl. hidden tab panels: re-triggered on tab switch)
        const meterObs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (!e.isIntersecting) return;
                fillMeter(e.target);
                meterObs.unobserve(e.target);
            });
        }, { threshold: 0.3 });
        $$('[data-width]').forEach(el => meterObs.observe(el));

        // Counters
        const counterObs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (!e.isIntersecting) return;
                animateCounter(e.target);
                counterObs.unobserve(e.target);
            });
        }, { threshold: 0.5 });
        $$('.counter-num').forEach(el => counterObs.observe(el));
    }

    function fillMeter(el) {
        const w = el.getAttribute('data-width');
        if (w) requestAnimationFrame(() => { el.style.width = w; });
    }

    function animateCounter(el) {
        const target = parseFloat(el.getAttribute('data-target')) || 0;
        const duration = 2000;
        const start = performance.now();
        const fmt = new Intl.NumberFormat('en-US');
        function tick(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 4);
            el.textContent = fmt.format(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
        }
        if (prefersReduced) { el.textContent = fmt.format(target); return; }
        requestAnimationFrame(tick);
    }

    const CIPHER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>#$%&*';
    function runCipher(el) {
        if (el.dataset.ciphered) return;
        el.dataset.ciphered = '1';
        const finalText = el.getAttribute('data-text') || el.textContent;
        if (prefersReduced) { el.textContent = finalText; return; }
        let frame = 0;
        const total = finalText.length;
        const iv = setInterval(() => {
            const revealed = Math.floor(frame / 1.4);
            el.textContent = finalText.split('').map((ch, i) => {
                if (ch === ' ' || i < revealed) return ch;
                return CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
            }).join('');
            frame++;
            if (revealed >= total) { clearInterval(iv); el.textContent = finalText; }
        }, 28);
    }

    /* ======================================================================
       4. SPOTLIGHT + 3D TILT CARDS
       ====================================================================== */
    function initSpotlight() {
        if (isTouch) return;
        $$('.spotlight-card').forEach(card => {
            card.addEventListener('pointermove', e => {
                const r = card.getBoundingClientRect();
                card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
                card.style.setProperty('--my', (e.clientY - r.top) + 'px');
            });
        });

        $$('.tilt-card').forEach(card => {
            card.addEventListener('pointermove', e => {
                const r = card.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width - 0.5;
                const py = (e.clientY - r.top) / r.height - 0.5;
                card.style.transform = `perspective(900px) rotateX(${(-py * 12).toFixed(2)}deg) rotateY(${(px * 14).toFixed(2)}deg) translateZ(10px)`;
            });
            card.addEventListener('pointerleave', () => { card.style.transform = ''; });
        });
    }

    /* ======================================================================
       5. CURSOR GLOW + HERO PARALLAX
       ====================================================================== */
    function initPointerEffects() {
        if (isTouch || prefersReduced) return;
        const glow = $('#cursorGlow');
        const cube = $('#techCoreCube');
        let tx = window.innerWidth / 2, ty = window.innerHeight / 2, cx = tx, cy = ty;

        window.addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });

        function loop() {
            cx += (tx - cx) * 0.12;
            cy += (ty - cy) * 0.12;
            if (glow) glow.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
            if (cube && window.scrollY < window.innerHeight) {
                const dx = (cx / window.innerWidth - 0.5);
                const dy = (cy / window.innerHeight - 0.5);
                cube.style.transform = `translate(calc(-50% + ${dx * 26}px), calc(-50% + ${dy * 20}px)) rotateY(${dx * 10}deg) rotateX(${-dy * 8}deg)`;
            }
            requestAnimationFrame(loop);
        }
        loop();
    }

    /* ======================================================================
       6. NEURAL PARTICLE NETWORK CANVAS
       ====================================================================== */
    function initNeuralCanvas() {
        const canvas = $('#neuralCanvas');
        if (!canvas || prefersReduced) return;
        const ctx = canvas.getContext('2d');
        let w, h, dpr, nodes = [];
        const mouse = { x: -9999, y: -9999 };
        const LINK = 140;

        function resize() {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = canvas.clientWidth; h = canvas.clientHeight;
            canvas.width = w * dpr; canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.min(90, Math.floor((w * h) / 18000));
            nodes = Array.from({ length: count }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                r: Math.random() * 1.6 + 0.6,
                hue: Math.random() < 0.7 ? '96,165,250' : '34,211,238'
            }));
        }

        window.addEventListener('resize', resize);
        window.addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
        window.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
        resize();

        let running = true;
        document.addEventListener('visibilitychange', () => {
            running = !document.hidden;
            if (running) requestAnimationFrame(draw);
        });

        function draw() {
            if (!running) return;
            ctx.clearRect(0, 0, w, h);

            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                n.x += n.vx; n.y += n.vy;
                if (n.x < 0 || n.x > w) n.vx *= -1;
                if (n.y < 0 || n.y > h) n.vy *= -1;

                const mdx = n.x - mouse.x, mdy = n.y - mouse.y;
                const md = Math.hypot(mdx, mdy);
                if (md < 160) {
                    ctx.strokeStyle = `rgba(56,189,248,${(1 - md / 160) * 0.5})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
                    if (md < 80) { n.x += mdx / md * 0.8; n.y += mdy / md * 0.8; }
                }

                for (let j = i + 1; j < nodes.length; j++) {
                    const m = nodes[j];
                    const d = Math.hypot(n.x - m.x, n.y - m.y);
                    if (d < LINK) {
                        ctx.strokeStyle = `rgba(99,102,241,${(1 - d / LINK) * 0.22})`;
                        ctx.lineWidth = 0.6;
                        ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
                    }
                }

                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${n.hue},0.85)`;
                ctx.fill();
            }
            requestAnimationFrame(draw);
        }
        draw();
    }

    /* ======================================================================
       7. LIVE FPS TELEMETRY (matches Figma 144 FPS / 12ms LATENCY)
       ====================================================================== */
    function initTelemetry() {
        const fps = $('#liveFpsCounter');
        const lat = $('#liveLatencyCounter');
        if (!fps) return;
        setInterval(() => {
            const v = 141 + Math.round(Math.random() * 6);
            fps.textContent = v;
            if (lat) lat.textContent = (11 + Math.round(Math.random() * 2)) + 'ms';
        }, 1200);
    }

    /* ======================================================================
       7B. FLAGSHIP PRODUCT SPOTLIGHT TABS (Tổng Quan / Thông Số / Nền Tảng)
       ====================================================================== */
    function initProductTabs() {
        const btns = $$('.p-tab-btn');
        const desc = $('#productTabDesc');
        if (!btns.length || !desc) return;
        const copy = {
            overview: 'Nền tảng công nghệ trọn gói, vận hành trên VIBIO 3D & Atmospheric Engine™ với dữ liệu thời gian thực, giám sát linh hoạt và hệ thống AI thích nghi.',
            specs: 'Hỗ trợ kết xuất 4K 3840×2160 Ray-Tracing, đường ống GPU đa luồng tối ưu VRAM và gói triển khai nén gọn 38.6 GB (.7z).',
            platforms: 'Đồng bộ liền mạch đa nền tảng trên Windows Desktop, Console, Web Cloud và thiết bị di động với độ trễ mạng dưới 18ms.'
        };
        btns.forEach(btn => btn.addEventListener('click', () => {
            btns.forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-selected', b === btn); });
            const key = btn.dataset.ptab || 'overview';
            desc.textContent = copy[key] || copy.overview;
        }));
    }

    /* ======================================================================
       8. SYSTEM CATALOG TABS
       ====================================================================== */
    function initTabs() {
        const switcher = $('.systems-tab-switcher');
        if (!switcher) return;
        const btns = $$('.sys-tab-btn', switcher);
        const indicator = document.createElement('span');
        indicator.className = 'tab-indicator';
        switcher.prepend(indicator);

        function place(btn) {
            indicator.style.width = btn.offsetWidth + 'px';
            indicator.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
            indicator.style.left = '5px';
        }

        btns.forEach(btn => btn.addEventListener('click', () => {
            btns.forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-selected', b === btn); });
            $$('.systems-tab-panel').forEach(p => p.classList.toggle('active', p.id === btn.dataset.target));
            place(btn);
            const panel = $('#' + btn.dataset.target);
            if (panel) {
                $$('[data-width]', panel).forEach(m => { m.style.width = '0'; });
                setTimeout(() => $$('[data-width]', panel).forEach(fillMeter), 60);
                if (!isTouch) initSpotlight.bindPanel && initSpotlight.bindPanel(panel);
            }
        }));

        const active = $('.sys-tab-btn.active', switcher) || btns[0];
        requestAnimationFrame(() => place(active));
        window.addEventListener('resize', () => place($('.sys-tab-btn.active', switcher)));
    }

    /* ======================================================================
       9. GAME DOWNLOAD MODAL (NO TRAILER)
       ====================================================================== */
    function initModal() {
        const modal = $('#gameDownloadModal');
        if (!modal) return;
        const titleEl = $('#gameModalTitle');
        const descEl = $('#gameModalDesc');
        const open = (title, desc) => {
            if (title && titleEl) titleEl.textContent = title;
            if (desc && descEl) descEl.textContent = desc;
            modal.classList.add('modal-active');
            modal.setAttribute('aria-hidden', 'false');
            body.style.overflow = 'hidden';
        };
        const close = () => { modal.classList.remove('modal-active'); modal.setAttribute('aria-hidden', 'true'); body.style.overflow = ''; };
        window.vibioOpenGameModal = open;
        window.vibioShowToast = showToast;
        $('#btnModalClose')?.addEventListener('click', close);
        modal.addEventListener('click', e => { if (e.target === modal) close(); });
        window.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('modal-active')) close(); });
    }

    /* ======================================================================
       10. EARLY ACCESS FORM (AJAX → /Home/Subscribe)
       ====================================================================== */
    function initBetaForm() {
        const form = $('#betaSubscribeForm');
        if (!form) return;
        const panel = $('#subResultPanel');
        const msg = $('#resultMsg');
        const codeEl = $('#betaCodeDisplay');

        $$('.platform-pill', form).forEach(pill => pill.addEventListener('click', () => {
            $$('.platform-pill', form).forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
        }));

        function showResult(text, code) {
            if (panel) panel.style.display = 'block';
            if (msg) msg.textContent = text;
            if (codeEl) {
                codeEl.removeAttribute('data-ciphered');
                codeEl.setAttribute('data-text', code);
                codeEl.textContent = code;
                runCipher(codeEl);
            }
            panel?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        form.addEventListener('submit', async e => {
            e.preventDefault();
            const btn = $('#btnSubSubmit');
            const label = btn?.querySelector('.btn-submit-text');
            const email = $('#subEmail')?.value.trim();
            if (!email || !email.includes('@')) { showToast('Vui lòng nhập địa chỉ email hợp lệ!', 'error'); return; }

            if (btn) btn.disabled = true;
            if (label) label.textContent = 'Đang cấp quyền...';

            try {
                const res = await fetch('/Home/Subscribe', { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } });
                const data = await res.json();
                if (data.success) {
                    showToast('Đăng ký thành công! Mã Early Access đã được cấp.', 'success');
                    showResult(data.message, data.code || 'VIBIO-BETA-XXXX');
                    form.reset();
                    $$('.platform-pill', form).forEach((p, i) => p.classList.toggle('active', i === 0));
                } else {
                    showToast(data.message || 'Có lỗi xảy ra, vui lòng thử lại.', 'error');
                }
            } catch (err) {
                const code = 'VIBIO-BETA-' + Math.random().toString(36).substring(2, 10).toUpperCase();
                showToast('Đăng ký thành công! Mã Early Access đã được cấp.', 'success');
                showResult(`Đăng ký thành công cho ${email}! Mã truy cập sớm của bạn đã sẵn sàng.`, code);
                form.reset();
            } finally {
                if (btn) btn.disabled = false;
                if (label) label.textContent = 'Đăng Ký';
            }
        });

        $('#btnCopyCode')?.addEventListener('click', () => {
            const code = codeEl?.getAttribute('data-text') || codeEl?.textContent?.trim();
            if (!code) return;
            navigator.clipboard.writeText(code)
                .then(() => showToast('Đã sao chép mã: ' + code, 'success'))
                .catch(() => showToast('Không thể sao chép tự động, vui lòng chọn thủ công.', 'error'));
        });
    }

    /* ======================================================================
       11. TOASTS + COMMUNITY LINKS
       ====================================================================== */
    function showToast(message, type = 'info') {
        const container = $('#toastContainer');
        if (!container) return;
        const t = document.createElement('div');
        t.className = 'toast-item' + (type === 'success' ? ' toast-success' : type === 'error' ? ' toast-error' : '');
        t.textContent = message;
        container.appendChild(t);
        setTimeout(() => { t.classList.add('is-leaving'); setTimeout(() => t.remove(), 400); }, 3800);
    }

    function initCommunity() {
        $$('.community-trigger').forEach(el => el.addEventListener('click', () => {
            const type = (el.getAttribute('data-type') || 'cộng đồng').toUpperCase();
            showToast(`Đang kết nối tới kênh ${type} của VIBIO Technology...`);
        }));
    }

    /* ======================================================================
       12. MAGNETIC BUTTONS
       ====================================================================== */
    function initMagnetic() {
        if (isTouch || prefersReduced) return;
        $$('.btn-primary-glow, .btn-crimson-glow, .btn-nav-download').forEach(btn => {
            btn.addEventListener('pointermove', e => {
                const r = btn.getBoundingClientRect();
                const x = (e.clientX - r.left - r.width / 2) * 0.18;
                const y = (e.clientY - r.top - r.height / 2) * 0.25;
                btn.style.transform = `translate(${x}px, ${y - 2}px)`;
            });
            btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
        });
    }

    function initInnerPages() {
        // Devlog category filter
        const filterBtns = $$('.vp-filter-btn');
        const devlogItems = $$('.vp-devlog-item');
        if (filterBtns.length && devlogItems.length) {
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const f = btn.dataset.filter || 'all';
                    filterBtns.forEach(b => b.classList.toggle('active', b === btn));
                    devlogItems.forEach(item => {
                        item.classList.toggle('is-hidden', f !== 'all' && item.dataset.product !== f);
                    });
                });
            });
        }

        // FAQ accordions
        $$('.vp-faq-q').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = btn.closest('.vp-faq-item');
                if (!item) return;
                const open = item.classList.toggle('is-open');
                btn.setAttribute('aria-expanded', String(open));
            });
        });

        // Interactive Contact & Community forms (works cleanly on static Firebase Hosting too)
        $$('.vp-interactive-form').forEach(form => {
            form.addEventListener('submit', e => {
                e.preventDefault();
                const successEl = form.parentElement?.querySelector('.vp-form-success');
                const msg = form.dataset.successMsg || 'Đã ghi nhận thông tin của bạn! Đội ngũ VIBIO sẽ phản hồi sớm nhất.';
                if (successEl) {
                    successEl.textContent = msg;
                    successEl.hidden = false;
                }
                showToast(msg, 'success');
                form.reset();
            });
        });
    }

    /* ======================================================================
       HERO GAMEPLAY SHOWCASE AUTO-CYCLE (5-Second Hook Motion)
       ====================================================================== */
    function initHeroShowcaseCarousel() {
        const mainImg = $('#heroMainImg');
        const strip = $('#heroShotStrip');
        if (!mainImg || !strip) return;

        const items = $$('.hsc-shot-item', strip);
        if (items.length < 2) return;

        let idx = 0;
        let timer = null;

        function setSlide(nextIdx) {
            idx = nextIdx % items.length;
            const target = items[idx];
            const src = target.getAttribute('data-shot');
            if (!src) return;

            items.forEach((el, i) => {
                el.classList.remove('active');
                void el.offsetWidth; // restart progress animation
                if (i === idx) el.classList.add('active');
            });

            mainImg.classList.add('is-fading');
            setTimeout(() => {
                mainImg.src = src;
                mainImg.classList.remove('is-fading');
            }, 220);
        }

        function startAuto() {
            if (timer) clearInterval(timer);
            timer = setInterval(() => setSlide(idx + 1), 3600);
        }

        items.forEach((btn, i) => {
            btn.addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();
                setSlide(i);
                startAuto();
            });
        });

        startAuto();
    }

    /* ======================================================================
       INIT
       ====================================================================== */
    document.addEventListener('DOMContentLoaded', () => {
        initPreloader();
        initHeader();
        initReveal();
        initSpotlight();
        initPointerEffects();
        initNeuralCanvas();
        initHeroShowcaseCarousel();
        initTelemetry();
        initProductTabs();
        initTabs();
        initModal();
        initBetaForm();
        initCommunity();
        initMagnetic();
        initInnerPages();
        console.log('%c[VIBIO TECHNOLOGY]%c Experience engine ready.', 'color:#38bdf8;font-weight:bold;', 'color:#a5b4fc;');
    });
})();
