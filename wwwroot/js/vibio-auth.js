/**
 * VIBIO TECHNOLOGY — Global MySQL-Primary Auth Client
 * Authenticates directly against Aiven MySQL (vibio_users) via vibio-premium-api (PBKDF2 + HS256 JWT),
 * manages local session, strict Bearer JWT calls & global navbar sync.
 */
(function () {
    'use strict';

    const PREMIUM_API_URL = 'https://gaicbertjixqvxrjxvdm.supabase.co/functions/v1/vibio-premium-api';
    const SESSION_KEY = 'vibio_auth_session_v1';
    const LEGACY_STORAGE_KEYS = [
        'vibio_premium_combo_v1',
        'vibio_premium_combo_v2',
        'vibio_premium_pending_v2'
    ];

    function readSession() {
        try {
            const raw = localStorage.getItem(SESSION_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (!parsed || !parsed.accessToken || !parsed.user?.id) return null;
            if (parsed.expiresAt && Date.now() >= parsed.expiresAt) {
                clearSessionStorage();
                return null;
            }
            return parsed;
        } catch {
            return null;
        }
    }

    function saveSession(accessToken, expiresAt, user) {
        if (!accessToken || !user?.id) return null;
        const session = {
            accessToken,
            expiresAt: Number(expiresAt) || (Date.now() + 7 * 24 * 3600 * 1000),
            user: {
                id: String(user.id),
                email: String(user.email || '').toLowerCase(),
                fullName: String(user.fullName || user.email || 'Khách hàng VIBIO')
            }
        };
        LEGACY_STORAGE_KEYS.forEach(k => { try { localStorage.removeItem(k); } catch { } });
        try { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch { }
        syncNavbar();
        window.dispatchEvent(new CustomEvent('vibio-auth-changed', { detail: session }));
        return session;
    }

    function clearSessionStorage() {
        try { localStorage.removeItem(SESSION_KEY); } catch { }
        LEGACY_STORAGE_KEYS.forEach(k => { try { localStorage.removeItem(k); } catch { } });
        syncNavbar();
        window.dispatchEvent(new CustomEvent('vibio-auth-changed', { detail: null }));
    }

    async function getValidSession() {
        return readSession();
    }

    async function login(email, password) {
        try {
            const res = await fetch(PREMIUM_API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'auth_login',
                    email: String(email || '').trim().toLowerCase(),
                    password: String(password || '')
                })
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.success || !data.accessToken || !data.user) {
                return { ok: false, message: data.message || 'Email hoặc mật khẩu chưa chính xác!' };
            }
            const session = saveSession(data.accessToken, data.expiresAt, data.user);
            return { ok: true, session };
        } catch {
            return { ok: false, message: 'Không thể kết nối máy chủ đăng nhập. Vui lòng thử lại.' };
        }
    }

    async function register(fullName, email, password) {
        try {
            const res = await fetch(PREMIUM_API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'auth_register',
                    fullName: String(fullName || '').trim(),
                    email: String(email || '').trim().toLowerCase(),
                    password: String(password || '')
                })
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.success || !data.accessToken || !data.user) {
                return { ok: false, message: data.message || 'Không thể đăng ký tài khoản.' };
            }
            const session = saveSession(data.accessToken, data.expiresAt, data.user);
            return { ok: true, session };
        } catch {
            return { ok: false, message: 'Không thể kết nối máy chủ đăng ký. Vui lòng thử lại.' };
        }
    }

    async function logout() {
        clearSessionStorage();
    }

    async function apiPost(payload) {
        const session = readSession();
        const headers = { 'Content-Type': 'application/json' };
        if (session?.accessToken) {
            headers['Authorization'] = `Bearer ${session.accessToken}`;
        }
        const res = await fetch(PREMIUM_API_URL, {
            method: 'POST',
            headers,
            body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));
        if (res.status === 401 && data.code === 'AUTH_REQUIRED' && session) {
            clearSessionStorage();
        }
        return { ok: res.ok, status: res.status, data };
    }

    function syncNavbar() {
        const btn = document.getElementById('navAccountBtn');
        if (!btn) return;
        const label = btn.querySelector('.nav-account-label');
        const dot = btn.querySelector('.nav-account-dot');
        const session = readSession();
        if (session?.user) {
            const parts = (session.user.fullName || session.user.email || 'Tài khoản').trim().split(/\s+/);
            const shortName = parts.length > 1 ? parts[parts.length - 1] : parts[0];
            btn.classList.add('is-signed-in');
            btn.title = `Tài khoản VIBIO: ${session.user.email}`;
            if (label) label.textContent = shortName.slice(0, 14);
            if (dot) dot.hidden = false;
        } else {
            btn.classList.remove('is-signed-in');
            btn.title = 'Đăng nhập / Đăng ký tài khoản VIBIO';
            if (label) label.textContent = 'Đăng Nhập';
            if (dot) dot.hidden = true;
        }
    }

    window.vibioAuth = {
        API_URL: PREMIUM_API_URL,
        getSession: readSession,
        getValidSession,
        login,
        register,
        logout,
        apiPost,
        syncNavbar
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', syncNavbar);
    } else {
        syncNavbar();
    }
})();
