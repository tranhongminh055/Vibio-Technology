/**
 * VIBIO TECHNOLOGY - DEAD ISLAND SURVIVAL
 * OUTLAST 1 CAMERA ENGINE & ATMOSPHERIC EFFECTS SCRIPT
 */

(function () {
    'use strict';

    // State Variables
    let isNightVision = false;
    let isAudioPlaying = false;
    let currentZoom = 1.0;
    let batteryLevel = 85;
    let audioCtx = null;
    let droneOsc1 = null;
    let droneOsc2 = null;
    let droneGain = null;
    let noiseNode = null;
    let noiseGain = null;

    // DOM Elements
    const body = document.body;
    const hudClock = document.getElementById('hudClock');
    const zoomValue = document.getElementById('zoomValue');
    const batteryFill = document.getElementById('batteryFill');
    const batteryText = document.getElementById('batteryText');
    const hudNvStatus = document.getElementById('hudNvStatus');
    const btnNightVisionToggle = document.getElementById('btnNightVisionToggle');
    const btnHeroNightVision = document.getElementById('btnHeroNightVision');
    const btnAudioToggle = document.getElementById('btnAudioToggle');
    const btnHeroAudio = document.getElementById('btnHeroAudio');
    const audioIcon = document.getElementById('audioIcon');
    const heroAudioTitle = document.getElementById('heroAudioTitle');
    const btnHeroGlitch = document.getElementById('btnHeroGlitch');
    const btnZoomIn = document.getElementById('btnZoomIn');
    const btnZoomOut = document.getElementById('btnZoomOut');
    const lightningFlash = document.getElementById('lightningFlash');
    const outlastBgImg = document.getElementById('outlastBgImg');
    const particlesCanvas = document.getElementById('particlesCanvas');
    const trailerModal = document.getElementById('trailerModal');
    const btnHeroTrailer = document.getElementById('btnHeroTrailer');
    const btnModalClose = document.getElementById('btnModalClose');
    const betaSubscribeForm = document.getElementById('betaSubscribeForm');
    const subResultPanel = document.getElementById('subResultPanel');
    const resultMsg = document.getElementById('resultMsg');
    const betaCodeDisplay = document.getElementById('betaCodeDisplay');
    const btnCopyCode = document.getElementById('btnCopyCode');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const toastContainer = document.getElementById('toastContainer');

    /* ==========================================================================
       1. WEB AUDIO API - HORROR SOUNDSCAPE & CAMERA SFX SYNTHESIZER
       ========================================================================== */
    function initAudioContext() {
        if (!audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContextClass();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }

    // Camcorder Night Vision Switch Click Sound
    function playCameraClick() {
        try {
            initAudioContext();
            const now = audioCtx.currentTime;

            // Click oscillator (mechanical camera click)
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(isNightVision ? 880 : 1240, now);
            osc.frequency.exponentialRampToValueAtTime(140, now + 0.08);

            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start(now);
            osc.stop(now + 0.09);

            // High frequency infrared sensor beep
            const beep = audioCtx.createOscillator();
            const beepGain = audioCtx.createGain();
            beep.type = 'sine';
            beep.frequency.setValueAtTime(2400, now + 0.04);
            beepGain.gain.setValueAtTime(0.08, now + 0.04);
            beepGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

            beep.connect(beepGain);
            beepGain.connect(audioCtx.destination);

            beep.start(now + 0.04);
            beep.stop(now + 0.13);
        } catch (e) {
            console.warn('Audio click error:', e);
        }
    }

    // Static Glitch Crackle Sound
    function playGlitchSound() {
        try {
            initAudioContext();
            const bufferSize = audioCtx.sampleRate * 0.25;
            const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }

            const noise = audioCtx.createBufferSource();
            noise.buffer = buffer;

            const filter = audioCtx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.value = 1800;
            filter.Q.value = 3;

            const gain = audioCtx.createGain();
            gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.24);

            noise.connect(filter);
            filter.connect(gain);
            gain.connect(audioCtx.destination);

            noise.start();
        } catch (e) {
            console.warn('Glitch sound error:', e);
        }
    }

    // Ambient Outlast Drone Synthesizer (Binaural Sub-bass + Tape Hiss)
    function toggleHorrorSoundscape() {
        initAudioContext();

        if (isAudioPlaying) {
            // Stop sound
            if (droneGain) {
                droneGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
                setTimeout(() => {
                    if (droneOsc1) { droneOsc1.stop(); droneOsc1.disconnect(); droneOsc1 = null; }
                    if (droneOsc2) { droneOsc2.stop(); droneOsc2.disconnect(); droneOsc2 = null; }
                    if (noiseNode) { noiseNode.stop(); noiseNode.disconnect(); noiseNode = null; }
                }, 500);
            }
            isAudioPlaying = false;
            updateAudioUI(false);
            showToast('Đã tắt âm thanh không gian kinh dị.');
        } else {
            // Start horror drone
            const now = audioCtx.currentTime;

            // Low frequency sub-drone
            droneOsc1 = audioCtx.createOscillator();
            droneOsc2 = audioCtx.createOscillator();
            droneGain = audioCtx.createGain();

            droneOsc1.type = 'sawtooth';
            droneOsc1.frequency.setValueAtTime(46.0, now); // Low F
            droneOsc2.type = 'sine';
            droneOsc2.frequency.setValueAtTime(49.5, now); // Detuned for sinister binaural rumble

            const lowpass = audioCtx.createBiquadFilter();
            lowpass.type = 'lowpass';
            lowpass.frequency.setValueAtTime(140, now);

            droneGain.gain.setValueAtTime(0.001, now);
            droneGain.gain.exponentialRampToValueAtTime(0.18, now + 1.2);

            droneOsc1.connect(lowpass);
            droneOsc2.connect(lowpass);
            lowpass.connect(droneGain);
            droneGain.connect(audioCtx.destination);

            droneOsc1.start(now);
            droneOsc2.start(now);

            // Camcorder tape hiss (pink/filtered noise)
            const bufferSize = audioCtx.sampleRate * 2;
            const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }

            noiseNode = audioCtx.createBufferSource();
            noiseNode.buffer = buffer;
            noiseNode.loop = true;

            const noiseFilter = audioCtx.createBiquadFilter();
            noiseFilter.type = 'bandpass';
            noiseFilter.frequency.setValueAtTime(1200, now);
            noiseFilter.Q.value = 0.8;

            noiseGain = audioCtx.createGain();
            noiseGain.gain.setValueAtTime(0.02, now);

            noiseNode.connect(noiseFilter);
            noiseFilter.connect(noiseGain);
            noiseGain.connect(audioCtx.destination);

            noiseNode.start(now);

            isAudioPlaying = true;
            updateAudioUI(true);
            showToast('🔊 Đang phát âm thanh không gian kinh dị đảo hoang...');
        }
    }

    function updateAudioUI(playing) {
        if (audioIcon) audioIcon.textContent = playing ? '🔊' : '🔇';
        if (heroAudioTitle) heroAudioTitle.textContent = playing ? 'TẮT ÂM THANH KINH DỊ' : 'BẬT ÂM THANH KINH DỊ';
        if (btnAudioToggle) {
            btnAudioToggle.style.borderColor = playing ? 'var(--nv-green)' : '';
            btnAudioToggle.style.color = playing ? 'var(--nv-green)' : '#fff';
        }
    }

    /* ==========================================================================
       2. NIGHT VISION TOGGLE
       ========================================================================== */
    function toggleNightVision() {
        isNightVision = !isNightVision;
        body.classList.toggle('night-vision-active', isNightVision);

        playCameraClick();

        if (hudNvStatus) {
            hudNvStatus.textContent = isNightVision ? 'NIGHT VISION [HỒNG NGOẠI]' : 'CHẾ ĐỘ THƯỜNG';
            hudNvStatus.style.color = isNightVision ? 'var(--nv-green)' : '#94a3b8';
        }

        const heroBtnTitle = btnHeroNightVision?.querySelector('strong');
        if (heroBtnTitle) {
            heroBtnTitle.textContent = isNightVision ? 'TẮT NIGHT VISION' : 'BẬT NIGHT VISION';
        }

        // Trigger brief static glitch on mode change
        triggerGlitch(false);

        showToast(isNightVision ? '👁️ Đã kích hoạt Chế độ Nhìn Đêm Hồng Ngoại!' : 'Đã chuyển về chế độ camera thông thường.');
    }

    /* ==========================================================================
       3. ZOOM CONTROLLER
       ========================================================================== */
    function setZoom(val) {
        currentZoom = Math.min(Math.max(val, 1.0), 3.5);
        currentZoom = Math.round(currentZoom * 10) / 10;
        document.documentElement.style.setProperty('--cam-zoom', currentZoom);
        if (zoomValue) zoomValue.textContent = currentZoom.toFixed(1) + 'x';
    }

    function zoomIn() {
        setZoom(currentZoom + 0.3);
        playCameraClick();
    }

    function zoomOut() {
        setZoom(currentZoom - 0.3);
        playCameraClick();
    }

    /* ==========================================================================
       4. GLITCH TRIGGER
       ========================================================================== */
    function triggerGlitch(showToastMsg = true) {
        body.classList.add('glitch-active');
        playGlitchSound();
        setTimeout(() => {
            body.classList.remove('glitch-active');
        }, 700);

        if (showToastMsg) {
            showToast('⚡ Nhiễu sóng từ trường camera sinh tồn!');
        }
    }

    /* ==========================================================================
       5. REAL-TIME CAMCORDER CLOCK & BATTERY DRAIN
       ========================================================================== */
    function updateClock() {
        const now = new Date();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, '0');
        const d = String(now.getDate()).padStart(2, '0');
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');

        if (hudClock) {
            hudClock.textContent = `${y}-${m}-${d} ${hh}:${mm}:${ss}`;
        }
    }

    function drainBattery() {
        // Night vision drains battery faster
        const drainAmount = isNightVision ? 0.8 : 0.2;
        batteryLevel = Math.max(batteryLevel - drainAmount, 5);
        const displayVal = Math.round(batteryLevel);

        if (batteryFill) {
            batteryFill.style.width = displayVal + '%';
            if (displayVal <= 20) {
                batteryFill.style.background = 'var(--accent-red)';
            } else {
                batteryFill.style.background = 'var(--nv-green)';
            }
        }
        if (batteryText) {
            batteryText.textContent = displayVal + '%';
        }
    }

    /* ==========================================================================
       6. PERIODIC LIGHTNING FLASH
       ========================================================================== */
    function scheduleLightning() {
        const delay = Math.random() * 15000 + 12000; // 12 to 27 seconds
        setTimeout(() => {
            if (lightningFlash) {
                lightningFlash.classList.add('flash-active');
                setTimeout(() => {
                    lightningFlash.classList.remove('flash-active');
                }, 400);
            }
            scheduleLightning();
        }, delay);
    }

    /* ==========================================================================
       7. CANVAS PARTICLES: FLOATING SPORES, ASH & DUST
       ========================================================================== */
    function initParticles() {
        if (!particlesCanvas) return;
        const ctx = particlesCanvas.getContext('2d');
        let width = particlesCanvas.width = window.innerWidth;
        let height = particlesCanvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = particlesCanvas.width = window.innerWidth;
            height = particlesCanvas.height = window.innerHeight;
        });

        const numParticles = Math.min(Math.floor(width / 20), 70);
        const particles = [];

        for (let i = 0; i < numParticles; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 2.2 + 0.6,
                vx: (Math.random() - 0.5) * 0.4,
                vy: -(Math.random() * 0.5 + 0.2), // float upward
                alpha: Math.random() * 0.7 + 0.2,
                alphaSpeed: (Math.random() - 0.5) * 0.015
            });
        }

        let mouseX = width / 2;
        let mouseY = height / 2;
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animate() {
            ctx.clearRect(0, 0, width, height);

            const particleColor = isNightVision ? '0, 255, 102' : '230, 240, 255';

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                p.x += p.vx;
                p.y += p.vy;
                p.alpha += p.alphaSpeed;

                if (p.alpha <= 0.1 || p.alpha >= 0.8) {
                    p.alphaSpeed = -p.alphaSpeed;
                }

                // Interactive slight repel from cursor
                const dx = p.x - mouseX;
                const dy = p.y - mouseY;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    p.x += (dx / dist) * 1.5;
                    p.y += (dy / dist) * 1.5;
                }

                // Wrap around edges
                if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
                if (p.x < -10) p.x = width + 10;
                if (p.x > width + 10) p.x = -10;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${particleColor}, ${Math.max(0.1, p.alpha)})`;
                ctx.shadowBlur = isNightVision ? 8 : 4;
                ctx.shadowColor = isNightVision ? '#00ff66' : '#ffffff';
                ctx.fill();
            }

            requestAnimationFrame(animate);
        }

        animate();
    }

    /* ==========================================================================
       8. MOUSE PARALLAX EFFECT ON BACKGROUND
       ========================================================================== */
    function initParallax() {
        if (!outlastBgImg) return;
        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;

        window.addEventListener('mousemove', (e) => {
            const xOffset = (e.clientX / window.innerWidth) - 0.5;
            const yOffset = (e.clientY / window.innerHeight) - 0.5;
            targetX = xOffset * 25; // 25px max movement
            targetY = yOffset * 20;
        });

        function updateParallax() {
            currentX += (targetX - currentX) * 0.05;
            currentY += (targetY - currentY) * 0.05;

            outlastBgImg.style.marginLeft = `${currentX}px`;
            outlastBgImg.style.marginTop = `${currentY}px`;

            requestAnimationFrame(updateParallax);
        }

        updateParallax();
    }

    /* ==========================================================================
       9. CLOSED BETA FORM SUBMISSION (AJAX TO ASP.NET CORE)
       ========================================================================== */
    function initBetaForm() {
        if (!betaSubscribeForm) return;

        // Platform radio pills click handler
        const pills = document.querySelectorAll('.platform-pill');
        pills.forEach(pill => {
            pill.addEventListener('click', () => {
                pills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
            });
        });

        betaSubscribeForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            const submitBtn = document.getElementById('btnSubSubmit');
            const emailInput = document.getElementById('subEmail');
            const email = emailInput?.value.trim();

            if (!email) {
                showToast('Vui lòng nhập địa chỉ email hợp lệ!', 'error');
                return;
            }

            // Show loading state
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.querySelector('.btn-submit-text').textContent = 'ĐANG ĐĂNG KÝ...';
            }

            try {
                const formData = new FormData(betaSubscribeForm);

                const response = await fetch('/Home/Subscribe', {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                const data = await response.json();

                if (data.success) {
                    showToast('🎉 Đăng ký thành công! Đã cấp mã Closed Beta!', 'success');

                    if (subResultPanel) {
                        subResultPanel.style.display = 'block';
                        subResultPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                    if (resultMsg) resultMsg.textContent = data.message;
                    if (betaCodeDisplay) betaCodeDisplay.textContent = data.code || 'VIBIO-BETA-7491X';

                    betaSubscribeForm.reset();
                } else {
                    showToast(data.message || 'Có lỗi xảy ra, vui lòng thử lại.', 'error');
                }
            } catch (err) {
                console.warn('Backend offline, using client-side beta key generation:', err);
                const clientBetaCode = 'VIBIO-BETA-' + Math.random().toString(36).substring(2, 10).toUpperCase();
                showToast('🎉 Đăng ký thành công! Đã cấp mã Closed Beta!', 'success');
                if (subResultPanel) {
                    subResultPanel.style.display = 'block';
                    subResultPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
                if (resultMsg) resultMsg.textContent = `Đăng ký thành công cho ${email}! Mã Closed Beta độc quyền của bạn đã sẵn sàng.`;
                if (betaCodeDisplay) betaCodeDisplay.textContent = clientBetaCode;
                betaSubscribeForm.reset();
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.querySelector('.btn-submit-text').textContent = 'NHẬN MÃ BETA';
                }
            }
        });

        if (btnCopyCode) {
            btnCopyCode.addEventListener('click', () => {
                const code = betaCodeDisplay?.textContent?.trim();
                if (code) {
                    navigator.clipboard.writeText(code).then(() => {
                        showToast('📋 Đã sao chép mã Beta vào khay nhớ tạm: ' + code, 'success');
                    }).catch(() => {
                        showToast('Không thể sao chép tự động, vui lòng chọn thủ công.');
                    });
                }
            });
        }
    }

    /* ==========================================================================
       10. MODAL / TRAILER PREVIEW
       ========================================================================== */
    function initTrailerModal() {
        function openModal() {
            if (trailerModal) {
                trailerModal.classList.add('modal-active');
                playCameraClick();
            }
        }

        function closeModal() {
            if (trailerModal) {
                trailerModal.classList.remove('modal-active');
            }
        }

        btnHeroTrailer?.addEventListener('click', openModal);
        btnModalClose?.addEventListener('click', closeModal);

        trailerModal?.addEventListener('click', (e) => {
            if (e.target === trailerModal) closeModal();
        });

        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && trailerModal?.classList.contains('modal-active')) {
                closeModal();
            }
        });
    }

    /* ==========================================================================
       11. TOAST NOTIFICATIONS HELPER
       ========================================================================== */
    function showToast(message, type = 'info') {
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast-item ${type === 'success' ? 'toast-success' : ''}`;
        toast.textContent = message;

        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = 'all 0.4s ease';
            setTimeout(() => toast.remove(), 400);
        }, 3800);
    }

    /* ==========================================================================
       12. MOBILE NAVIGATION TOGGLE
       ========================================================================== */
    function initNavigation() {
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('mobile-open');
            });

            navMenu.querySelectorAll('.nav-item').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('mobile-open');
                });
            });
        }
    }

    /* ==========================================================================
       13. COMMUNITY TRIGGERS
       ========================================================================== */
    function initCommunityTriggers() {
        document.querySelectorAll('.community-trigger').forEach(el => {
            el.addEventListener('click', () => {
                const type = el.getAttribute('data-type') || 'cộng đồng';
                showToast(`🔗 Đang kết nối tới kênh ${type.toUpperCase()} của VIBIO Technology...`);
            });
        });
    }

    /* ==========================================================================
       14. KEYBOARD SHORTCUTS FOR OUTLAST HUD
       ========================================================================== */
    function initKeyShortcuts() {
        window.addEventListener('keydown', (e) => {
            // Ignore if typing in input
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

            // 'F' or 'N' for Night Vision
            if (e.key === 'f' || e.key === 'F' || e.key === 'n' || e.key === 'N') {
                toggleNightVision();
            }
            // '+' or '=' for Zoom in
            if (e.key === '+' || e.key === '=') {
                zoomIn();
            }
            // '-' for Zoom out
            if (e.key === '-') {
                zoomOut();
            }
            // 'G' for Glitch
            if (e.key === 'g' || e.key === 'G') {
                triggerGlitch();
            }
            // 'M' for Mute/Audio toggle
            if (e.key === 'm' || e.key === 'M') {
                toggleHorrorSoundscape();
            }
        });
    }

    /* ==========================================================================
       15. INITIALIZATION ON DOM READY
       ========================================================================== */
    document.addEventListener('DOMContentLoaded', () => {
        // Clock
        updateClock();
        setInterval(updateClock, 1000);

        // Battery
        setInterval(drainBattery, 30000);

        // Controls
        btnNightVisionToggle?.addEventListener('click', toggleNightVision);
        btnHeroNightVision?.addEventListener('click', toggleNightVision);
        btnAudioToggle?.addEventListener('click', toggleHorrorSoundscape);
        btnHeroAudio?.addEventListener('click', toggleHorrorSoundscape);
        btnHeroGlitch?.addEventListener('click', () => triggerGlitch(true));
        btnZoomIn?.addEventListener('click', zoomIn);
        btnZoomOut?.addEventListener('click', zoomOut);

        // Subsystems
        scheduleLightning();
        initParticles();
        initParallax();
        initBetaForm();
        initTrailerModal();
        initNavigation();
        initCommunityTriggers();
        initKeyShortcuts();

        console.log('%c[VIBIO TECHNOLOGY]%c Dead Island Survival Horror Engine Initialized.', 'color: #e50914; font-weight: bold;', 'color: #00ff66;');
    });
})();
