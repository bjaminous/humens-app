import { Store } from '../store.js';
import { calculateProfile, getCapsuleRecommendation } from '../utils/engine.js';

export function Ritual(app) {
    let activeTab = 'smell';
    let timer = null;
    let timeLeft = 30;
    let isPlaying = false;
    let breathingState = 'inhale'; // inhale, hold, exhale

    const profile = calculateProfile(Store.state.userProfile.answers);
    const capsule = getCapsuleRecommendation(profile);

    const tabs = [
        { id: 'smell', label: 'ODORAT', icon: '👃' },
        { id: 'sound', label: 'SON', icon: '🔊' },
        { id: 'vision', label: 'VUE', icon: '👁️' },
        { id: 'touch', label: 'TOUCHER', icon: '🖐️' },
        { id: 'mind', label: 'ESPRIT', icon: '🧠' }
    ];

    const startTimer = (duration, onTick, onComplete) => {
        clearInterval(timer);
        timeLeft = duration;
        onTick(timeLeft);
        timer = setInterval(() => {
            timeLeft--;
            onTick(timeLeft);
            if (timeLeft <= 0) {
                clearInterval(timer);
                if (onComplete) onComplete();
            }
        }, 1000);
    };

    const stopTimer = () => {
        clearInterval(timer);
    };

    const togglePlay = (el) => {
        isPlaying = !isPlaying;
        const btn = el.querySelector('.btn-play-pause');
        if (btn) btn.innerHTML = isPlaying ? '⏸' : '▶';

        const waves = el.querySelectorAll('.wave-bar');
        waves.forEach(w => isPlaying ? w.classList.add('animate') : w.classList.remove('animate'));
    };

    const render = () => {
        const currentIdx = tabs.findIndex(t => t.id === activeTab);
        const progress = ((currentIdx + 1) / tabs.length) * 100;

        return `
            <div class="ritual-container ${Store.state.a11y.reducedMotion ? 'reduced-motion' : ''}">
                <header class="ritual-header">
                    <button class="btn-close" id="btn-ritual-close" aria-label="Quitter le rituel">╳</button>
                    <div class="ritual-title">
                        <span class="ritual-tag">${capsule.name.toUpperCase()}</span>
                        <h2>Rituel des 5 Sens</h2>
                    </div>
                </header>

                <nav class="ritual-tabs" role="tablist">
                    ${tabs.map(tab => `
                        <button class="tab-item ${activeTab === tab.id ? 'active' : ''}" 
                                data-tab="${tab.id}" 
                                role="tab" 
                                aria-selected="${activeTab === tab.id}"
                                aria-label="${tab.label}">
                            <span class="tab-icon" aria-hidden="true">${tab.icon}</span>
                            <span class="tab-label">${tab.label}</span>
                        </button>
                    `).join('')}
                </nav>

                <main class="ritual-content">
                    <div class="sensory-view" id="view-${activeTab}">
                        ${renderTabContent(activeTab)}
                    </div>
                </main>

                <footer class="ritual-footer">
                    <div class="ritual-progress" role="progressbar" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100">
                        <div class="progress-segment" style="width: ${progress}%"></div>
                    </div>
                    <button class="btn-gold" id="btn-next-sense">
                        ${activeTab === 'mind' ? 'TERMINER LE RITUEL' : 'SENS SUIVANT'}
                    </button>
                </footer>
            </div>
        `;
    };

    const renderTabContent = (tabId) => {
        switch (tabId) {
            case 'smell': return `
                <div class="tab-smell">
                    <div class="timer-display" id="ritual-timer">00:30</div>
                    <h3 class="instruction-title">L'Essence du Moment</h3>
                    <p class="instruction-text">Respirez profondément les notes de <strong>${capsule.notes.join(', ')}</strong>. Laissez le parfum envahir vos sens.</p>
                    <div class="pulse-points-diagram">
                        <div class="pulse-point animate" style="top: 20%; left: 45%;"></div>
                        <div class="pulse-point animate" style="top: 75%; left: 35%;"></div>
                        <div class="pulse-point animate" style="top: 75%; left: 60%;"></div>
                    </div>
                </div>
            `;
            case 'sound': return `
                <div class="tab-sound">
                    <div class="sound-player">
                        <div class="sound-wave">
                            ${Array(15).fill(0).map((_, i) => `<div class="wave-bar" style="height: ${10 + Math.random() * 30}px; animation-delay: ${i * 0.1}s"></div>`).join('')}
                        </div>
                        <h3 class="instruction-title">Immersion Sonore</h3>
                        <p class="instruction-text">Écoutez la fréquence vibratoire associée à <strong>${capsule.name}</strong>.</p>
                        <button class="btn-play-pause" id="btn-toggle-sound" aria-label="Lire ou mettre en pause l'ambiance sonore">▶</button>
                    </div>
                </div>
            `;
            case 'vision': return `
                <div class="tab-vision">
                    <div class="abstract-visual" style="--glow-color: ${capsule.color}"></div>
                    <h3 class="instruction-title">Aura Visuelle</h3>
                    <p class="instruction-text">Focalisez votre regard sur les couleurs changeantes. Laissez vos pensées défiler comme des nuages.</p>
                </div>
            `;
            case 'touch': return `
                <div class="tab-touch">
                    <div class="pulse-points-diagram" id="touch-area">
                         <div class="pulse-point" style="top: 50%; left: 50%; width: 100px; height: 100px; margin: -50px; opacity: 0.1"></div>
                    </div>
                    <h3 class="instruction-title">Ancrage Physique</h3>
                    <p class="instruction-text">Touchez le capot de votre flacon HUMENS. Ressentez sa texture et sa fraîcheur. Tapotez doucement pour activer le retour sensoriel.</p>
                </div>
            `;
            case 'mind': return `
                <div class="tab-mind">
                    <div class="breathing-circle" id="breathing-app">
                        <div class="breathing-inner"></div>
                        <span class="breathing-label" id="breathing-text">Inspirez</span>
                    </div>
                    <div class="timer-display" id="mind-timer">02:00</div>
                    <h3 class="instruction-title">Clarté Mentale</h3>
                    <p class="instruction-text">Harmonisez votre respiration avec le cercle de lumière.</p>
                </div>
            `;
        }
    };

    const attachEvents = (el) => {
        el.querySelector('#btn-ritual-close').addEventListener('click', () => {
            stopTimer();
            app.showScreen('home');
        });

        el.querySelectorAll('.tab-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                stopTimer();
                activeTab = e.currentTarget.dataset.tab;
                renderTo(el);
            });
        });

        el.querySelector('#btn-next-sense').addEventListener('click', () => {
            const currentIdx = tabs.findIndex(t => t.id === activeTab);
            if (currentIdx < tabs.length - 1) {
                activeTab = tabs[currentIdx + 1].id;
                renderTo(el);
            } else {
                completeRitual();
            }
        });

        // Tab Specific Logic
        if (activeTab === 'smell') {
            const timerEl = el.querySelector('#ritual-timer');
            startTimer(30, (time) => {
                if (timerEl) timerEl.textContent = `00:${time.toString().padStart(2, '0')}`;
            });
        }

        if (activeTab === 'sound') {
            el.querySelector('#btn-toggle-sound').addEventListener('click', () => togglePlay(el));
        }

        if (activeTab === 'touch') {
            const touchArea = el.querySelector('#touch-area');
            touchArea.addEventListener('click', () => {
                if ('vibrate' in navigator) navigator.vibrate(50);
                const p = document.createElement('div');
                p.className = 'pulse-point animate';
                p.style.top = '50%'; p.style.left = '50%';
                touchArea.appendChild(p);
                setTimeout(() => p.remove(), 2000);
            });
        }

        if (activeTab === 'mind') {
            const timerEl = el.querySelector('#mind-timer');
            const breathingCircle = el.querySelector('#breathing-app');
            const breathingText = el.querySelector('#breathing-text');

            let mTime = 120;
            startTimer(120, (time) => {
                const mins = Math.floor(time / 60);
                const secs = time % 60;
                if (timerEl) timerEl.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;

                // Breathing cycle (8s: 4s inhale, 4s exhale)
                const cyclePos = time % 8;
                if (cyclePos > 4) {
                    breathingCircle.classList.add('inhale');
                    breathingCircle.classList.remove('exhale');
                    breathingText.textContent = 'Inspirez';
                } else {
                    breathingCircle.classList.add('exhale');
                    breathingCircle.classList.remove('inhale');
                    breathingText.textContent = 'Expirez';
                }
            });
        }
    };

    const completeRitual = () => {
        stopTimer();
        Store.completeRitual({
            capsuleName: capsule.name,
            emotion: profile.dominant,
            duration: 5 // minutes
        });

        // Instant Feedback
        if (Store.state.demoMode) {
            app.showScreen('journal');
            return;
        }

        app.showScreen('journal', {
            isNewEntry: true,
            emotion: profile.dominant,
            capsule: capsule.name
        });
    };

    const renderTo = (el) => {
        el.innerHTML = render();
        attachEvents(el);
    };

    return { renderTo };
}
