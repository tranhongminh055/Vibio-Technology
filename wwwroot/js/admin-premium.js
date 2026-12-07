/**
 * VIBIO TECHNOLOGY — Private Owner Admin Dashboard (/admin)
 * Approves 20.000 ₫ Premium Combo orders & atomically allocates 2 real MS Store single-use codes via Supabase Edge Function
 */
(function () {
    'use strict';

    const API_URL = 'https://gaicbertjixqvxrjxvdm.supabase.co/functions/v1/vibio-premium-api';
    const PIN_SESSION_KEY = 'vibio_admin_pin_session_v1';

    const $ = (s, root = document) => root.querySelector(s);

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
                second: '2-digit',
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });
        } catch {
            return iso;
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        const loginSection = $('#admLoginSection');
        const dashSection = $('#admDashboardSection');
        const loginForm = $('#admLoginForm');
        const pinInput = $('#admPinInput');
        const loginBtn = $('#admLoginBtn');
        const loginError = $('#admLoginError');

        const statCombos = $('#admStatCombos');
        const statNs = $('#admStatNs');
        const statWq = $('#admStatWq');
        const statPending = $('#admStatPending');
        const lastSyncEl = $('#admLastSync');

        const pendingListEl = $('#admPendingList');
        const historyListEl = $('#admHistoryList');
        const ticketsListEl = $('#admTicketsList');
        const usersListEl = $('#admUsersList');
        const statUsersEl = $('#admStatUsers');
        const refreshBtn = $('#admRefreshBtn');
        const logoutBtn = $('#admLogoutBtn');

        let currentPin = '';
        let refreshTimer = null;

        async function apiCall(action, extra = {}, pinOverride = null) {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Admin-Pin': pinOverride ?? currentPin
                },
                body: JSON.stringify({ action, ...extra })
            });
            const data = await res.json().catch(() => ({}));
            return { ok: res.ok, status: res.status, data };
        }

        function stopAutoRefresh() {
            if (refreshTimer) {
                clearInterval(refreshTimer);
                refreshTimer = null;
            }
        }

        function startAutoRefresh() {
            stopAutoRefresh();
            refreshTimer = setInterval(() => {
                if (currentPin && !dashSection.hidden) {
                    loadDashboard(true);
                }
            }, 10000);
        }

        function renderOrders(orders) {
            const pending = orders.filter(o => o.status === 'pending');
            const history = orders.filter(o => o.status !== 'pending');

            if (statPending) statPending.textContent = String(pending.length);

            if (!pending.length) {
                pendingListEl.innerHTML = '<div class="adm-empty">Hiện không có đơn nào đang chờ duyệt. Khi khách đặt đơn 20.000 ₫, đơn sẽ hiện ngay tại đây!</div>';
            } else {
                pendingListEl.innerHTML = pending.map(o => `
                    <div class="adm-order-card is-pending" data-order-code="${escapeHtml(o.order_code)}">
                        <div class="adm-order-main">
                            <div class="adm-order-top">
                                <span class="adm-order-code">${escapeHtml(o.order_code)}</span>
                                <span class="adm-badge adm-badge-pending">CHỜ DUYỆT · 20.000 ₫</span>
                                <span class="adm-badge" style="background:rgba(56,189,248,0.16);color:#7dd3fc;">${escapeHtml((o.payment_method || 'vietqr').toUpperCase())}</span>
                            </div>
                            <div class="adm-order-meta"><strong>${escapeHtml(o.full_name)}</strong> · ${escapeHtml(o.email)}</div>
                            <div class="adm-order-time">Tạo lúc: ${escapeHtml(formatDate(o.created_at))}</div>
                        </div>
                        <div class="adm-order-actions">
                            <button type="button" class="adm-btn adm-btn-approve" data-approve="${escapeHtml(o.order_code)}">
                                ✓ Đã Nhận 20K — Duyệt &amp; Cấp Mã
                            </button>
                            <button type="button" class="adm-btn adm-btn-danger" data-cancel="${escapeHtml(o.order_code)}">
                                Huỷ đơn
                            </button>
                        </div>
                    </div>
                `).join('');
            }

            if (!history.length) {
                historyListEl.innerHTML = '<div class="adm-empty">Chưa có đơn hàng nào được duyệt hoặc huỷ.</div>';
            } else {
                historyListEl.innerHTML = history.map(o => {
                    const isApproved = o.status === 'approved';
                    const badgeClass = isApproved ? 'adm-badge-approved' : 'adm-badge-cancelled';
                    const badgeText = isApproved ? 'ĐÃ CẤP MÃ 0 ₫' : 'ĐÃ HUỶ';
                    const codesHtml = isApproved ? `
                        <div class="adm-codes-box">
                            <div class="adm-code-chip">
                                <div>
                                    <div style="color:#94a3b8;font-size:10px;margin-bottom:2px;">NIGHT SURVIVAL (0 ₫)</div>
                                    <code>${escapeHtml(o.ns_code)}</code>
                                </div>
                                <div style="display:flex;gap:6px;flex-shrink:0;">
                                    <button type="button" class="adm-btn adm-btn-glass" style="padding:6px 10px;font-size:11px;" data-copy-text="${escapeHtml(o.ns_code)}">Copy</button>
                                    <a href="${escapeHtml(o.ns_redeem_url)}" target="_blank" rel="noopener noreferrer" class="adm-btn adm-btn-primary" style="padding:6px 10px;font-size:11px;text-decoration:none;">Link ↗</a>
                                </div>
                            </div>
                            <div class="adm-code-chip">
                                <div>
                                    <div style="color:#94a3b8;font-size:10px;margin-bottom:2px;">WHITE QUEEN AI (0 ₫)</div>
                                    <code>${escapeHtml(o.wq_code)}</code>
                                </div>
                                <div style="display:flex;gap:6px;flex-shrink:0;">
                                    <button type="button" class="adm-btn adm-btn-glass" style="padding:6px 10px;font-size:11px;" data-copy-text="${escapeHtml(o.wq_code)}">Copy</button>
                                    <a href="${escapeHtml(o.wq_redeem_url)}" target="_blank" rel="noopener noreferrer" class="adm-btn adm-btn-primary" style="padding:6px 10px;font-size:11px;text-decoration:none;">Link ↗</a>
                                </div>
                            </div>
                        </div>
                    ` : '';

                    return `
                        <div class="adm-order-card">
                            <div class="adm-order-main">
                                <div class="adm-order-top">
                                    <span class="adm-order-code">${escapeHtml(o.order_code)}</span>
                                    <span class="adm-badge ${badgeClass}">${badgeText}</span>
                                    ${o.license_key ? `<span class="adm-badge" style="background:rgba(16,185,129,0.12);color:#a7f3d0;">KEY: ${escapeHtml(o.license_key)}</span>` : ''}
                                </div>
                                <div class="adm-order-meta"><strong>${escapeHtml(o.full_name)}</strong> · ${escapeHtml(o.email)}</div>
                                <div class="adm-order-time">Tạo: ${escapeHtml(formatDate(o.created_at))}${o.approved_at ? ` · Duyệt: ${escapeHtml(formatDate(o.approved_at))}` : ''}</div>
                            </div>
                            ${codesHtml}
                        </div>
                    `;
                }).join('');
            }
        }

        function renderTickets(tickets) {
            if (!ticketsListEl) return;
            if (!tickets.length) {
                ticketsListEl.innerHTML = '<div class="adm-empty">Hiện chưa có yêu cầu hỗ trợ nào từ khách hàng.</div>';
                return;
            }
            ticketsListEl.innerHTML = tickets.map(t => {
                const isOpen = t.status !== 'resolved';
                return `
                    <div class="adm-order-card ${isOpen ? 'is-pending' : ''}">
                        <div class="adm-order-main">
                            <div class="adm-order-top">
                                <span class="adm-order-code">HỖ TRỢ #${escapeHtml(t.id)}</span>
                                <span class="adm-badge ${isOpen ? 'adm-badge-pending' : 'adm-badge-approved'}">${isOpen ? 'CHỜ HỖ TRỢ' : 'ĐÃ HỖ TRỢ'}</span>
                                <span class="adm-badge" style="background:rgba(56,189,248,0.16);color:#7dd3fc;">${escapeHtml(t.product || 'general')}</span>
                                ${t.order_code ? `<span class="adm-badge" style="background:rgba(16,185,129,0.14);color:#a7f3d0;">ĐƠN: ${escapeHtml(t.order_code)}</span>` : ''}
                            </div>
                            <div class="adm-order-meta"><strong>${escapeHtml(t.full_name)}</strong> · ${escapeHtml(t.email)}</div>
                            <div class="adm-order-meta" style="color:#e2e8f0;margin-top:4px;white-space:pre-wrap;">${escapeHtml(t.message)}</div>
                            <div class="adm-order-time">Gửi lúc: ${escapeHtml(formatDate(t.created_at))}${t.resolved_at ? ` · Xong: ${escapeHtml(formatDate(t.resolved_at))}` : ''}</div>
                        </div>
                        ${isOpen ? `
                            <div class="adm-order-actions">
                                <button type="button" class="adm-btn adm-btn-approve" data-resolve-ticket="${escapeHtml(t.id)}">✓ Đánh dấu đã hỗ trợ</button>
                            </div>
                        ` : ''}
                    </div>
                `;
            }).join('');
        }

        function renderUsers(users) {
            if (statUsersEl) statUsersEl.textContent = String(users.length);
            if (!usersListEl) return;
            if (!users.length) {
                usersListEl.innerHTML = '<div class="adm-empty">Chưa có tài khoản nào đăng ký trên MySQL.</div>';
                return;
            }
            usersListEl.innerHTML = users.map(u => `
                <div class="adm-order-card">
                    <div class="adm-order-main">
                        <div class="adm-order-top">
                            <span class="adm-order-code">${escapeHtml(u.full_name)}</span>
                            <span class="adm-badge adm-badge-approved">MYSQL USER</span>
                        </div>
                        <div class="adm-order-meta">${escapeHtml(u.email)}</div>
                        <div class="adm-order-time">Đăng ký: ${escapeHtml(formatDate(u.created_at))}${u.last_login_at ? ` · Đăng nhập gần nhất: ${escapeHtml(formatDate(u.last_login_at))}` : ''}</div>
                    </div>
                </div>
            `).join('');
        }

        async function loadDashboard(silent = false) {
            try {
                const { ok, status, data } = await apiCall('admin_list');
                if (status === 401) {
                    logout();
                    if (!silent) notify('Phiên đăng nhập quản trị đã hết hạn hoặc sai PIN.', 'error');
                    return false;
                }
                if (!ok || !data.success) {
                    if (!silent) notify(data.message || 'Không thể tải dữ liệu đơn hàng.', 'error');
                    return false;
                }

                if (statCombos) statCombos.textContent = String(data.stock?.combos ?? 0);
                if (statNs) statNs.textContent = String(data.stock?.nightSurvival ?? 0);
                if (statWq) statWq.textContent = String(data.stock?.whiteQueen ?? 0);

                renderOrders(Array.isArray(data.orders) ? data.orders : []);
                renderTickets(Array.isArray(data.tickets) ? data.tickets : []);
                renderUsers(Array.isArray(data.users) ? data.users : []);

                const timeStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                if (lastSyncEl) lastSyncEl.textContent = `Cập nhật lúc ${timeStr}`;
                return true;
            } catch {
                if (!silent) notify('Lỗi kết nối tới Supabase Edge Function.', 'error');
                return false;
            }
        }

        function showDashboard() {
            loginSection.hidden = true;
            dashSection.hidden = false;
            startAutoRefresh();
        }

        function logout() {
            stopAutoRefresh();
            currentPin = '';
            try { sessionStorage.removeItem(PIN_SESSION_KEY); } catch { }
            dashSection.hidden = true;
            loginSection.hidden = false;
            if (pinInput) pinInput.value = '';
        }

        loginForm?.addEventListener('submit', async e => {
            e.preventDefault();
            const pin = (pinInput?.value || '').trim();
            if (!pin) return;
            loginError.textContent = '';
            loginBtn.disabled = true;
            loginBtn.textContent = 'Đang xác thực PIN...';

            const { ok, data } = await apiCall('admin_list', {}, pin);
            loginBtn.disabled = false;
            loginBtn.textContent = 'Đăng Nhập Quản Trị';

            if (!ok || !data.success) {
                loginError.textContent = data.message || 'Mã PIN không đúng!';
                return;
            }

            currentPin = pin;
            try { sessionStorage.setItem(PIN_SESSION_KEY, pin); } catch { }
            showDashboard();

            if (statCombos) statCombos.textContent = String(data.stock?.combos ?? 0);
            if (statNs) statNs.textContent = String(data.stock?.nightSurvival ?? 0);
            if (statWq) statWq.textContent = String(data.stock?.whiteQueen ?? 0);
            renderOrders(Array.isArray(data.orders) ? data.orders : []);
            renderTickets(Array.isArray(data.tickets) ? data.tickets : []);
            renderUsers(Array.isArray(data.users) ? data.users : []);
            notify('Đăng nhập trang quản trị VIBIO thành công!', 'success');
        });

        // Delegate Approve / Cancel / Copy clicks
        dashSection?.addEventListener('click', async e => {
            const approveBtn = e.target.closest('[data-approve]');
            if (approveBtn) {
                const orderCode = approveBtn.getAttribute('data-approve');
                if (!window.confirm(`Xác nhận đã nhận 20.000 ₫ cho đơn ${orderCode} và cấp 2 mã bản quyền Microsoft Store ngay?`)) return;
                approveBtn.disabled = true;
                approveBtn.textContent = 'Đang cấp mã...';

                const { ok, data } = await apiCall('admin_approve', { orderCode });
                if (ok && data.success) {
                    notify(`Đã duyệt đơn ${orderCode} và cấp 2 mã Microsoft Store cho khách!`, 'success');
                    await loadDashboard(true);
                } else {
                    notify(data.message || 'Không thể duyệt đơn hàng này.', 'error');
                    approveBtn.disabled = false;
                    approveBtn.textContent = '✓ Đã Nhận 20K — Duyệt & Cấp Mã';
                }
                return;
            }

            const cancelBtn = e.target.closest('[data-cancel]');
            if (cancelBtn) {
                const orderCode = cancelBtn.getAttribute('data-cancel');
                if (!window.confirm(`Huỷ đơn chưa thanh toán ${orderCode}? (Không tiêu tốn mã nào trong kho)`)) return;
                cancelBtn.disabled = true;
                const { ok, data } = await apiCall('admin_cancel', { orderCode });
                if (ok && data.success) {
                    notify(`Đã huỷ đơn ${orderCode}.`, 'info');
                    await loadDashboard(true);
                } else {
                    notify(data.message || 'Không thể huỷ đơn.', 'error');
                    cancelBtn.disabled = false;
                }
                return;
            }

            const resolveBtn = e.target.closest('[data-resolve-ticket]');
            if (resolveBtn) {
                const ticketId = Number(resolveBtn.getAttribute('data-resolve-ticket'));
                resolveBtn.disabled = true;
                resolveBtn.textContent = 'Đang cập nhật...';
                const { ok, data } = await apiCall('admin_resolve_ticket', { ticketId });
                if (ok && data.success) {
                    notify(`Đã đánh dấu hoàn tất yêu cầu hỗ trợ #${ticketId}!`, 'success');
                    await loadDashboard(true);
                } else {
                    notify(data.message || 'Không thể cập nhật yêu cầu hỗ trợ.', 'error');
                    resolveBtn.disabled = false;
                    resolveBtn.textContent = '✓ Đánh dấu đã hỗ trợ';
                }
                return;
            }

            const copyBtn = e.target.closest('[data-copy-text]');
            if (copyBtn) {
                const text = copyBtn.getAttribute('data-copy-text');
                navigator.clipboard.writeText(text)
                    .then(() => notify(`Đã sao chép: ${text}`, 'success'))
                    .catch(() => notify('Không thể sao chép tự động.', 'error'));
            }
        });

        refreshBtn?.addEventListener('click', () => loadDashboard(false));
        logoutBtn?.addEventListener('click', logout);

        // Auto-restore PIN session if already signed in during this browser tab session
        try {
            const savedPin = sessionStorage.getItem(PIN_SESSION_KEY);
            if (savedPin) {
                currentPin = savedPin;
                loadDashboard(true).then(ok => {
                    if (ok) showDashboard();
                });
            }
        } catch { }
    });
})();

