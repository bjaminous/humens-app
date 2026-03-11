# HUMENS Functional App Implementation Plan (Vanilla ESM)

Build a high-fidelity, functional mobile-web app for **HUMENS** using standard web technologies.

## Architecture
- **Structure**: Vanilla HTML5, CSS3, and ESM (JavaScript Modules).
- **Routing**: Single Page Application (SPA) with a custom hash-based or state-based router.
- **State Management**: A centralized `Store` object with persistent `localStorage` synchronization.
- **Components**: Modular JavaScript functions returning DOM elements or template literals.
- **Performance**: Zero-dependency approach for instant loading and luxury smoothness.

## Core Features
1. **Splash & Onboarding**: Sequential screen management using CSS transitions.
2. **Emotional Discovery Engine**: A configuration-driven questionnaire that weights results to form a `UserContext`.
3. **Capsule Recommendation**: Logic-based mapping of emotional scores to fragrance categories.
4. **Guided Ritual**: Interactive 5-sense module with timers and ambient animations.
5. **Sensory Journal**: Persistent entry logging and trend calculation.

## Proposed Directory Structure
- `index.html`: Main entry point.
- `src/app.js`: Application initialization and routing.
- `src/store.js`: Global state management.
- `src/components/`: Reusable UI (Button, Nav, Modal).
- `src/screens/`: Page-level components.
- `src/styles/`: Theme tokens and screen styles.
- `src/utils/`: Questionnaire logic, persistence, and helpers.

## Verification Plan
- **Accessibility**: Manual audit for WCAG AA (focus, labels, contrast).
- **Navigation**: Verify smooth transitions between onboarding, discovery, and the main ritual flow.
- **Persistence**: Confirm that profile and journal data persist across sessions.
