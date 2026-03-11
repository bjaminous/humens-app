import { Store } from '../store.js';
import { calculateProfile, getCapsuleRecommendation } from '../utils/engine.js';
import { Navigation } from '../components/Navigation.js';

export function Home(app) {
    const profile = calculateProfile(Store.state.userProfile.answers);
    const capsule = getCapsuleRecommendation(profile);
    const nav = Navigation(app, 'home');

    const render = () => {
        return `
            <div class="home-container">
                <header class="home-header">
                    <span class="greeting">Bonjour,</span>
                    <h1 class="user-name">Votre Esprit est ${translateEmotion(profile.dominant)}</h1>
                </header>

                <main class="home-main">
                    <section class="recommendation-card" style="--accent-color: ${capsule.color}">
                        <div class="aura-glow"></div>
                        <div class="capsule-info">
                            <span class="card-label">RITUEL RECOMMANDÉ</span>
                            <h2 class="capsule-name">${capsule.name}</h2>
                            <div class="notes">
                                ${capsule.notes.map(note => `<span class="note-tag">${note}</span>`).join('')}
                            </div>
                            <button class="btn-gold" id="btn-start-ritual">COMMENCER MON RITUEL</button>
                        </div>
                    </section>

                    <section class="mood-checkin">
                        <p>Une nouvelle émotion ?</p>
                        <button class="btn-outline" id="btn-recheckin">ÉVALUER MON ÉTAT</button>
                    </section>
                </main>
                ${nav.render()}
            </div>
        `;
    };

    const translateEmotion = (emo) => {
        const trans = { joy: 'Joyeux', calm: 'Apaisé', energy: 'Énergique', stress: 'Sous Pression', dreamy: 'Rêveur', inspired: 'Inspiré', confident: 'Confiant' };
        return trans[emo] || 'Équilibré';
    };

    const renderTo = (el) => {
        el.innerHTML = render();
        nav.attachEvents(el);
        el.querySelector('#btn-start-ritual')?.addEventListener('click', () => app.showScreen('ritual'));
        el.querySelector('#btn-recheckin')?.addEventListener('click', () => app.showScreen('discovery'));
    };

    return { renderTo };
}
