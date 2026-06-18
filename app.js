// NeuroLab SPA Router & Core Controller

// Keep track of the landing page markup
let landingPageMarkup = null;

// Map of route hashes to their respective script paths
const routes = {
  '#/reaction': './modules/reaction.js',
  '#/blindspot': './modules/blindspot.js',
  '#/changeblindness': './modules/changeblindness.js',
  '#/stroop': './modules/stroop.js',
  '#/memory': './modules/memory.js',
  '#/predictions': './modules/predictions.js'
};

document.addEventListener('DOMContentLoaded', () => {
  // Capture the initial landing page view
  const appContainer = document.getElementById('app-container');
  landingPageMarkup = appContainer.innerHTML;

  // Initialize mouse-move glow effects on landing cards
  initCardGlowEffects();

  // Listen for hash changes
  window.addEventListener('hashchange', handleRoute);

  // Run initial route handling on page load
  handleRoute();
});

// Setup dynamic radial gradient glow on card hover
function initCardGlowEffects() {
  const cards = document.querySelectorAll('.module-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

// Router handler
async function handleRoute() {
  const hash = window.location.hash || '';
  const appContainer = document.getElementById('app-container');
  const appHeader = document.getElementById('app-header');

  // If we have an active screen, apply transition out animation
  const currentScreen = appContainer.querySelector('.module-screen');
  if (currentScreen) {
    currentScreen.classList.add('view-exit');
    // Wait for animation to finish (300ms matching style.css)
    await new Promise(resolve => setTimeout(resolve, 300));
  }

  // Route matches a specific module
  if (hash in routes) {
    try {
      // Hide main app header for immersive full-screen module mode
      appHeader.style.display = 'none';
      appContainer.style.padding = '0';

      // Clear container and add a loading indicator
      appContainer.innerHTML = `
        <div class="module-screen" style="display: flex; align-items: center; justify-content: center; min-height: 50vh;">
          <div style="font-family: var(--font-display); font-size: 1.2rem; color: var(--text-muted);">
            Initializing synapse...
          </div>
        </div>
      `;

      // Dynamically import module script
      const modulePath = routes[hash];
      const moduleInstance = await import(modulePath);
      
      // Clear loading state
      appContainer.innerHTML = '';

      // Initialize the module screen inside the container
      if (typeof moduleInstance.init === 'function') {
        moduleInstance.init(appContainer);
      } else {
        throw new Error('Module has no init function');
      }

    } catch (error) {
      console.error('Failed to load module:', error);
      appContainer.innerHTML = `
        <div class="module-screen" style="text-align: center; padding: 4rem 2rem;">
          <h2 style="font-family: var(--font-header); font-size: 2rem; color: var(--neon-coral); margin-bottom: 1rem;">Limbic Collapse</h2>
          <p style="color: var(--text-muted); margin-bottom: 2rem;">Failed to load the cognitive module. Let's head back to sanity.</p>
          <a href="#" class="btn-back">Return Home</a>
        </div>
      `;
    }
  } else {
    // Return to landing page
    appHeader.style.display = 'block';
    appContainer.style.padding = '';
    appContainer.innerHTML = landingPageMarkup;

    // Re-initialize card mouse position handlers
    initCardGlowEffects();
  }
}
