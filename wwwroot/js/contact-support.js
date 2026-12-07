/**
 * VIBIO TECHNOLOGY — Authenticated Support Ticket Form (/contact)
 * Only logged-in users can submit support tickets; tickets are saved securely in Supabase Postgres.
 */
(function () {
    'use strict';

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
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });
        } catch {
            return iso;
        }
    }

    const PRODUCT_LABELS = {
        'premium-combo': 'Gói Premium Combo 20K',
        'night-survival': 'Night Survival',
        'white-queen': 'White Queen AI',
        'dss-retail': 'DSS Retail Studio 2026',
        'partnership': 'Hợp tác / Khác'
    };

    document.addEventListener('DOMContentLoaded', () => {
        const auth = window.vibioAuth;
        const gate = $('#supportAuthGate');
        const form = $('#supportTicketForm');
        const signedInEmail = $('#supportSignedInEmail');
        const nameInput = $('#contactName');
        const emailInput = $('#contactEmail');
        const productSelect = $('#contactProduct');
        const orderCodeInput = $('#contactOrderCode');
        const messageInput = $('#contactMessage');
        const submitBtn = $('#supportSubmitBtn');
        const successBox = $('#supportSuccessBox');
        const ticketsBox = $('#supportMyTicketsBox');
        const ticketsList = $('#supportMyTicketsList');

        if (!auth || !gate || !form) return;

        async function loadMyTickets() {
            const { ok, data } = await auth.apiPost({ action: 'my_support_tickets' });
            if (!ok || !data.success || !Array.isArray(data.tickets) || !data.tickets.length) {
                if (ticketsBox) ticketsBox.hidden = true;
                return;
            }
            if (ticketsBox) ticketsBox.hidden = false;
            ticketsList.innerHTML = data.tickets.map(t => {
                const isDone = t.status === 'resolved';
                const prod = PRODUCT_LABELS[t.product] || t.product || 'Hỗ trợ';
                return `
                    <div class="vp-ticket-item">
                        <div class="vp-ticket-head">
                            <strong>#${escapeHtml(t.id)} · ${escapeHtml(prod)}${t.order_code ? ` · ${escapeHtml(t.order_code)}` : ''}</strong>
                            <span class="vp-ticket-badge ${isDone ? 'is-done' : 'is-open'}">${isDone ? 'ĐÃ HỖ TRỢ' : 'ĐANG XỬ LÝ'}</span>
                        </div>
                        <p class="vp-ticket-msg">${escapeHtml(t.message)}</p>
                        <span class="vp-ticket-time">Gửi lúc: ${escapeHtml(formatDate(t.created_at))}</span>
                    </div>
                `;
            }).join('');
        }

        async function syncSupportAuth() {
            const session = await auth.getValidSession();
            const signedIn = Boolean(session && session.user?.id);
            gate.hidden = signedIn;
            form.hidden = !signedIn;

            if (!signedIn) {
                if (ticketsBox) ticketsBox.hidden = true;
                if (successBox) successBox.hidden = true;
                return;
            }

            if (signedInEmail) signedInEmail.textContent = session.user.email;
            if (emailInput) {
                emailInput.value = session.user.email;
                emailInput.readOnly = true;
            }
            if (nameInput && !nameInput.value.trim()) {
                nameInput.value = session.user.fullName || '';
            }
            await loadMyTickets();
        }

        form.addEventListener('submit', async e => {
            e.preventDefault();
            const session = await auth.getValidSession();
            if (!session?.user) {
                await syncSupportAuth();
                notify('Vui lòng đăng nhập tài khoản VIBIO trước khi gửi yêu cầu hỗ trợ!', 'error');
                return;
            }

            const span = submitBtn?.querySelector('span');
            if (submitBtn) submitBtn.disabled = true;
            if (span) span.textContent = 'Đang gửi yêu cầu hỗ trợ...';
            if (successBox) successBox.hidden = true;

            try {
                const { ok, status, data } = await auth.apiPost({
                    action: 'create_support_ticket',
                    fullName: (nameInput?.value || session.user.fullName || '').trim(),
                    product: productSelect?.value || 'premium-combo',
                    orderCode: (orderCodeInput?.value || '').trim(),
                    message: (messageInput?.value || '').trim()
                });

                if (status === 401) {
                    await syncSupportAuth();
                    notify(data.message || 'Phiên đăng nhập hết hạn, vui lòng đăng nhập lại.', 'error');
                    return;
                }

                if (!ok || !data.success) {
                    notify(data.message || 'Không thể gửi yêu cầu hỗ trợ.', 'error');
                    return;
                }

                if (successBox) {
                    successBox.textContent = data.message;
                    successBox.hidden = false;
                }
                notify(data.message, 'success');
                if (messageInput) messageInput.value = '';
                if (orderCodeInput) orderCodeInput.value = '';
                await loadMyTickets();
            } catch {
                notify('Lỗi kết nối máy chủ hỗ trợ, vui lòng thử lại sau.', 'error');
            } finally {
                if (submitBtn) submitBtn.disabled = false;
                if (span) span.textContent = 'Gửi Yêu Cầu Hỗ Trợ Ngay';
            }
        });

        window.addEventListener('vibio-auth-changed', syncSupportAuth);
        syncSupportAuth();
    });
})();

