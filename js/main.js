// main.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Observers for Scroll Animations
    if (typeof initObservers === 'function') {
        initObservers();
    }
    
    // 2. Setup any API bindings or dynamic data
    if (window.VaidideaAPI) {
        // Example: Fetch and bind hospital metrics
        VaidideaAPI.hospital.getDashboardMetrics().then(data => {
            // Backend team can wire this up to the DOM elements
            console.log("Hospital Metrics Loaded:", data);
        });
    }
});
