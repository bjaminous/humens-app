const DEFAULT_A11Y = { fontSize: 1, highContrast: false, voiceEnabled: false, reducedMotion: false };

export const Store = {
    state: {
        onboardingComplete: localStorage.getItem('onboardingComplete') === 'true',
        userProfile: JSON.parse(localStorage.getItem('userProfile')) || { answers: {} },
        currentEmotion: null,
        journal: JSON.parse(localStorage.getItem('journal')) || [],
        rituals: JSON.parse(localStorage.getItem('rituals')) || [],
        favorites: JSON.parse(localStorage.getItem('favorites')) || [],
        streak: JSON.parse(localStorage.getItem('streak')) || { count: 0, lastDate: null },
        a11y: JSON.parse(localStorage.getItem('a11y')) || DEFAULT_A11Y,
        demoMode: localStorage.getItem('demoMode') === 'true'
    },

    saveState() {
        localStorage.setItem('onboardingComplete', this.state.onboardingComplete);
        localStorage.setItem('userProfile', JSON.stringify(this.state.userProfile));
        localStorage.setItem('journal', JSON.stringify(this.state.journal));
        localStorage.setItem('rituals', JSON.stringify(this.state.rituals));
        localStorage.setItem('favorites', JSON.stringify(this.state.favorites));
        localStorage.setItem('streak', JSON.stringify(this.state.streak));
        localStorage.setItem('a11y', JSON.stringify(this.state.a11y));
        localStorage.setItem('demoMode', this.state.demoMode);
    },

    updateProfile(data) {
        this.state.userProfile = { ...this.state.userProfile, ...data };
        this.saveState();
    },

    addJournalEntry(entry) {
        const fullEntry = {
            id: Date.now(),
            date: new Date().toISOString(),
            ...entry
        };
        this.state.journal.unshift(fullEntry);
        this.saveState();
    },

    completeRitual(ritualData) {
        const ritual = {
            id: Date.now(),
            date: new Date().toISOString(),
            ...ritualData
        };
        this.state.rituals.push(ritual);

        // Update streak
        const now = new Date();
        const today = now.toISOString().split('T')[0];
        const lastDate = this.state.streak.lastDate;

        if (lastDate !== today) {
            if (lastDate) {
                const last = new Date(lastDate);
                const diff = (now - last) / (1000 * 60 * 60 * 24);
                if (diff <= 1.5) { // Roughly 1 day apart
                    this.state.streak.count++;
                } else {
                    this.state.streak.count = 1;
                }
            } else {
                this.state.streak.count = 1;
            }
            this.state.streak.lastDate = today;
        }

        this.saveState();
    },

    toggleFavorite(capsuleName) {
        const index = this.state.favorites.indexOf(capsuleName);
        if (index > -1) {
            this.state.favorites.splice(index, 1);
        } else {
            this.state.favorites.push(capsuleName);
        }
        this.saveState();
    },

    setDemoMode(enabled) {
        this.state.demoMode = enabled;
        if (enabled) {
            // Pre-fill some data if empty
            if (this.state.journal.length === 0) {
                this.state.journal = [
                    { id: 1, date: new Date(Date.now() - 86400000).toISOString(), type: 'ritual', capsuleName: 'Eclat de Joie', intensity: 4, comment: 'Sensation incroyable' },
                    { id: 2, date: new Date(Date.now() - 172800000).toISOString(), type: 'ritual', capsuleName: 'Sérénité Bleue', intensity: 5, comment: 'Très apaisant' }
                ];
            }
        }
        this.saveState();
    }
};

