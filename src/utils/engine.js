import { QUESTIONS } from '../data/questions.js';

export function calculateProfile(answers) {
    // Logic to determine dominant and secondary emotions
    const emotionalState = answers.emotional_state || {};
    const moods = Object.entries(emotionalState).sort((a, b) => b[1] - a[1]);

    const dominant = moods[0] ? moods[0][0] : 'neutral';
    const intensity = answers.ambiance || 3;

    return {
        dominant,
        intensity,
        scents: answers.scent || [],
        intentions: answers.intention || [],
        perception: answers.perception || 'balanced'
    };
}

export function getCapsuleRecommendation(profile) {
    const capsules = {
        joy: { name: 'Eclat de Joie', notes: ['Bergamote', 'Pivoine', 'Ambre'], color: '#ffd700' },
        calm: { name: 'Sérénité Bleue', notes: ['Lavande', 'Santal', 'Musc Blanc'], color: '#a8b5a0' },
        stress: { name: 'Refuge de Paix', notes: ['Camomille', 'Patchouli', 'Cèdre'], color: '#e8c4b8' },
        energy: { name: 'Zeste Vital', notes: ['Gingembre', 'Pamplemousse', 'Vetiver'], color: '#ff4500' }
    };

    return capsules[profile.dominant] || capsules.calm;
}
