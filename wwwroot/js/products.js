/**
 * VIBIO TECHNOLOGY — Product Discovery Interactive Engine
 * Search (⌘K), Category Filter, Sort, Grid/List View, Favorites & Parallax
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

    function openDemo() {
        if (typeof window.vibioOpenDemoModal === 'function') {
            window.vibioOpenDemoModal();
        }
    }

    function initCatalogFilter() {
        const grid = $('#productCatalogGrid');
        if (!grid) return;

        const cards = $$('.pc-card', grid);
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

            // Sort visible cards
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

            // Animate meter fills for visible cards
            visible.forEach(c => {
                $$('[data-width]', c).forEach(bar => {
                    const w = bar.getAttribute('data-width');
                    if (w) bar.style.width = w;
                });
            });

            // Update count badge & empty state
            if (countDisplay) {
                const num = String(visible.length).padStart(2, '0');
                countDisplay.textContent = `${num} / 24`;
            }
            if (emptyState) {
                emptyState.hidden = visible.length > 0;
            }
            if (clearBtn) {
                clearBtn.hidden = query.length === 0;
            }
        }

        // Category pills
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

        // Search input + ⌘K / Ctrl+K shortcut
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

        // Reset button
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

        // Sort dropdown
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

        // View toggle (Grid / List)
        viewBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const mode = btn.dataset.view;
                viewBtns.forEach(b => b.classList.toggle('active', b === btn));
                grid.classList.toggle('is-list-view', mode === 'list');
            });
        });
    }

    function initInteractions() {
        // Favorite heart toggle
        const heartBtn = $('#pfHeartBtn');
        if (heartBtn) {
            heartBtn.addEventListener('click', () => {
                const fav = heartBtn.classList.toggle('is-favorited');
                heartBtn.setAttribute('aria-pressed', String(fav));
                notify(
                    fav
                        ? 'Đã lưu Vibio Cloud Platform vào danh sách yêu thích!'
                        : 'Đã bỏ lưu Vibio Cloud Platform khỏi yêu thích.',
                    fav ? 'success' : 'info'
                );
            });
        }

        // Trial / Demo buttons
        $$('[data-action="trial"]').forEach(btn => {
            btn.addEventListener('click', () => {
                const name = btn.dataset.product || 'VIBIO Cloud Platform';
                notify(`Đang khởi tạo bản dùng thử 14 ngày cho ${name}...`, 'success');
                openDemo();
            });
        });

        $$('[data-action="demo"]').forEach(btn => {
            btn.addEventListener('click', () => {
                notify('Đội ngũ kỹ sư giải pháp VIBIO sẵn sàng đặt lịch demo 1-1 với bạn!', 'success');
                openDemo();
            });
        });

        // Product card action buttons
        $$('.pc-arrow-btn, .pc-explore-pill-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const name = btn.dataset.product || 'Sản phẩm VIBIO';
                notify(`Đang mở thông số & demo trực tiếp cho ${name}...`, 'info');
                openDemo();
            });
        });

        // Pricing plan buttons
        $$('[data-plan]').forEach(btn => {
            btn.addEventListener('click', () => {
                const plan = btn.dataset.plan;
                notify(`Đã chọn gói ${plan}! Vui lòng liên hệ hoặc tải bản trải nghiệm ngay.`, 'success');
                openDemo();
            });
        });

        // Hero live FPS readout subtle jitter
        const fpsEl = $('#phLiveFps');
        if (fpsEl) {
            setInterval(() => {
                fpsEl.textContent = String(142 + Math.round(Math.random() * 4));
            }, 1400);
        }

        // Hero 3D holographic core subtle pointer parallax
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

    document.addEventListener('DOMContentLoaded', () => {
        initCatalogFilter();
        initInteractions();
    });
})();

