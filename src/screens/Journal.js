import { Store } from '../store.js';
import { Navigation } from '../components/Navigation.js';

export function Journal(app, options = {}) {
    const nav = Navigation(app, 'journal');
    let viewMode = options.isNewEntry ? 'entry' : 'list';

    // Entry state
    let entryData = {
        emotion: options.emotion || 'joy',
        capsule: options.capsule || 'Eclat de Joie',
        intensity: 3,
        comment: '',
        tags: []
    };

    const render = () => {
        if (viewMode === 'entry') {
            return renderEntryForm();
        }
        return renderList();
    };

    const renderEntryForm = () => {
        return `
            <div class="journal-container">
                <header class="journal-header">
                    <button class="btn-back" id="btn-cancel-entry">╳</button>
                    <h1 class="journal-title">Note Sensorielle</h1>
                    <p class="journal-subtitle">Comment vous sentez-vous après ce rituel ?</p>
                </header>

                <main class="journal-entry-form">
                    <div class="form-group row">
                        <div class="summary-badge">
                            <span class="badge-label">ÉMOTION</span>
                            <span class="badge-value">${entryData.emotion}</span>
                        </div>
                        <div class="summary-badge">
                            <span class="badge-label">CAPSULE</span>
                            <span class="badge-value">${entryData.capsule}</span>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>Intensité du ressenti</label>
                        <div class="intensity-picker">
                            ${[1, 2, 3, 4, 5].map(i => `
                                <button class="intensity-btn ${entryData.intensity === i ? 'active' : ''}" data-value="${i}">${i}</button>
                            `).join('')}
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="comment">Comment je me suis senti(e)</label>
                        <textarea id="comment" placeholder="Écrivez vos pensées ici...">${entryData.comment}</textarea>
                    </div>

                    <div class="form-group">
                        <label>Contexte</label>
                        <div class="tag-cloud">
                            ${['Matin', 'Soir', 'Travail', 'Méditation', 'Stress', 'Repos'].map(tag => `
                                <button class="tag-btn ${entryData.tags.includes(tag) ? 'active' : ''}" data-tag="${tag}">${tag}</button>
                            `).join('')}
                        </div>
                    </div>
                </main>

                <footer class="journal-footer">
                    <button class="btn-gold" id="btn-save-entry">ENREGISTRER</button>
                </footer>
            </div>
        `;
    };

    const renderList = () => {
        const entries = Store.state.journal;
        const trend = calculateTrend(entries);

        return `
            <div class="journal-container">
                <header class="journal-header">
                    <h1 class="journal-title">Mon Journal</h1>
                    <p class="journal-subtitle">Bien-être émotionnel</p>
                </header>

                <section class="journal-trends">
                    <div class="trend-card">
                        <div class="trend-header">
                            <span class="card-label">TENDANCE DE LA SEMAINE</span>
                            <h3 class="dominant-mood">${trend.dominant}</h3>
                        </div>
                        <div class="trend-chart-container">
                             ${renderTrendGraph(entries)}
                        </div>
                    </div>
                </section>

                <section class="journal-list">
                    <div class="section-header">
                        <h2 class="section-title">Historique</h2>
                        <button class="btn-text" id="btn-new-entry">+ NOUVEAU</button>
                    </div>
                    ${entries.length === 0 ? `
                        <div class="empty-state">
                            <p>Aucune note enregistrée.</p>
                            <button class="btn-outline" id="btn-first-ritual">Lancer un rituel</button>
                        </div>
                    ` : entries.map(entry => `
                        <div class="journal-entry">
                            <div class="entry-date">
                                <span class="day">${new Date(entry.date).getDate()}</span>
                                <span class="month">${new Date(entry.date).toLocaleDateString('fr-FR', { month: 'short' })}</span>
                            </div>
                            <div class="entry-main">
                                <div class="entry-header">
                                    <span class="entry-type">${entry.type?.toUpperCase() || 'NOTE'}</span>
                                    <span class="entry-capsule">${entry.capsuleName || entry.capsule || ''}</span>
                                </div>
                                <p class="entry-comment">${entry.comment || 'Rituel complété'}</p>
                                <div class="entry-footer">
                                    <span class="entry-intensity">Intensité: ${entry.intensity || 3}/5</span>
                                    ${(entry.tags || []).map(t => `<span class="entry-tag">#${t}</span>`).join(' ')}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </section>
                ${nav.render()}
            </div>
        `;
    };

    const calculateTrend = (entries) => {
        if (entries.length === 0) return { dominant: 'Équilibré' };
        const counts = {};
        entries.forEach(e => {
            const emo = e.emotion || e.dominantEmotion || 'Calme';
            counts[emo] = (counts[emo] || 0) + 1;
        });
        const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        return { dominant: sorted[0][0] };
    };

    const renderTrendGraph = (entries) => {
        // Simple SVG line chart based on intensity
        if (entries.length < 2) return `<div class="chart-placeholder">Pas assez de données pour le graphique.</div>`;

        const points = entries.slice(0, 7).reverse().map((e, i) => {
            const x = (i / (Math.min(entries.length, 7) - 1)) * 300;
            const y = 100 - ((e.intensity || 3) * 15);
            return `${x},${y}`;
        }).join(' ');

        return `
            <svg viewBox="0 0 300 100" class="trend-chart">
                <path d="M ${points}" fill="none" stroke="var(--color-gold)" stroke-width="2" />
                ${entries.slice(0, 7).reverse().map((e, i) => {
            const x = (i / (Math.min(entries.length, 7) - 1)) * 300;
            const y = 100 - ((e.intensity || 3) * 15);
            return `<circle cx="${x}" cy="${y}" r="4" fill="var(--color-gold)" />`;
        }).join('')}
            </svg>
        `;
    };

    const attachEvents = (el) => {
        nav.attachEvents(el);

        if (viewMode === 'entry') {
            el.querySelector('#btn-cancel-entry').addEventListener('click', () => {
                viewMode = 'list';
                renderTo(el);
            });

            el.querySelectorAll('.intensity-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    entryData.intensity = parseInt(e.target.dataset.value);
                    renderTo(el);
                });
            });

            el.querySelectorAll('.tag-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const tag = e.target.dataset.tag;
                    if (entryData.tags.includes(tag)) {
                        entryData.tags = entryData.tags.filter(t => t !== tag);
                    } else {
                        entryData.tags.push(tag);
                    }
                    renderTo(el);
                });
            });

            const commentArea = el.querySelector('#comment');
            if (commentArea) {
                commentArea.addEventListener('input', (e) => {
                    entryData.comment = e.target.value;
                });
            }

            el.querySelector('#btn-save-entry').addEventListener('click', () => {
                Store.addJournalEntry(entryData);
                viewMode = 'list';
                renderTo(el);
            });
        } else {
            el.querySelector('#btn-new-entry')?.addEventListener('click', () => {
                viewMode = 'entry';
                renderTo(el);
            });

            el.querySelector('#btn-first-ritual')?.addEventListener('click', () => {
                app.showScreen('ritual');
            });
        }
    };

    const renderTo = (el) => {
        el.innerHTML = render();
        attachEvents(el);
    };

    return { renderTo };
}
