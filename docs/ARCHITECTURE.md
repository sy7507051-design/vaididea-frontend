# Vaididea Frontend Architecture

## Overview
Vaididea Frontend is built as a highly optimized, vanilla HTML/CSS/JS application using Tailwind CSS for utility classes. It avoids heavy frontend frameworks (like React or Angular) to remain lightweight, blazing fast, and highly customizable for backend integration via traditional templating engines (e.g., Blade, Jinja2, EJS).

## Directory Structure
```text
frontend/
├── index.html                  # Entry point with dynamic component loader
├── tailwind.config.js          # Shared Tailwind tokens
├── css/
│   ├── global.css              # Reset and base styles
│   ├── animations.css          # Keyframes and transitions
│   └── components.css          # Complex responsive overrides
├── js/
│   ├── api.js                  # Central API mocking/contract
│   ├── main.js                 # Initialization orchestrator
│   ├── navigation.js           # Header and mobile menu state
│   └── observers.js            # Scroll animations & active state syncing
└── components/
    ├── navbar.html             # Navigation bar
    ├── hero.html               # Main hero section with interactive logo
    ├── vision.html             # Core vision statement
    ├── choose-path.html        # Split routing cards
    ├── patient-app.html        # Patient app mockup ecosystem
    ├── provider-ecosystem.html # Provider portal mockups
    └── footer.html             # Footer
```

## Core Design Principles
1. **Vanilla First**: No external JS dependencies besides standard browser APIs (IntersectionObserver, Fetch).
2. **CSS-Driven Animation**: Heavy lifting for animations (blobs, float 3d, button shine) is done in pure CSS to ensure 60fps performance without JS main-thread blocking.
3. **Template Ready**: Components are split purely by HTML boundaries so they can be copy-pasted directly into backend View components.
