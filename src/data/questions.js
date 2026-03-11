export const QUESTIONS = [
    {
        id: 'emotional_state',
        type: 'likert',
        question: 'Ces derniers temps, je me sens plutôt...',
        options: [
            { icon: '😊', label: 'Joyeux(se)', value: 'joy' },
            { icon: '😌', label: 'Calme et apaisé(e)', value: 'calm' },
            { icon: '⚡', label: 'Plein(e) d’énergie', value: 'energy' },
            { icon: '😰', label: 'Stressé(e)', value: 'stress' },
            { icon: '🌙', label: 'Rêveur(se)', value: 'dreamy' },
            { icon: '💡', label: 'Inspiré(e)', value: 'inspired' },
            { icon: '🔥', label: 'Confiant(e)', value: 'confident' }
        ],
        scale: [1, 2, 3, 4, 5],
        labels: { min: 'Pas du tout', max: 'Très fortement' }
    },
    {
        id: 'frequency',
        type: 'choice',
        question: 'À quelle fréquence choisis-tu ton parfum selon ton humeur ?',
        options: [
            { label: 'Jamais', value: 0 },
            { label: 'Rarement', value: 1 },
            { label: 'Parfois', value: 2 },
            { label: 'Souvent', value: 3 },
            { label: 'Toujours', value: 4 }
        ]
    },
    {
        id: 'ambiance',
        type: 'slider',
        question: 'En ce moment, j’ai envie d’ambiances...',
        min: 1,
        max: 5,
        labels: { min: 'Très relaxante', max: 'Très stimulante' }
    },
    {
        id: 'intention',
        type: 'multi',
        question: 'Quand je porte un parfum, je veux surtout...',
        options: [
            { label: 'Se détendre', value: 'relax' },
            { label: 'Booster son énergie', value: 'boost' },
            { label: 'Se sentir séduisant(e)', value: 'seductive' },
            { label: 'Se rappeler de souvenirs', value: 'memory' },
            { label: 'Exprimer ma créativité', value: 'creative' }
        ]
    },
    {
        id: 'scent',
        type: 'multi',
        question: 'Quelles senteurs t’attirent naturellement ?',
        options: [
            { label: 'Agrumes', value: 'citrus' },
            { label: 'Florales', value: 'floral' },
            { label: 'Boisées', value: 'woody' },
            { label: 'Épicées', value: 'spicy' },
            { label: 'Gourmandes', value: 'sweet' },
            { label: 'Aquatiques', value: 'aquatic' }
        ]
    },
    {
        id: 'perception',
        type: 'choice',
        question: 'Aujourd’hui, je me reconnais plutôt comme...',
        options: [
            { label: 'Aventurier', value: 'adventurer' },
            { label: 'Romantique', value: 'romantic' },
            { label: 'Créatif', value: 'creative' },
            { label: 'Réfléchi', value: 'thinker' },
            { label: 'Sociable', value: 'social' }
        ]
    }
];
