import { Store } from '../store.js';

export function VoiceAssistant(app) {
    let isListening = false;
    let transcript = "";
    let assistantResponse = "";
    let recognition = null;
    let isSpeechSupported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;

    // Initialize Web Speech API if supported
    if (isSpeechSupported) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.lang = 'fr-FR';
        recognition.continuous = false;
        recognition.interimResults = true;

        recognition.onresult = (event) => {
            transcript = Array.from(event.results)
                .map(result => result[0])
                .map(result => result.transcript)
                .join('');

            const el = document.getElementById('voice');
            if (el) {
                const transcriptEl = el.querySelector('.transcript-text');
                if (transcriptEl) transcriptEl.textContent = transcript;
            }
        };

        recognition.onend = () => {
            if (isListening) {
                processCommand(transcript);
                isListening = false;
                const el = document.getElementById('voice');
                if (el) renderTo(el);
            }
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            isListening = false;
            const el = document.getElementById('voice');
            if (el) renderTo(el);
        };
    }

    const processCommand = (text) => {
        text = text.toLowerCase();

        if (text.includes('rituel') || text.includes('commencer') || text.includes('relaxer')) {
            assistantResponse = "Très bien. Préparons votre rituel HUMENS pour harmoniser vos sens.";
            setTimeout(() => app.showScreen('ritual'), 2000);
        } else if (text.includes('journal') || text.includes('histoire') || text.includes('notes')) {
            assistantResponse = "Je vous ouvre votre journal sensoriel.";
            setTimeout(() => app.showScreen('journal'), 2000);
        } else if (text.includes('profil') || text.includes('adn')) {
            assistantResponse = "Voici votre profil émotionnel actuel.";
            setTimeout(() => app.showScreen('profile'), 2000);
        } else if (text.includes('stress') || text.includes('tendu') || text.includes('fatigué')) {
            assistantResponse = "Je perçois votre état. Le rituel 'Refuge de Paix' serait idéal pour vous.";
            setTimeout(() => app.showScreen('ritual'), 3000);
        } else if (text.includes('joie') || text.includes('heureux') || text.includes('bien')) {
            assistantResponse = "C'est merveilleux ! Célébrons cet éclat avec votre rituel favori.";
            setTimeout(() => app.showScreen('ritual'), 3000);
        } else {
            assistantResponse = "Je n'ai pas bien compris, mais je suis là pour vous accompagner.";
        }

        const el = document.getElementById('voice');
        if (el) {
            const promptEl = el.querySelector('.voice-prompt');
            if (promptEl) promptEl.textContent = assistantResponse;
        }
    };

    const render = () => {
        return `
            <div class="voice-container ${Store.state.a11y.highContrast ? 'a11y-high-contrast' : ''}">
                <header class="voice-header">
                    <button class="btn-close" id="btn-voice-close" aria-label="Fermer l'assistant">╳</button>
                    <h1 class="voice-title">Assistant Vocal</h1>
                </header>

                <main class="voice-main">
                    <div class="voice-display">
                        <p class="voice-prompt" aria-live="polite">
                            ${assistantResponse || (isListening ? 'Je vous écoute...' : 'Comment vous sentez-vous ?')}
                        </p>
                        <div class="waveform ${isListening ? 'active' : ''}" aria-hidden="true">
                            ${Array(5).fill('<span></span>').join('')}
                        </div>
                        <div class="transcript-container">
                            <p class="transcript-text" id="voice-transcript">${transcript}</p>
                        </div>
                    </div>

                    <div class="mic-controls">
                        <button class="btn-mic ${isListening ? 'active' : ''}" 
                                id="btn-mic-toggle" 
                                aria-label="${isListening ? 'Arrêter l\'écoute' : 'Démarrer l\'écoute'}">
                            <span class="mic-icon" aria-hidden="true">${isListening ? '⏹' : '🎙️'}</span>
                        </button>
                        <p class="mic-instruction">${isListening ? 'Appuyez pour valider' : 'Parlez à HUMENS'}</p>
                    </div>

                    ${!isSpeechSupported ? `
                        <div class="voice-fallback">
                            <p>La reconnaissance vocale n'est pas supportée par votre navigateur.</p>
                            <input type="text" id="voice-text-input" placeholder="Tapez votre commande ici..." class="voice-input-alt">
                            <button class="btn-gold" id="btn-voice-send">ENVOYER</button>
                        </div>
                    ` : ''}
                </main>

                <section class="voice-examples">
                    <h3 class="section-title">EXEMPLES</h3>
                    <div class="example-grid">
                        <button class="example-pill" data-cmd="Je me sens stressé">"Je me sens stressé"</button>
                        <button class="example-pill" data-cmd="Lance mon rituel">"Lance mon rituel"</button>
                        <button class="example-pill" data-cmd="Montre moi mon journal">"Mon journal"</button>
                    </div>
                </section>
            </div>
        `;
    };

    const attachEvents = (el) => {
        el.querySelector('#btn-voice-close').addEventListener('click', () => {
            if (recognition) recognition.stop();
            app.showScreen('home');
        });

        const micBtn = el.querySelector('#btn-mic-toggle');
        if (micBtn) {
            micBtn.addEventListener('click', () => {
                isListening = !isListening;
                if (isListening) {
                    transcript = "";
                    assistantResponse = "";
                    if (isSpeechSupported) {
                        recognition.start();
                    } else {
                        // Demo fallback if no speech API
                        simulateVoiceInput(el);
                    }
                } else {
                    if (isSpeechSupported) {
                        recognition.stop();
                    }
                }
                renderTo(el);
            });
        }

        // Fallback input
        const sendBtn = el.querySelector('#btn-voice-send');
        if (sendBtn) {
            sendBtn.addEventListener('click', () => {
                const input = el.querySelector('#voice-text-input');
                if (input.value) {
                    transcript = input.value;
                    processCommand(transcript);
                }
            });
        }

        // Example pills
        el.querySelectorAll('.example-pill').forEach(pill => {
            pill.addEventListener('click', (e) => {
                const cmd = e.currentTarget.dataset.cmd;
                transcript = cmd;
                processCommand(cmd);
            });
        });
    };

    const simulateVoiceInput = (el) => {
        setTimeout(() => {
            transcript = "Je me sens un peu stressé...";
            el.querySelector('#voice-transcript').textContent = transcript;
            setTimeout(() => {
                isListening = false;
                processCommand(transcript);
                renderTo(el);
            }, 1000);
        }, 1000);
    };

    const renderTo = (el) => {
        el.innerHTML = render();
        attachEvents(el);
    };

    return { renderTo };
}
