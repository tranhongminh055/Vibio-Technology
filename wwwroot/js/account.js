/**
 * VIBIO TECHNOLOGY — Account Page (/account)
 * Login, Register, Post-Auth Redirect (?next=...) & Personal Purchased Codes Vault.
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

    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatDate(iso) {
        if (!iso) return '--';
        try {
            return new Date(iso).toLocaleString('vi-VN', {
                hour: '2-digit',
                minute: '2-digit',
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });
        } catch {
            return iso;
        }
    }

    function getSafeNextUrl() {
        const params = new URLSearchParams(window.location.search);
        const next = params.get('next') || '';
        // Only allow internal relative paths to prevent open-redirect attacks
        if (next.startsWith('/') && !next.startsWith('//')) {
            return next;
        }
        return '';
    }

    document.addEventListener('DOMContentLoaded', () => {
        const auth = window.vibioAuth;
        if (!auth) return;

        const guestView = $('#accGuestView');
        const signedInView = $('#accSignedInView');
        const nextHint = $('#accNextHint');

        const tabLogin = $('#accTabLogin');
        const tabRegister = $('#accTabRegister');
        const loginForm = $('#accLoginForm');
        const registerForm = $('#accRegisterForm');
        const loginSubmit = $('#accLoginSubmit');
        const regSubmit = $('#accRegSubmit');
        const loginMsg = $('#accLoginMsg');
        const regMsg = $('#accRegMsg');

        const avatarEl = $('#accAvatarInitials');
        const profileNameEl = $('#accProfileName');
        const profileEmailEl = $('#accProfileEmail');
        const ordersListEl = $('#accOrdersList');
        const refreshBtn = $('#accRefreshOrdersBtn');
        const logoutBtn = $('#accLogoutBtn');

        const nextUrl = getSafeNextUrl();
        if (nextUrl && nextHint) {
            nextHint.hidden = false;
            if (nextUrl.startsWith('/contact')) {
                nextHint.textContent = 'Đăng nhập hoặc đăng ký xong, hệ thống sẽ tự đưa bạn quay lại trang Gửi Yêu Cầu Hỗ Trợ!';
            } else {
                nextHint.textContent = 'Đăng nhập hoặc đăng ký xong, hệ thống sẽ tự đưa bạn quay lại trang thanh toán Combo Premium 20.000 ₫!';
            }
        }

        function setTab(mode) {
            const isReg = mode === 'register';
            tabLogin?.classList.toggle('active', !isReg);
            tabRegister?.classList.toggle('active', isReg);
            tabLogin?.setAttribute('aria-selected', String(!isReg));
            tabRegister?.setAttribute('aria-selected', String(isReg));
            if (loginForm) loginForm.hidden = isReg;
            if (registerForm) registerForm.hidden = !isReg;
            if (loginMsg) { loginMsg.textContent = ''; loginMsg.className = 'acc-msg'; }
            if (regMsg) { regMsg.textContent = ''; regMsg.className = 'acc-msg'; }
        }

        const params = new URLSearchParams(window.location.search);
        if (params.get('tab') === 'register' || window.location.pathname === '/register') {
            setTab('register');
        }

        tabLogin?.addEventListener('click', () => setTab('login'));
        tabRegister?.addEventListener('click', () => setTab('register'));

        // Show/hide password toggles
        $$('[data-toggle-pw]').forEach(btn => {
            btn.addEventListener('click', () => {
                const input = document.getElementById(btn.getAttribute('data-toggle-pw'));
                if (!input) return;
                const show = input.type === 'password';
                input.type = show ? 'text' : 'password';
                btn.textContent = show ? 'Ẩn' : 'Hiện';
            });
        });

        let cachedOrders = [];

        function renderOrders(orders) {
            cachedOrders = orders;
            if (!orders.length) {
                ordersListEl.innerHTML = `
                    <div class="acc-empty">
                        <p style="margin:0 0 14px;font-size:15px;color:#e2e8f0;">Tài khoản của bạn chưa có đơn Combo Premium 20.000 ₫ nào.</p>
                        <a href="/products#pricing" class="acc-btn-primary">Mua Combo 3 Sản Phẩm — 20.000 ₫ →</a>
                    </div>
                `;
                return;
            }

            ordersListEl.innerHTML = orders.map((o, idx) => {
                const isApproved = o.status === 'approved';
                const isPending = o.status === 'pending';
                const pillClass = isApproved ? 'acc-pill-ok' : isPending ? 'acc-pill-wait' : 'acc-pill-cancel';
                const pillText = isApproved ? '✓ ĐÃ MỞ KHÓA 0 ₫' : isPending ? 'ĐANG CHỜ CHUYỂN KHOẢN 20K' : 'ĐÃ HUỶ';

                if (!isApproved) {
                    return `
                        <div class="acc-order-card">
                            <div class="acc-order-head">
                                <div>
                                    <span class="acc-order-code">${escapeHtml(o.orderCode)}</span>
                                    <span class="acc-pill ${pillClass}" style="margin-left:8px;">${pillText}</span>
                                </div>
                                <span style="font-size:12px;color:#94a3b8;">Tạo lúc: ${escapeHtml(formatDate(o.createdAt))}</span>
                            </div>
                            ${isPending ? `
                                <p style="margin:0 0 12px;font-size:13px;color:#cbd5e1;">Đơn hàng đang chờ xác nhận chuyển khoản 20.000 ₫ đúng nội dung <strong>${escapeHtml(o.orderCode)}</strong>.</p>
                                <a href="/products#pricing" class="acc-mini-btn acc-mini-primary">Tiếp tục thanh toán trên trang Sản Phẩm →</a>
                            ` : ''}
                        </div>
                    `;
                }

                return `
                    <div class="acc-order-card is-approved">
                        <div class="acc-order-head">
                            <div>
                                <span class="acc-order-code">${escapeHtml(o.orderCode)}</span>
                                <span class="acc-pill ${pillClass}" style="margin-left:8px;">${pillText}</span>
                                <span style="display:block;margin-top:4px;font-family:'JetBrains Mono',monospace;font-size:12px;color:#a7f3d0;">
                                    KEY: ${escapeHtml(o.licenseKey)} · Kích hoạt: ${escapeHtml(formatDate(o.approvedAt))}
                                </span>
                            </div>
                            <button type="button" class="acc-mini-btn acc-mini-ghost" data-download-order="${idx}">Tải Phiếu Mã (.txt)</button>
                        </div>

                        <div class="acc-products-grid">
                            <div class="acc-prod-tile">
                                <strong>01. Night Survival</strong>
                                <code class="acc-prod-code">${escapeHtml(o.nsCode)}</code>
                                <div class="acc-prod-actions">
                                    <a href="${escapeHtml(o.nsRedeemUrl)}" target="_blank" rel="noopener noreferrer" class="acc-mini-btn acc-mini-primary">Nhận Free 1 Chạm ↗</a>
                                    <button type="button" class="acc-mini-btn acc-mini-ghost" data-copy-val="${escapeHtml(o.nsCode)}">Copy</button>
                                </div>
                            </div>

                            <div class="acc-prod-tile">
                                <strong>02. White Queen AI</strong>
                                <code class="acc-prod-code">${escapeHtml(o.wqCode)}</code>
                                <div class="acc-prod-actions">
                                    <a href="${escapeHtml(o.wqRedeemUrl)}" target="_blank" rel="noopener noreferrer" class="acc-mini-btn acc-mini-primary">Nhận Free 1 Chạm ↗</a>
                                    <button type="button" class="acc-mini-btn acc-mini-ghost" data-copy-val="${escapeHtml(o.wqCode)}">Copy</button>
                                </div>
                            </div>

                            <div class="acc-prod-tile">
                                <strong>03. DSS Retail Studio 2026</strong>
                                <span style="font-size:12px;color:#94a3b8;">Miễn phí 0 ₫ chính hãng trên Microsoft Store</span>
                                <div class="acc-prod-actions">
                                    <a href="${escapeHtml(o.dssStoreUrl)}" target="_blank" rel="noopener noreferrer" class="acc-mini-btn acc-mini-primary">Tải Free MS Store ↗</a>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        async function loadMyOrders() {
            ordersListEl.innerHTML = '<div class="acc-empty">Đang tải danh sách đơn hàng bảo mật của bạn...</div>';
            const { ok, status, data } = await auth.apiPost({ action: 'my_orders' });
            if (status === 401) {
                await auth.logout();
                syncView();
                return;
            }
            if (!ok || !data.success) {
                ordersListEl.innerHTML = `<div class="acc-empty">${escapeHtml(data.message || 'Không thể tải danh sách đơn hàng.')}</div>`;
                return;
            }
            renderOrders(Array.isArray(data.orders) ? data.orders : []);
        }

        async function syncView() {
            const session = await auth.getValidSession();
            if (!session?.user) {
                if (guestView) guestView.hidden = false;
                if (signedInView) signedInView.hidden = true;
                return;
            }

            if (guestView) guestView.hidden = true;
            if (signedInView) signedInView.hidden = false;

            const name = session.user.fullName || session.user.email;
            const initials = name
                .split(/\s+/)
                .filter(Boolean)
                .slice(-2)
                .map(p => p[0].toUpperCase())
                .join('') || 'VB';

            if (avatarEl) avatarEl.textContent = initials;
            if (profileNameEl) profileNameEl.textContent = name;
            if (profileEmailEl) profileEmailEl.textContent = session.user.email;

            await loadMyOrders();
        }

        // Login submit
        loginForm?.addEventListener('submit', async e => {
            e.preventDefault();
            const email = ($('#accLoginEmail')?.value || '').trim();
            const password = $('#accLoginPassword')?.value || '';
            loginMsg.textContent = '';
            loginMsg.className = 'acc-msg';
            loginSubmit.disabled = true;
            loginSubmit.textContent = 'Đang đăng nhập...';

            const res = await auth.login(email, password);
            loginSubmit.disabled = false;
            loginSubmit.textContent = 'Đăng Nhập Tài Khoản VIBIO';

            if (!res.ok) {
                loginMsg.textContent = res.message;
                loginMsg.className = 'acc-msg is-error';
                return;
            }

            notify('Đăng nhập tài khoản VIBIO thành công!', 'success');
            if (nextUrl) {
                window.location.href = nextUrl;
                return;
            }
            await syncView();
        });

        // Register submit
        registerForm?.addEventListener('submit', async e => {
            e.preventDefault();
            const fullName = ($('#accRegName')?.value || '').trim();
            const email = ($('#accRegEmail')?.value || '').trim();
            const password = $('#accRegPassword')?.value || '';
            const password2 = $('#accRegPassword2')?.value || '';

            regMsg.textContent = '';
            regMsg.className = 'acc-msg';

            if (password.length < 6) {
                regMsg.textContent = 'Mật khẩu phải có ít nhất 6 ký tự!';
                regMsg.className = 'acc-msg is-error';
                return;
            }
            if (password !== password2) {
                regMsg.textContent = 'Mật khẩu nhập lại chưa khớp!';
                regMsg.className = 'acc-msg is-error';
                return;
            }

            regSubmit.disabled = true;
            regSubmit.textContent = 'Đang tạo tài khoản bảo mật...';

            const res = await auth.register(fullName, email, password);
            regSubmit.disabled = false;
            regSubmit.textContent = 'Tạo Tài Khoản & Đăng Nhập Ngay';

            if (!res.ok) {
                regMsg.textContent = res.message;
                regMsg.className = 'acc-msg is-error';
                return;
            }

            notify('Tạo tài khoản VIBIO thành công! Đã tự động đăng nhập.', 'success');
            if (nextUrl) {
                window.location.href = nextUrl;
                return;
            }
            await syncView();
        });

        // Copy & download receipt handlers inside personal vault
        ordersListEl?.addEventListener('click', e => {
            const copyBtn = e.target.closest('[data-copy-val]');
            if (copyBtn) {
                const val = copyBtn.getAttribute('data-copy-val');
                navigator.clipboard.writeText(val)
                    .then(() => notify(`Đã sao chép mã: ${val}`, 'success'))
                    .catch(() => notify('Không thể sao chép tự động.', 'error'));
                return;
            }

            const dlBtn = e.target.closest('[data-download-order]');
            if (dlBtn) {
                const idx = Number(dlBtn.getAttribute('data-download-order'));
                const o = cachedOrders[idx];
                if (!o) return;
                const lines = [
                    '======================================================',
                    '  VIBIO TECHNOLOGY — PHIẾU BẢN QUYỀN GÓI PREMIUM 20K',
                    '======================================================',
                    `Mã bản quyền (License Key): ${o.licenseKey}`,
                    `Mã đơn hàng: ${o.orderCode}`,
                    `Chủ tài khoản: ${o.fullName} (${o.email})`,
                    `Thời gian kích hoạt: ${o.approvedAt || ''}`,
                    '',
                    '1. Night Survival (0 ₫ Premium)',
                    `   - Mã MS Store: ${o.nsCode}`,
                    `   - Link nhận Free 1 chạm: ${o.nsRedeemUrl}`,
                    '',
                    '2. White Queen - Attendance For AI (0 ₫ Premium)',
                    `   - Mã MS Store: ${o.wqCode}`,
                    `   - Link nhận Free 1 chạm: ${o.wqRedeemUrl}`,
                    '',
                    '3. DSS Retail Studio 2026 (0 ₫ Miễn phí)',
                    `   - Link MS Store: ${o.dssStoreUrl}`,
                    '',
                    'Cảm ơn bạn đã ủng hộ VIBIO Technology!'
                ].join('\r\n');
                const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `VIBIO_Premium_${o.licenseKey}.txt`;
                document.body.appendChild(a);
                a.click();
                a.remove();
                URL.revokeObjectURL(url);
                notify('Đã tải phiếu bản quyền (.txt)!', 'success');
            }
        });

        refreshBtn?.addEventListener('click', loadMyOrders);
        logoutBtn?.addEventListener('click', async () => {
            await auth.logout();
            notify('Đã đăng xuất tài khoản VIBIO an toàn.', 'info');
            await syncView();
        });

        syncView();
    });
})();

