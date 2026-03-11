import { Store } from '../store.js';

export function Onboarding(app) {
    let currentStep = 0;
    const steps = [
        {
            title: 'Découvrons comment tu te sens aujourd’hui',
            description: 'Ton profil émotionnel unique permettra de créer une fragrance sur mesure.',
            color: 'var(--color-rose)'
        },
        {
            title: 'Ton parfum apprend à te connaître',
            description: 'Grâce à tes choix, nous affinons ton rituel pour qu’il soit plus personnel chaque jour.',
            color: 'var(--color-sage)'
        },
        {
            title: 'Un rituel pour tous tes sens',
            description: 'Odorat, ouïe, vue, toucher et esprit se rencontrent pour une expérience complète.',
            color: 'var(--color-gold)'
        }
    ];

    const render = () => {
        const step = steps[currentStep];
        return `
            <div class="onboarding-container" style="--step-color: ${step.color}">
                <button class="btn-skip" id="btn-skip">SKIP</button>
                <div class="onboarding-content">
                    <div class="visual-aura"></div>
                    <h2 class="onboarding-title">${step.title}</h2>
                    <p class="onboarding-desc">${step.description}</p>
                </div>
                <div class="onboarding-footer">
                    <div class="dots">
                        ${steps.map((_, i) => `<div class="dot ${i === currentStep ? 'active' : ''}"></div>`).join('')}
                    </div>
                    <button class="btn-gold" id="btn-next">
                        ${currentStep === steps.length - 1 ? 'COMMENCER' : 'SUIVANT'}
                    </button>
                </div>
            </div>
        `;
    };

    const attachEvents = (el) => {
        el.querySelector('#btn-next').addEventListener('click', () => {
            if (currentStep < steps.length - 1) {
                currentStep++;
                renderTo(el);
            } else {
                Store.state.onboardingComplete = true;
                Store.saveState();
                app.showScreen('discovery');
            }
        });

        el.querySelector('#btn-skip').addEventListener('click', () => {
            Store.state.onboardingComplete = true;
            Store.saveState();
            app.showScreen('discovery');
        });
    };

    const renderTo = (el) => {
        el.innerHTML = render();
        attachEvents(el);
    };

    return { renderTo };
}
