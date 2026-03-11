import { Store } from '../store.js';
import { QUESTIONS } from '../data/questions.js';

export function Discovery(app) {
    let currentQuestionIndex = 0;
    const answers = {};

    const render = () => {
        const question = QUESTIONS[currentQuestionIndex];
        return `
            <div class="discovery-container">
                <div class="discovery-header">
                    <span class="progress-text">DÉCOUVERTE ${currentQuestionIndex + 1}/${QUESTIONS.length}</span>
                    <div class="progress-bar-bg"><div class="progress-bar-fill" style="width: ${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%"></div></div>
                </div>
                <div class="discovery-content">
                    <h2 class="question-text">${question.question}</h2>
                    <div class="options-container type-${question.type}">
                        ${renderOptions(question)}
                    </div>
                </div>
                <div class="discovery-footer">
                    <button class="btn-gold" id="btn-next-quest" disabled>CONTINUER</button>
                </div>
            </div>
        `;
    };

    const renderOptions = (q) => {
        if (q.type === 'likert') {
            return q.options.map(opt => `
                <div class="option-likert" data-value="${opt.value}">
                    <span class="opt-icon">${opt.icon}</span>
                    <span class="opt-label">${opt.label}</span>
                    <div class="likert-scale">
                        ${q.scale.map(s => `<button class="scale-dot" data-scale="${s}">${s}</button>`).join('')}
                    </div>
                </div>
            `).join('');
        }
        if (q.type === 'choice' || q.type === 'multi') {
            return q.options.map(opt => `
                <button class="option-card" data-value="${opt.value}">
                    <span class="opt-label">${opt.label}</span>
                </button>
            `).join('');
        }
        if (q.type === 'slider') {
            return `
                <div class="slider-wrapper">
                    <input type="range" min="${q.min}" max="${q.max}" value="3" class="discovery-slider" id="quest-slider">
                    <div class="slider-labels">
                        <span>${q.labels.min}</span>
                        <span>${q.labels.max}</span>
                    </div>
                </div>
            `;
        }
        return '';
    };

    const attachEvents = (el) => {
        const nextBtn = el.querySelector('#btn-next-quest');

        // Event for Likert scale
        el.querySelectorAll('.scale-dot').forEach(dot => {
            dot.addEventListener('click', (e) => {
                const parent = e.target.closest('.option-likert');
                parent.querySelectorAll('.scale-dot').forEach(d => d.classList.remove('active'));
                e.target.classList.add('active');

                const qId = QUESTIONS[currentQuestionIndex].id;
                const val = parent.dataset.value;
                const score = e.target.dataset.scale;

                if (!answers[qId]) answers[qId] = {};
                answers[qId][val] = parseInt(score);

                nextBtn.disabled = false;
            });
        });

        // Event for Cards
        el.querySelectorAll('.option-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const q = QUESTIONS[currentQuestionIndex];
                const val = e.target.closest('.option-card').dataset.value;

                if (q.type === 'choice') {
                    el.querySelectorAll('.option-card').forEach(c => c.classList.remove('active'));
                    e.target.closest('.option-card').classList.add('active');
                    answers[q.id] = val;
                } else {
                    e.target.closest('.option-card').classList.toggle('active');
                    if (!answers[q.id]) answers[q.id] = [];
                    const idx = answers[q.id].indexOf(val);
                    if (idx > -1) answers[q.id].splice(idx, 1);
                    else answers[q.id].push(val);
                }
                nextBtn.disabled = false;
            });
        });

        // Event for Slider
        const slider = el.querySelector('#quest-slider');
        if (slider) {
            slider.addEventListener('input', (e) => {
                answers[QUESTIONS[currentQuestionIndex].id] = parseInt(e.target.value);
                nextBtn.disabled = false;
            });
        }

        nextBtn.addEventListener('click', () => {
            if (currentQuestionIndex < QUESTIONS.length - 1) {
                currentQuestionIndex++;
                renderTo(el);
            } else {
                Store.updateProfile({ answers });
                app.showScreen('home');
            }
        });
    };

    const renderTo = (el) => {
        el.innerHTML = render();
        attachEvents(el);
    };

    return { renderTo };
}
