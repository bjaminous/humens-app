import { Store } from './store.js';
import { Onboarding } from './screens/Onboarding.js';
import { Discovery } from './screens/Discovery.js';
import { Home } from './screens/Home.js';
import { Ritual } from './screens/Ritual.js';
import { Journal } from './screens/Journal.js';
import { Community } from './screens/Community.js';
import { Profile } from './screens/Profile.js';
import { VoiceAssistant } from './screens/VoiceAssistant.js';

class App {
    constructor() {
        this.appEl = document.getElementById('app');
        this.init();
    }

    async init() {
        if (Store.state.a11y.highContrast) {
            document.body.classList.add('a11y-high-contrast');
        }

        await new Promise(r => setTimeout(r, 2000));

        if (!Store.state.onboardingComplete) {
            this.showScreen('onboarding');
        } else if (!Store.state.userProfile?.answers?.emotional_state) {
            this.showScreen('discovery');
        } else {
            this.showScreen('home');
        }
    }

    async showScreen(screenId, data = {}) {
        const currentActive = this.appEl.querySelector('.screen.active');
        if (currentActive) {
            currentActive.style.opacity = '0';
            await new Promise(r => setTimeout(r, 400));
            currentActive.classList.remove('active');
        }

        let screenEl = document.getElementById(screenId);
        if (!screenEl) {
            screenEl = await this.renderScreen(screenId, data);
        } else {
            this.updateScreenData(screenId, screenEl, data);
        }

        screenEl.classList.add('active');
        setTimeout(() => screenEl.style.opacity = '1', 50);
    }

    updateScreenData(screenId, screenEl, data = {}) {
        const modules = {
            home: Home,
            ritual: Ritual,
            journal: Journal,
            community: Community,
            profile: Profile,
            voice: VoiceAssistant
        };
        if (modules[screenId]) modules[screenId](this, data).renderTo(screenEl);
    }

    async renderScreen(screenId, data = {}) {
        const container = document.createElement('div');
        container.id = screenId;
        container.className = 'screen';
        this.appEl.appendChild(container);

        const modules = {
            onboarding: Onboarding,
            discovery: Discovery,
            home: Home,
            ritual: Ritual,
            journal: Journal,
            community: Community,
            profile: Profile,
            voice: VoiceAssistant
        };

        if (modules[screenId]) {
            modules[screenId](this, data).renderTo(container);
        } else {
            container.innerHTML = `<div style="margin: auto">Coming Soon: ${screenId}</div>`;
        }

        return container;
    }
}


document.addEventListener('DOMContentLoaded', () => {
    window.humens = new App();
});
