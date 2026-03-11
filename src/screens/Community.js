import { Store } from '../store.js';
import { Navigation } from '../components/Navigation.js';

export function Community(app) {
    const nav = Navigation(app, 'community');
    const render = () => `
        <div class="community-container">
            <header class="community-header">
                <h1 class="community-title">Communauté</h1>
                <p>Ce que le monde ressent</p>
            </header>
            <section class="live-status">
                <div class="status-card"><div class="status-count">12,408</div><div class="status-label">EN RITUEL</div></div>
            </section>
            <section class="feed">
                <div class="feed-item"><div class="feed-user">Aura_92</div><p>"Éclat de Joie" ce matin.</p></div>
            </section>
            ${nav.render()}
        </div>
    `;
    const renderTo = (el) => { el.innerHTML = render(); nav.attachEvents(el); };
    return { renderTo };
}
