export function Navigation(app, activeScreen) {
    const items = [
        { id: 'home', label: 'HOME', icon: '🏠' },
        { id: 'journal', label: 'JOURNAL', icon: '📝' },
        { id: 'ritual', label: 'RITUEL', icon: '✨' },
        { id: 'community', label: 'COMMU', icon: '🌍' },
        { id: 'profile', label: 'PROFIL', icon: '👤' }
    ];

    const render = () => {
        return `
            <nav class="nav-bar">
                ${items.map(item => `
                    <a href="#" class="nav-item ${activeScreen === item.id ? 'active' : ''}" data-screen="${item.id}">
                        <span class="nav-icon-text">${item.icon}</span>
                        <span>${item.label}</span>
                    </a>
                `).join('')}
                <button class="btn-voice-fab" id="btn-voice-fab">🎙️</button>
            </nav>
        `;
    };

    const attachEvents = (el) => {
        el.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                app.showScreen(e.currentTarget.dataset.screen);
            });
        });

        el.querySelector('#btn-voice-fab')?.addEventListener('click', () => {
            app.showScreen('voice');
        });
    };

    return { render, attachEvents };
}
