import { Store } from '../store.js';
import { Navigation } from '../components/Navigation.js';

export function Profile(app) {
    const nav = Navigation(app, 'profile');
    const streak = Store.state.streak;
    const favorites = Store.state.favorites;
    const a11y = Store.state.a11y;

    const emotions = ['joy', 'calm', 'stress', 'energy', 'dreamy', 'inspired'];

    const calculateDNA = () => {
        const counts = {};
        emotions.forEach(e => counts[e] = 0);

        Store.state.journal.forEach(entry => {
            const emo = (entry.emotion || entry.dominantEmotion || '').toLowerCase();
            if (counts.hasOwnProperty(emo)) counts[emo]++;
        });

        const max = Math.max(...Object.values(counts), 1);
        return emotions.map((emo, i) => {
            const angle = (i / emotions.length) * Math.PI * 2;
            const radius = 20 + (counts[emo] / max) * 70;
            const x = 100 + radius * Math.cos(angle - Math.PI / 2);
            const y = 100 + radius * Math.sin(angle - Math.PI / 2);
            return `${x},${y}`;
        }).join(' ');
    };

    const render = () => `
        <div class="profile-container ${Store.state.a11y.highContrast ? 'a11y-high-contrast' : ''}">
            <header class="profile-header">
                <div class="avatar-placeholder">H</div>
                <div class="user-info">
                    <h1 class="profile-name">Votre Esprit</h1>
                    <span class="user-id">#${Math.floor(Math.random() * 9000) + 1000}</span>
                </div>
            </header>

            <section class="profile-stats">
                <div class="stat-item">
                    <span class="stat-value">${streak.count}</span>
                    <span class="stat-label">JOURS DE SÉRIE</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">${Store.state.journal.length}</span>
                    <span class="stat-label">RITUELS</span>
                </div>
            </section>

            <section class="dna-section">
                <h2 class="section-title">ADN ÉMOTIONNEL</h2>
                <div class="dna-chart">
                    <svg viewBox="0 0 200 200">
                        <!-- Grid -->
                        ${[20, 40, 60, 80].map(r => `<circle cx="100" cy="100" r="${r}" fill="none" stroke="rgba(245, 240, 232, 0.05)" stroke-width="1" />`).join('')}
                        ${emotions.map((_, i) => {
        const angle = (i / emotions.length) * Math.PI * 2;
        const x2 = 100 + 90 * Math.cos(angle - Math.PI / 2);
        const y2 = 100 + 90 * Math.sin(angle - Math.PI / 2);
        return `<line x1="100" y1="100" x2="${x2}" y2="${y2}" stroke="rgba(245, 240, 232, 0.05)" stroke-width="1" />`;
    }).join('')}
                        <!-- Labels -->
                        ${emotions.map((emo, i) => {
        const angle = (i / emotions.length) * Math.PI * 2;
        const x = 100 + 105 * Math.cos(angle - Math.PI / 2);
        const y = 100 + 105 * Math.sin(angle - Math.PI / 2);
        return `<text x="${x}" y="${y}" text-anchor="middle" fill="var(--text-secondary)" font-size="8">${emo.toUpperCase()}</text>`;
    }).join('')}
                        <!-- Data Polygon -->
                        <polygon points="${calculateDNA()}" fill="rgba(201, 168, 76, 0.3)" stroke="var(--color-gold)" stroke-width="2" />
                    </svg>
                </div>
            </section>

            <section class="favorites-section">
                <h2 class="section-title">MES FAVORIS</h2>
                <div class="favorites-list">
                    ${favorites.length === 0 ? '<p class="empty-text">Aucun favori pour le moment.</p>' : favorites.map(fav => `
                        <div class="favorite-item">
                            <span>${fav}</span>
                            <button class="btn-remove-fav" data-name="${fav}">╳</button>
                        </div>
                    `).join('')}
                </div>
            </section>

            <section class="settings-section">
                <h2 class="section-title">RÉGLAGES & ACCESSIBILITÉ</h2>
                <div class="setting-item">
                    <span>Haute Visibilité</span>
                    <label class="switch">
                        <input type="checkbox" id="toggle-contrast" ${a11y.highContrast ? 'checked' : ''}>
                        <span class="slider"></span>
                    </label>
                </div>
                <div class="setting-item">
                    <span>Mouvement Réduit</span>
                    <label class="switch">
                        <input type="checkbox" id="toggle-motion" ${a11y.reducedMotion ? 'checked' : ''}>
                        <span class="slider"></span>
                    </label>
                </div>
                <div class="setting-item">
                    <span>Mode Démo</span>
                    <label class="switch">
                        <input type="checkbox" id="toggle-demo" ${Store.state.demoMode ? 'checked' : ''}>
                        <span class="slider"></span>
                    </label>
                </div>
            </section>
            
            ${nav.render()}
        </div>
    `;

    const renderTo = (el) => {
        el.innerHTML = render();
        nav.attachEvents(el);

        el.querySelector('#toggle-contrast').addEventListener('change', (e) => {
            Store.state.a11y.highContrast = e.target.checked;
            document.body.classList.toggle('a11y-high-contrast', e.target.checked);
            Store.saveState();
        });

        el.querySelector('#toggle-motion').addEventListener('change', (e) => {
            Store.state.a11y.reducedMotion = e.target.checked;
            document.body.classList.toggle('reduced-motion', e.target.checked);
            Store.saveState();
        });

        el.querySelector('#toggle-demo').addEventListener('change', (e) => {
            Store.setDemoMode(e.target.checked);
            // Refresh screen to show pre-filled data if enabled
            renderTo(el);
        });

        el.querySelectorAll('.btn-remove-fav').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const name = e.currentTarget.dataset.name;
                Store.toggleFavorite(name);
                renderTo(el);
            });
        });
    };

    return { renderTo };
}
