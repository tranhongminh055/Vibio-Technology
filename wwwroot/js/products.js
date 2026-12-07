/**
 * VIBIO GAME STUDIO — Game Catalog Interactive Engine
 * Search (⌘K), Genre Filter, Sort, Grid/List View, Favorites & Download Modal (No Trailer)
 */
(function () {
    'use strict';

    const $ = (s, root = document) => root.querySelector(s);
    const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));

    function notify(msg, type = 'info') {
        if (typeof window.vibioShowToast === 'function') {
            window.vibioShowToast(msg, type);
        }
    }

    function openGameModal(title, desc) {
        if (typeof window.vibioOpenGameModal === 'function') {
            window.vibioOpenGameModal(title, desc);
        }
    }

    function initCatalogFilter() {
        const grid = $('#productCatalogGrid');
        if (!grid) return;

        const cards = $$('.pc-card', grid);
        const totalCount = String(cards.length).padStart(2, '0');
        const pills = $$('.ph-filter-pill');
        const searchInput = $('#productSearchInput');
        const clearBtn = $('#productSearchClear');
        const countDisplay = $('#catalogCountDisplay');
        const emptyState = $('#catalogEmptyState');
        const resetBtn = $('#catalogResetBtn');
        const sortDropdown = $('#phSortDropdown');
        const sortBtn = $('#phSortBtn');
        const sortLabel = $('#phSortLabel');
        const sortOptions = $$('.ph-sort-option');
        const viewBtns = $$('.ph-view-btn');

        let activeFilter = 'all';
        let activeSort = 'newest';
        let query = '';

        function normalize(str) {
            return (str || '')
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '');
        }

        function applyFilterAndSort() {
            const q = normalize(query.trim());
            const visible = [];

            cards.forEach(card => {
                const cat = card.dataset.category || '';
                const haystack = normalize(
                    (card.dataset.name || '') + ' ' +
                    (card.dataset.keywords || '') + ' ' +
                    (card.textContent || '')
                );
                const matchesCat = activeFilter === 'all' || cat === activeFilter;
                const matchesQuery = !q || haystack.includes(q);
                const show = matchesCat && matchesQuery;
                card.classList.toggle('is-hidden', !show);
                if (show) visible.push(card);
            });

            const sorted = [...cards].sort((a, b) => {
                if (activeSort === 'rating') {
                    return (parseFloat(b.dataset.rating) || 0) - (parseFloat(a.dataset.rating) || 0);
                }
                if (activeSort === 'name') {
                    return (a.dataset.name || '').localeCompare(b.dataset.name || '', 'vi');
                }
                return (parseInt(a.dataset.order, 10) || 0) - (parseInt(b.dataset.order, 10) || 0);
            });
            sorted.forEach(c => grid.appendChild(c));

            visible.forEach(c => {
                $$('[data-width]', c).forEach(bar => {
                    const w = bar.getAttribute('data-width');
                    if (w) bar.style.width = w;
                });
            });

            if (countDisplay) {
                const num = String(visible.length).padStart(2, '0');
                countDisplay.textContent = `${num} / ${totalCount}`;
            }
            if (emptyState) {
                emptyState.hidden = visible.length > 0;
            }
            if (clearBtn) {
                clearBtn.hidden = query.length === 0;
            }
        }

        pills.forEach(pill => {
            pill.addEventListener('click', () => {
                activeFilter = pill.dataset.filter || 'all';
                pills.forEach(p => {
                    const isAct = p === pill;
                    p.classList.toggle('active', isAct);
                    p.setAttribute('aria-selected', String(isAct));
                });
                applyFilterAndSort();
                if (activeFilter !== 'all') {
                    $('#catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        if (searchInput) {
            searchInput.addEventListener('input', () => {
                query = searchInput.value;
                applyFilterAndSort();
            });
            searchInput.addEventListener('keydown', e => {
                if (e.key === 'Enter' && query.trim()) {
                    $('#catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
                if (e.key === 'Escape') {
                    searchInput.value = '';
                    query = '';
                    applyFilterAndSort();
                    searchInput.blur();
                }
            });
        }

        if (clearBtn && searchInput) {
            clearBtn.addEventListener('click', () => {
                searchInput.value = '';
                query = '';
                applyFilterAndSort();
                searchInput.focus();
            });
        }

        window.addEventListener('keydown', e => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                searchInput?.focus();
                searchInput?.select();
            }
        });

        resetBtn?.addEventListener('click', () => {
            activeFilter = 'all';
            query = '';
            if (searchInput) searchInput.value = '';
            pills.forEach((p, i) => {
                p.classList.toggle('active', i === 0);
                p.setAttribute('aria-selected', String(i === 0));
            });
            applyFilterAndSort();
        });

        sortBtn?.addEventListener('click', e => {
            e.stopPropagation();
            const open = sortDropdown?.classList.toggle('is-open');
            sortBtn.setAttribute('aria-expanded', String(Boolean(open)));
        });

        sortOptions.forEach(opt => {
            opt.addEventListener('click', () => {
                activeSort = opt.dataset.sort || 'newest';
                if (sortLabel) sortLabel.textContent = opt.textContent.trim();
                sortOptions.forEach(o => {
                    const isAct = o === opt;
                    o.classList.toggle('active', isAct);
                    o.setAttribute('aria-selected', String(isAct));
                });
                sortDropdown?.classList.remove('is-open');
                sortBtn?.setAttribute('aria-expanded', 'false');
                applyFilterAndSort();
            });
        });

        document.addEventListener('click', e => {
            if (sortDropdown && !sortDropdown.contains(e.target)) {
                sortDropdown.classList.remove('is-open');
                sortBtn?.setAttribute('aria-expanded', 'false');
            }
        });

        viewBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const mode = btn.dataset.view;
                viewBtns.forEach(b => b.classList.toggle('active', b === btn));
                grid.classList.toggle('is-list-view', mode === 'list');
            });
        });
    }

    function initInteractions() {
        const heartBtn = $('#pfHeartBtn');
        if (heartBtn) {
            heartBtn.addEventListener('click', () => {
                const fav = heartBtn.classList.toggle('is-favorited');
                heartBtn.setAttribute('aria-pressed', String(fav));
                notify(
                    fav
                        ? 'Đã lưu Dead Island Survival vào danh sách game yêu thích!'
                        : 'Đã bỏ lưu Dead Island Survival khỏi danh sách yêu thích.',
                    fav ? 'success' : 'info'
                );
            });
        }

        // Direct game download modal buttons
        $$('[data-action="download-game"]').forEach(btn => {
            btn.addEventListener('click', () => {
                const name = btn.dataset.product || 'Dead Island Survival';
                openGameModal(
                    `${name.toUpperCase()} — TẢI BẢN PC`,
                    'Tải trực tiếp bộ cài đặt Dead Island Survival (.7z) dành cho Windows PC, hỗ trợ chơi đơn & Co-Op 4 người.'
                );
            });
        });

        // Individual game catalog cards
        $$('[data-game-card]').forEach(btn => {
            btn.addEventListener('click', () => {
                const name = btn.dataset.gameCard || 'Dead Island Survival';
                const status = btn.dataset.gameStatus || 'Sẵn sàng trải nghiệm trên Windows PC.';
                if (name === 'Dead Island Survival' || name === 'Dead Island: Hardcore Pack') {
                    openGameModal(`${name.toUpperCase()} — TẢI BẢN PC`, status);
                } else {
                    notify(`${name}: ${status}`, 'info');
                }
            });
        });

        const fpsEl = $('#phLiveFps');
        if (fpsEl) {
            setInterval(() => {
                fpsEl.textContent = String(142 + Math.round(Math.random() * 4));
            }, 1400);
        }

        const stage = $('.ph-stage');
        const core = $('#phCoreAssembly');
        if (stage && core && !window.matchMedia('(hover: none)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            stage.addEventListener('pointermove', e => {
                const r = stage.getBoundingClientRect();
                const dx = (e.clientX - r.left) / r.width - 0.5;
                const dy = (e.clientY - r.top) / r.height - 0.5;
                core.style.transform = `translate3d(${(dx * 22).toFixed(1)}px, ${(dy * 16).toFixed(1)}px, 0) rotateY(${(dx * 14).toFixed(1)}deg) rotateX(${(-dy * 10).toFixed(1)}deg)`;
            });
            stage.addEventListener('pointerleave', () => {
                core.style.transform = '';
            });
        }
    }

    /* ======================================================================
       PREMIUM COMBO 20.000 ₫ — SUPABASE REAL SINGLE-USE MS STORE CODE ENGINE
       (All 200 real MS Store promo codes stay securely in Supabase Postgres)
       ====================================================================== */
    const PREMIUM_API_URL = 'https://gaicbertjixqvxrjxvdm.supabase.co/functions/v1/vibio-premium-api';
    const PREMIUM_STORAGE_KEY = 'vibio_premium_combo_v2';
    const PREMIUM_PENDING_KEY = 'vibio_premium_pending_v2';

    const PREMIUM_PAYMENT_CONFIG = {
        amount: 20000,
        bankId: 'MB',
        bankName: 'MB Bank (Quân Đội)',
        accountNo: '0846670134',
        accountName: 'TRAN HONG MINH',
        momoPhone: '0385439652',
        msStoreLinks: {
            nightSurvival: 'https://apps.microsoft.com/detail/9p8jwlp7g65x?hl=vi-VN&gl=VN',
            whiteQueen: 'https://apps.microsoft.com/detail/9ntsk7kdq71x?hl=en-US&gl=VN',
            dssRetail: 'https://apps.microsoft.com/detail/9njm7t713pm4?hl=en-US&gl=VN',
            redeem: 'https://redeem.microsoft.com/'
        }
    };

    async function callPremiumApi(payload) {
        if (window.vibioAuth && typeof window.vibioAuth.apiPost === 'function') {
            return await window.vibioAuth.apiPost(payload);
        }
        const res = await fetch(PREMIUM_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));
        return { ok: res.ok, status: res.status, data };
    }

    function initPremiumCombo() {
        const modal = $('#premiumModal');
        if (!modal) return;

        const lockedActions = $('#premiumLockedActions');
        const unlockedBox = $('#premiumUnlockedBox');
        const inlineKeyEl = $('#premiumInlineKey');
        const stockBadgeEl = $('#prmStockBadge');

        const btnOpenCheckout = $('#btnOpenPremiumCheckout');
        const btnOpenRedeem = $('#btnOpenPremiumRedeem');
        const btnOpenVault = $('#btnOpenPremiumVault');
        const btnClose = $('#prmModalClose');

        const pane1 = $('#prmPaneStep1');
        const paneRedeem = $('#prmPaneRedeem');
        const pane2 = $('#prmPaneStep2');
        const pane3 = $('#prmPaneStep3');
        const stepChips = $$('.prm-step', modal);

        const orderForm = $('#prmOrderForm');
        const authGate = $('#prmAuthGate');
        const authUserBanner = $('#prmAuthUserBanner');
        const signedInEmailEl = $('#prmSignedInEmail');
        const switchBar = $('.prm-switch-bar', pane1);
        const createOrderBtn = $('#prmCreateOrderBtn');
        const redeemForm = $('#prmRedeemForm');
        const redeemSubmitBtn = $('#prmRedeemSubmitBtn');
        const methodRadios = $$('input[name="prmMethod"]', modal);

        const qrImg = $('#prmQrImage');
        const countdownEl = $('#prmCountdown');
        const payMethodLabel = $('#prmPayMethodLabel');
        const bankNameEl = $('#prmBankName');
        const bankAccEl = $('#prmBankAccount');
        const bankHolderEl = $('#prmBankHolder');
        const orderCodeEl = $('#prmOrderCodeText');
        const pendingBannerEl = $('#prmPendingBanner');
        const pendingStatusEl = $('#prmPendingStatusText');
        const vaultKeyEl = $('#prmVaultLicenseKey');

        let currentOrder = null;
        let timerId = null;
        let pollId = null;
        let isCheckingOrder = false;

        function loadSavedPremium() {
            try {
                const raw = localStorage.getItem(PREMIUM_STORAGE_KEY);
                return raw ? JSON.parse(raw) : null;
            } catch {
                return null;
            }
        }

        function savePremium(data) {
            try { localStorage.setItem(PREMIUM_STORAGE_KEY, JSON.stringify(data)); } catch { }
        }

        function clearPremium() {
            try { localStorage.removeItem(PREMIUM_STORAGE_KEY); } catch { }
        }

        function loadPendingOrder() {
            try {
                const raw = localStorage.getItem(PREMIUM_PENDING_KEY);
                if (!raw) return null;
                const parsed = JSON.parse(raw);
                // Keep pending order for 30 minutes
                if (parsed?.createdAt && (Date.now() - parsed.createdAt) > 30 * 60 * 1000) {
                    localStorage.removeItem(PREMIUM_PENDING_KEY);
                    return null;
                }
                return parsed;
            } catch {
                return null;
            }
        }

        function savePendingOrder(order) {
            try { localStorage.setItem(PREMIUM_PENDING_KEY, JSON.stringify(order)); } catch { }
        }

        function clearPendingOrder() {
            try { localStorage.removeItem(PREMIUM_PENDING_KEY); } catch { }
        }

        async function refreshStockBadge() {
            if (!stockBadgeEl) return;
            try {
                const res = await fetch(PREMIUM_API_URL, { method: 'GET' });
                const data = await res.json();
                if (res.ok && data.success) {
                    const count = Number(data.availableCombos ?? 0);
                    stockBadgeEl.classList.toggle('is-empty', count <= 0);
                    stockBadgeEl.textContent = count > 0
                        ? `Còn ${count} combo sẵn sàng`
                        : 'Tạm hết mã — liên hệ VIBIO';
                }
            } catch {
                stockBadgeEl.textContent = 'Kho mã Microsoft Store sẵn sàng';
            }
        }

        function syncCardState() {
            const saved = loadSavedPremium();
            const isUnlocked = Boolean(saved && saved.licenseKey && saved.nsCode && saved.wqCode);
            if (lockedActions) lockedActions.hidden = isUnlocked;
            if (unlockedBox) unlockedBox.hidden = !isUnlocked;
            if (inlineKeyEl && saved?.licenseKey) inlineKeyEl.textContent = saved.licenseKey;
            if (vaultKeyEl && saved?.licenseKey) vaultKeyEl.textContent = saved.licenseKey;

            const code1El = $('#prmMsCode1');
            const code2El = $('#prmMsCode2');
            const claim1El = $('#prmMsClaim1');
            const claim2El = $('#prmMsClaim2');
            const claim3El = $('#prmMsClaim3');
            const mainClaimEl = $('#prmMainClaimBtn');

            if (code1El) code1El.textContent = saved?.nsCode || 'Chờ kích hoạt...';
            if (code2El) code2El.textContent = saved?.wqCode || 'Chờ kích hoạt...';
            if (claim1El) claim1El.href = saved?.nsRedeemUrl || PREMIUM_PAYMENT_CONFIG.msStoreLinks.redeem;
            if (claim2El) claim2El.href = saved?.wqRedeemUrl || PREMIUM_PAYMENT_CONFIG.msStoreLinks.redeem;
            if (claim3El) claim3El.href = saved?.dssStoreUrl || PREMIUM_PAYMENT_CONFIG.msStoreLinks.dssRetail;
            if (mainClaimEl) mainClaimEl.href = saved?.nsRedeemUrl || PREMIUM_PAYMENT_CONFIG.msStoreLinks.redeem;

            // Update 3 Microsoft Store product cards on /products to show 0đ Free state when unlocked
            const featuredBuyBtn = $('.pf-btn-trial');
            if (featuredBuyBtn && featuredBuyBtn.tagName === 'A') {
                const sp = featuredBuyBtn.querySelector('span');
                if (sp) sp.textContent = isUnlocked ? 'Nhận Miễn Phí 0 ₫ Trên MS Store ↗' : 'Mua Trên MS Store';
                featuredBuyBtn.href = isUnlocked && saved?.nsRedeemUrl
                    ? saved.nsRedeemUrl
                    : PREMIUM_PAYMENT_CONFIG.msStoreLinks.nightSurvival;
            }
            $$('#productCatalogGrid .pc-card').forEach(card => {
                const name = card.dataset.name || '';
                const verEl = card.querySelector('.pc-version');
                const ctaLink = card.querySelector('.pc-explore-pill-btn');
                const ctaSpan = ctaLink?.querySelector('span');
                if (name === 'Night Survival') {
                    if (verEl) verEl.textContent = isUnlocked ? '0 ₫ · Premium MS Store' : '31.900 ₫ · MS Store';
                    if (ctaSpan) ctaSpan.textContent = isUnlocked ? 'Nhận Free' : 'Mua Ngay';
                    if (ctaLink && ctaLink.tagName === 'A') {
                        ctaLink.href = isUnlocked && saved?.nsRedeemUrl ? saved.nsRedeemUrl : PREMIUM_PAYMENT_CONFIG.msStoreLinks.nightSurvival;
                    }
                } else if (name === 'White Queen - Attendance For AI') {
                    if (verEl) verEl.textContent = isUnlocked ? '0 ₫ · Premium MS Store' : '21.900 ₫ · MS Store';
                    if (ctaSpan) ctaSpan.textContent = isUnlocked ? 'Nhận Free' : 'Mua Ngay';
                    if (ctaLink && ctaLink.tagName === 'A') {
                        ctaLink.href = isUnlocked && saved?.wqRedeemUrl ? saved.wqRedeemUrl : PREMIUM_PAYMENT_CONFIG.msStoreLinks.whiteQueen;
                    }
                } else if (name === 'DSS Retail Studio 2026') {
                    if (verEl) verEl.textContent = isUnlocked ? '0 ₫ · Premium MS Store' : 'Miễn phí · MS Store';
                    if (ctaSpan) ctaSpan.textContent = isUnlocked ? 'Tải Free' : 'Tải Ngay';
                }
            });
        }

        function showPane(name) {
            [pane1, paneRedeem, pane2, pane3].forEach(p => p?.classList.remove('active'));
            const stepNum = name === 'step2' ? 2 : name === 'step3' ? 3 : 1;
            stepChips.forEach(chip => {
                const n = parseInt(chip.dataset.step, 10) || 1;
                chip.classList.toggle('active', n === stepNum);
                chip.classList.toggle('done', n < stepNum);
            });
            if (name === 'step1') pane1?.classList.add('active');
            if (name === 'redeem') paneRedeem?.classList.add('active');
            if (name === 'step2') pane2?.classList.add('active');
            if (name === 'step3') pane3?.classList.add('active');
        }

        function stopTimer() {
            if (timerId) { clearInterval(timerId); timerId = null; }
        }

        function stopPolling() {
            if (pollId) { clearInterval(pollId); pollId = null; }
        }

        function startTimer(seconds = 600) {
            stopTimer();
            let remain = seconds;
            function render() {
                const m = String(Math.floor(remain / 60)).padStart(2, '0');
                const s = String(remain % 60).padStart(2, '0');
                if (countdownEl) countdownEl.textContent = `${m}:${s}`;
            }
            render();
            timerId = setInterval(() => {
                remain = Math.max(0, remain - 1);
                render();
                if (remain === 0) stopTimer();
            }, 1000);
        }

        function renderStep2Order(order) {
            currentOrder = order;
            if (orderCodeEl) orderCodeEl.textContent = order.orderCode;
            if (bankHolderEl) bankHolderEl.textContent = PREMIUM_PAYMENT_CONFIG.accountName;

            if (order.method === 'momo') {
                if (payMethodLabel) payMethodLabel.textContent = 'Ví điện tử MoMo';
                if (bankNameEl) bankNameEl.textContent = 'Ví MoMo';
                if (bankAccEl) bankAccEl.textContent = PREMIUM_PAYMENT_CONFIG.momoPhone;
            } else {
                if (payMethodLabel) payMethodLabel.textContent = 'Chuyển khoản VietQR 24/7';
                if (bankNameEl) bankNameEl.textContent = PREMIUM_PAYMENT_CONFIG.bankName;
                if (bankAccEl) bankAccEl.textContent = PREMIUM_PAYMENT_CONFIG.accountNo;
            }

            if (qrImg) {
                const qrUrl = `https://img.vietqr.io/image/${encodeURIComponent(PREMIUM_PAYMENT_CONFIG.bankId)}-${encodeURIComponent(PREMIUM_PAYMENT_CONFIG.accountNo)}-compact2.png?amount=${PREMIUM_PAYMENT_CONFIG.amount}&addInfo=${encodeURIComponent(order.orderCode)}&accountName=${encodeURIComponent(PREMIUM_PAYMENT_CONFIG.accountName)}`;
                qrImg.src = qrUrl;
            }

            if (pendingBannerEl) pendingBannerEl.classList.remove('is-error');
            if (pendingStatusEl) {
                pendingStatusEl.innerHTML = `Đơn hàng <strong>${order.orderCode}</strong> đang chờ xác nhận chuyển khoản <strong>20.000 ₫</strong>. Hệ thống tự động kiểm tra mỗi 4 giây — ngay khi VIBIO duyệt, 3 link tải miễn phí sẽ tự mở!`;
            }

            showPane('step2');
            startTimer(600);
            startPolling();
        }

        function applyUnlockedOrder(data, openStoreAfter = false) {
            const record = {
                orderCode: data.orderCode,
                fullName: data.fullName || currentOrder?.fullName || 'Khách hàng VIBIO',
                email: data.email || currentOrder?.email || '',
                licenseKey: data.licenseKey,
                nsCode: data.nsCode,
                nsRedeemUrl: data.nsRedeemUrl,
                wqCode: data.wqCode,
                wqRedeemUrl: data.wqRedeemUrl,
                dssStoreUrl: data.dssStoreUrl || PREMIUM_PAYMENT_CONFIG.msStoreLinks.dssRetail,
                unlockedAt: data.approvedAt || new Date().toISOString()
            };
            clearPendingOrder();
            savePremium(record);
            syncCardState();
            stopTimer();
            stopPolling();
            showPane('step3');
            refreshStockBadge();
            notify('Xác nhận thanh toán 20.000 ₫ thành công! Mã bản quyền 0 ₫ Microsoft Store đã mở khóa.', 'success');

            if (openStoreAfter && record.nsRedeemUrl) {
                window.open(record.nsRedeemUrl, '_blank', 'noopener,noreferrer');
            }
        }

        async function checkOrderStatus(options = { silent: true, openStoreOnUnlock: false }) {
            if (!currentOrder?.orderCode || isCheckingOrder) return;
            isCheckingOrder = true;
            try {
                const { ok, data } = await callPremiumApi({
                    action: 'check_order',
                    orderCode: currentOrder.orderCode,
                    email: currentOrder.email || ''
                });

                if (ok && data.status === 'approved' && data.nsCode && data.wqCode) {
                    applyUnlockedOrder(data, Boolean(options.openStoreOnUnlock));
                    return;
                }

                if (data.status === 'cancelled') {
                    stopPolling();
                    stopTimer();
                    clearPendingOrder();
                    if (pendingBannerEl) pendingBannerEl.classList.add('is-error');
                    if (pendingStatusEl) {
                        pendingStatusEl.textContent = data.message || 'Đơn hàng này đã bị huỷ. Vui lòng nhấn "Tạo đơn khác" để đặt lại.';
                    }
                    if (!options.silent) notify(data.message || 'Đơn hàng đã bị huỷ.', 'error');
                    return;
                }

                // Still pending
                const nowStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                if (pendingBannerEl) pendingBannerEl.classList.remove('is-error');
                if (pendingStatusEl) {
                    pendingStatusEl.innerHTML = `Đơn hàng <strong>${currentOrder.orderCode}</strong> đã được ghi nhận và đang chờ VIBIO xác nhận chuyển khoản 20.000 ₫ (kiểm tra lúc ${nowStr}). Hệ thống tự kiểm tra mỗi 4 giây!`;
                }
                if (!options.silent) {
                    notify(`Đơn ${currentOrder.orderCode} đang chờ VIBIO duyệt giao dịch 20.000 ₫. Vui lòng giữ nguyên cửa sổ — mã sẽ tự mở ngay khi duyệt!`, 'info');
                }
            } catch {
                if (!options.silent) {
                    notify('Không thể kết nối máy chủ kiểm tra đơn hàng, vui lòng thử lại sau vài giây.', 'error');
                }
            } finally {
                isCheckingOrder = false;
            }
        }

        function startPolling() {
            stopPolling();
            pollId = setInterval(() => {
                if (modal.classList.contains('is-open') && pane2?.classList.contains('active')) {
                    checkOrderStatus({ silent: true, openStoreOnUnlock: false });
                }
            }, 4000);
        }

        function openModal(initialPane = 'step1') {
            modal.classList.add('is-open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            showPane(initialPane);
        }

        function closeModal() {
            stopTimer();
            stopPolling();
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }

        // Method card radio highlight
        methodRadios.forEach(r => {
            r.addEventListener('change', () => {
                $$('.prm-method-card', modal).forEach(card => {
                    card.classList.toggle('active', card.contains(r) && r.checked);
                });
            });
        });

        function getCurrentAuthSession() {
            return window.vibioAuth ? window.vibioAuth.getSession() : null;
        }

        function syncAuthStep1Ui() {
            const session = getCurrentAuthSession();
            const signedIn = Boolean(session && session.user?.id);
            if (authGate) authGate.hidden = signedIn;
            if (orderForm) orderForm.hidden = !signedIn;
            if (switchBar) switchBar.hidden = !signedIn;
            if (authUserBanner) authUserBanner.hidden = !signedIn;

            if (signedIn) {
                const nameInput = $('#prmFullName');
                const emailInput = $('#prmEmail');
                if (signedInEmailEl) signedInEmailEl.textContent = session.user.email;
                if (emailInput) {
                    emailInput.value = session.user.email;
                    emailInput.readOnly = true;
                }
                if (nameInput && !nameInput.value.trim()) {
                    nameInput.value = session.user.fullName || '';
                }
            }
        }

        async function hydrateAccountOrdersFromServer() {
            const session = window.vibioAuth ? await window.vibioAuth.getValidSession() : null;
            if (!session?.user) {
                // Ensure no codes from a previous user stay cached when signed out
                clearPremium();
                clearPendingOrder();
                syncCardState();
                syncAuthStep1Ui();
                return;
            }
            syncAuthStep1Ui();
            try {
                const { ok, data } = await callPremiumApi({ action: 'my_orders' });
                if (!ok || !data.success || !Array.isArray(data.orders)) return;
                const latestApproved = data.orders.find(o => o.status === 'approved' && o.nsCode && o.wqCode);
                if (latestApproved) {
                    savePremium({
                        orderCode: latestApproved.orderCode,
                        fullName: latestApproved.fullName,
                        email: latestApproved.email,
                        licenseKey: latestApproved.licenseKey,
                        nsCode: latestApproved.nsCode,
                        nsRedeemUrl: latestApproved.nsRedeemUrl,
                        wqCode: latestApproved.wqCode,
                        wqRedeemUrl: latestApproved.wqRedeemUrl,
                        dssStoreUrl: latestApproved.dssStoreUrl || PREMIUM_PAYMENT_CONFIG.msStoreLinks.dssRetail,
                        unlockedAt: latestApproved.approvedAt || latestApproved.createdAt
                    });
                    clearPendingOrder();
                } else {
                    // Only keep local cache if it belongs to this exact signed-in user
                    const local = loadSavedPremium();
                    if (local && (local.email || '').toLowerCase() !== session.user.email.toLowerCase()) {
                        clearPremium();
                    }
                }
                syncCardState();
            } catch { }
        }

        // Open triggers
        btnOpenCheckout?.addEventListener('click', () => {
            syncAuthStep1Ui();
            const session = getCurrentAuthSession();
            if (!session?.user) {
                openModal('step1');
                return;
            }
            const saved = loadSavedPremium();
            if (saved?.licenseKey && saved?.nsCode && saved?.wqCode && (saved.email || '').toLowerCase() === session.user.email.toLowerCase()) {
                openModal('step3');
                return;
            }
            const pending = loadPendingOrder();
            if (pending?.orderCode && (pending.email || '').toLowerCase() === session.user.email.toLowerCase()) {
                openModal('step2');
                renderStep2Order(pending);
                checkOrderStatus({ silent: true, openStoreOnUnlock: false });
                return;
            }
            openModal('step1');
        });
        btnOpenRedeem?.addEventListener('click', () => {
            syncAuthStep1Ui();
            const session = getCurrentAuthSession();
            openModal(session?.user ? 'redeem' : 'step1');
        });
        btnOpenVault?.addEventListener('click', () => openModal('step3'));
        btnClose?.addEventListener('click', closeModal);
        modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
        window.addEventListener('keydown', e => {
            if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
        });

        $('#prmSwitchToRedeem')?.addEventListener('click', () => { stopPolling(); showPane('redeem'); });
        $('#prmBackToStep1')?.addEventListener('click', () => showPane('step1'));
        $('#prmBackFromStep2')?.addEventListener('click', () => {
            stopTimer();
            stopPolling();
            clearPendingOrder();
            currentOrder = null;
            showPane('step1');
        });

        // Step 1 -> Create Real Pending Order in Supabase (Requires Authenticated User JWT)
        orderForm?.addEventListener('submit', async e => {
            e.preventDefault();
            const session = window.vibioAuth ? await window.vibioAuth.getValidSession() : null;
            if (!session?.user) {
                syncAuthStep1Ui();
                notify('Vui lòng đăng nhập tài khoản VIBIO trước khi tạo đơn thanh toán!', 'error');
                return;
            }

            const fullName = ($('#prmFullName')?.value || session.user.fullName || '').trim();
            const email = session.user.email;
            const method = ($('input[name="prmMethod"]:checked', modal)?.value) || 'vietqr';
            if (!fullName) {
                notify('Vui lòng nhập đầy đủ họ tên của bạn!', 'error');
                return;
            }

            const btnSpan = createOrderBtn?.querySelector('span');
            if (createOrderBtn) createOrderBtn.disabled = true;
            if (btnSpan) btnSpan.textContent = 'Đang tạo đơn hàng bảo mật...';

            try {
                const { ok, status, data } = await callPremiumApi({
                    action: 'create_order',
                    fullName,
                    paymentMethod: method
                });

                if (status === 401) {
                    syncAuthStep1Ui();
                    notify(data.message || 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.', 'error');
                    return;
                }

                if (!ok || !data.success || !data.orderCode) {
                    notify(data.message || 'Không thể tạo đơn thanh toán, vui lòng thử lại.', 'error');
                    return;
                }

                const order = {
                    fullName: data.fullName || fullName,
                    email: data.email || email,
                    method,
                    orderCode: data.orderCode,
                    amount: PREMIUM_PAYMENT_CONFIG.amount,
                    createdAt: Date.now()
                };
                savePendingOrder(order);
                renderStep2Order(order);
                notify(`Đã tạo đơn ${order.orderCode} (20.000 ₫) gắn với tài khoản ${order.email}!`, 'info');
            } catch {
                notify('Lỗi kết nối máy chủ thanh toán. Vui lòng thử lại.', 'error');
            } finally {
                if (createOrderBtn) createOrderBtn.disabled = false;
                if (btnSpan) btnSpan.textContent = 'Tạo Mã Thanh Toán 20.000 ₫';
            }
        });

        // Step 2 -> Manual Check Payment Status
        const confirmBtn = $('#prmConfirmPaidBtn');
        confirmBtn?.addEventListener('click', async () => {
            if (!currentOrder) return;
            const span = confirmBtn.querySelector('span');
            confirmBtn.disabled = true;
            if (span) span.textContent = 'Đang kiểm tra trạng thái đơn hàng...';

            await checkOrderStatus({ silent: false, openStoreOnUnlock: true });

            confirmBtn.disabled = false;
            if (span) span.textContent = 'Tôi Đã Thanh Toán 20K — Kiểm Tra & Mở Khóa';
        });

        // Redeem Already-Approved License Key or Order Code
        redeemForm?.addEventListener('submit', async e => {
            e.preventDefault();
            const key = ($('#prmKeyInput')?.value || '').trim().toUpperCase();
            if (!key) {
                notify('Vui lòng nhập mã bản quyền hoặc mã đơn hàng!', 'error');
                return;
            }

            const btnSpan = redeemSubmitBtn?.querySelector('span');
            if (redeemSubmitBtn) redeemSubmitBtn.disabled = true;
            if (btnSpan) btnSpan.textContent = 'Đang kiểm tra mã...';

            try {
                const { ok, data } = await callPremiumApi({
                    action: 'redeem_key',
                    licenseKey: key
                });

                if (!ok || !data.success || !data.nsCode || !data.wqCode) {
                    notify(data.message || 'Mã chưa được kích hoạt hoặc không tồn tại.', 'error');
                    return;
                }

                applyUnlockedOrder(data, false);
            } catch {
                notify('Lỗi kết nối máy chủ xác thực mã, vui lòng thử lại.', 'error');
            } finally {
                if (redeemSubmitBtn) redeemSubmitBtn.disabled = false;
                if (btnSpan) btnSpan.textContent = 'Mở Lại Kho Mã Premium';
            }
        });

        // Copy buttons
        $$('[data-copy-target]', modal).forEach(btn => {
            btn.addEventListener('click', () => {
                const target = document.getElementById(btn.dataset.copyTarget);
                const text = target?.textContent?.trim();
                if (!text) return;
                navigator.clipboard.writeText(text)
                    .then(() => notify(`Đã sao chép: ${text}`, 'success'))
                    .catch(() => notify('Không thể sao chép tự động, vui lòng bôi đen để copy.', 'error'));
            });
        });

        // Download License Receipt (.txt) with Real Single-Use MS Store Codes & 1-Click Redeem URLs
        $('#prmDownloadReceiptBtn')?.addEventListener('click', () => {
            const saved = loadSavedPremium();
            if (!saved || !saved.nsCode || !saved.wqCode) return;
            const content = [
                '======================================================',
                '  VIBIO TECHNOLOGY — PHIẾU BẢN QUYỀN GÓI PREMIUM 20K',
                '======================================================',
                `Mã bản quyền (License Key): ${saved.licenseKey}`,
                `Mã đơn hàng: ${saved.orderCode || 'N/A'}`,
                `Người sở hữu: ${saved.fullName || 'Khách hàng VIBIO'}`,
                `Email: ${saved.email || 'N/A'}`,
                `Thời gian kích hoạt: ${saved.unlockedAt || new Date().toISOString()}`,
                '',
                'DANH SÁCH 3 SẢN PHẨM TẢI MIỄN PHÍ 0 ₫ TRÊN MICROSOFT STORE:',
                '(Nhấn trực tiếp vào Link nhận 1 chạm hoặc nhập mã 25 ký tự tại https://redeem.microsoft.com/)',
                '',
                '1. Night Survival (Giá gốc 31.900 ₫ -> 0 ₫ Premium)',
                `   - Mã đổi quà MS Store (25 ký tự): ${saved.nsCode}`,
                `   - Link nhận Free 1 chạm MS Store: ${saved.nsRedeemUrl}`,
                `   - Trang sản phẩm: ${PREMIUM_PAYMENT_CONFIG.msStoreLinks.nightSurvival}`,
                '',
                '2. White Queen - Attendance For AI (Giá gốc 21.900 ₫ -> 0 ₫ Premium)',
                `   - Mã đổi quà MS Store (25 ký tự): ${saved.wqCode}`,
                `   - Link nhận Free 1 chạm MS Store: ${saved.wqRedeemUrl}`,
                `   - Trang sản phẩm: ${PREMIUM_PAYMENT_CONFIG.msStoreLinks.whiteQueen}`,
                '   - Cổng sinh trắc học 5 góc: https://white-queen-attendance.netlify.app/',
                '',
                '3. DSS Retail Studio 2026 (0 ₫ Miễn phí)',
                `   - Link Microsoft Store: ${saved.dssStoreUrl || PREMIUM_PAYMENT_CONFIG.msStoreLinks.dssRetail}`,
                '',
                'Cảm ơn bạn đã ủng hộ VIBIO Technology!'
            ].join('\r\n');

            const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `VIBIO_Premium_${saved.licenseKey}.txt`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
            notify('Đã tải phiếu bản quyền & mã đổi quà Microsoft Store (.txt)!', 'success');
        });

        // Sign out cleanly & clear local codes cache
        $('#prmResetDemoBtn')?.addEventListener('click', async () => {
            if (window.vibioAuth) {
                await window.vibioAuth.logout();
            }
            clearPremium();
            clearPendingOrder();
            syncCardState();
            syncAuthStep1Ui();
            showPane('step1');
            notify('Đã đăng xuất tài khoản VIBIO an toàn. Mã bản quyền vẫn được lưu trên tài khoản của bạn.', 'info');
        });

        window.addEventListener('vibio-auth-changed', () => {
            hydrateAccountOrdersFromServer();
        });

        syncCardState();
        syncAuthStep1Ui();
        refreshStockBadge();
        hydrateAccountOrdersFromServer().then(() => {
            const sp = new URLSearchParams(window.location.search);
            if (sp.get('checkout') === '1' && getCurrentAuthSession()?.user) {
                btnOpenCheckout?.click();
            }
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        initCatalogFilter();
        initInteractions();
        initPremiumCombo();
    });
})();
