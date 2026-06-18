// Module 6: Predictive Illusions

import { renderHeader, bindAction, renderStageACommon, getPredictiveSVG } from './common.js';

let containerElement = null;
let currentStage = 'A'; // 'A', 'B', or 'C'
let currentTab = 'checkerboard'; // 'checkerboard', 'grid', 'motion'
let checkerChecked = false;
let gridLineThickness = 12;
let motionTimer = null;
let motionSecondsLeft = 20;
let motionState = 'idle'; // 'idle', 'counting', 'aftereffect'

export function init(container) {
  containerElement = container;
  currentStage = 'A';
  currentTab = 'checkerboard';
  checkerChecked = false;
  gridLineThickness = 12;
  motionState = 'idle';
  if (motionTimer) clearInterval(motionTimer);

  renderStageA();
}

function renderStageA() {
  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Predictive Vision', 'Stage A: Sensory Hypotheses')}
      ${renderStageACommon({
        moduleTitle: 'Predictive Vision',
        moduleTag: '06. Visual Projection',
        lessonTitle: 'Your eyes do not see. Your brain does.',
        lessonDescHtml: `
          Your brain is locked in a dark room (your skull) and receives nothing but frequency streams of electrical signals. It doesn't know what the outside world looks like.
          <br><br>
          To solve this, the brain generates a <strong>top-down model</strong> of your surroundings. It projects this model outward, using visual feeds to check for errors.
        `,
        sidebarItems: [
          { type: 'core', title: 'Top-Down Guess', desc: 'A predictive hypothesis generated in the visual cortex mapping what *should* be seen.' },
          { type: 'cover', title: 'Bottom-Up Signal', desc: 'Visual feedback that measures discrepancies between expectations and raw sensory inputs.' },
          { type: 'surface', title: 'Perceived Space', desc: 'The edited output. Your brain renders the predictions, not the raw visual feed.' }
        ],
        diagramSvg: getPredictiveSVG(),
        btnId: 'btn-start-predictions',
        btnText: 'Enter Illusion Lab'
      })}
    </div>
  `;

  bindAction(document.getElementById('btn-start-predictions'), () => {
    currentStage = 'B';
    renderStageB();
  });
}

function renderStageB() {
  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Predictive Vision', 'Stage B: Deconstructing Perception')}
      <div class="stage-container">
        <div class="stage-card-premium">
          <div class="illusions-panel">
            
            <div class="illusions-tabs">
              <button class="tab-btn ${currentTab === 'checkerboard' ? 'active' : ''}" data-tab="checkerboard">Color Constancy</button>
              <button class="tab-btn ${currentTab === 'grid' ? 'active' : ''}" data-tab="grid">Grid Illusion</button>
              <button class="tab-btn ${currentTab === 'motion' ? 'active' : ''}" data-tab="motion">Motion Adaptor</button>
            </div>

            <div class="illusion-content" id="illusion-content-area">
              <!-- Content gets rendered here dynamically based on currentTab -->
            </div>

          </div>

          <div class="stage-actions" style="margin-top: 2.5rem;">
            <button class="btn-primary-glow" id="btn-complete-predictions">
              Reflect on Illusions
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    bindAction(tab, () => {
      if (motionTimer) {
        clearInterval(motionTimer);
        motionState = 'idle';
      }
      currentTab = tab.getAttribute('data-tab');
      renderStageB();
    });
  });

  renderActiveTab();

  bindAction(document.getElementById('btn-complete-predictions'), () => {
    currentStage = 'C';
    renderStageC();
  });
}

function renderActiveTab() {
  const contentArea = document.getElementById('illusion-content-area');
  if (!contentArea) return;

  if (currentTab === 'checkerboard') {
    contentArea.innerHTML = `
      <p class="test-instructions">
        Squares <strong>A</strong> and <strong>B</strong> are the **exact same shade of gray**. Toggle the connector bar below to prove it to your brain.
      </p>

      <div class="illusion-box" style="background: #111;">
        <div class="checker-grid">
          <!-- Row 1 -->
          <div class="checker-square checker-square-light"></div>
          <div class="checker-square checker-square-dark square-a" style="background: #787878;"></div>
          <div class="checker-square checker-square-light"></div>
          <div class="checker-square checker-square-dark"></div>
          <!-- Row 2 -->
          <div class="checker-square checker-square-dark"></div>
          <div class="checker-square checker-square-light"></div>
          <div class="checker-square checker-square-dark"></div>
          <div class="checker-square checker-square-light"></div>
          <!-- Row 3 -->
          <div class="checker-square checker-square-light"></div>
          <div class="checker-square checker-square-dark"></div>
          <div class="checker-square checker-square-light square-b" style="background: #787878;"></div>
          <div class="checker-square checker-square-dark"></div>
          <!-- Row 4 -->
          <div class="checker-square checker-square-dark"></div>
          <div class="checker-square checker-square-light"></div>
          <div class="checker-square checker-square-dark"></div>
          <div class="checker-square checker-square-light"></div>
        </div>

        <div class="cylinder-3d"></div>
        <div class="checker-shadow-overlay"></div>
        
        <div class="checker-connecting-bar ${checkerChecked ? 'visible' : ''}" id="connecting-bar"></div>
      </div>

      <div class="illusion-controls">
        <div class="switch-container ${checkerChecked ? 'checked' : ''}" id="checker-switch">
          <div class="switch-track">
            <div class="switch-thumb"></div>
          </div>
          <span style="font-family: var(--font-display); font-size: 0.95rem; font-weight: 500;">Reveal Equal Colors</span>
        </div>
      </div>
    `;

    const sw = document.getElementById('checker-switch');
    const bar = document.getElementById('connecting-bar');
    bindAction(sw, () => {
      checkerChecked = !checkerChecked;
      sw.classList.toggle('checked', checkerChecked);
      bar.classList.toggle('visible', checkerChecked);
    });

  } else if (currentTab === 'grid') {
    contentArea.innerHTML = `
      <p class="test-instructions">
        Do you see **gray spots** flashing at the line intersections? Stare directly at one intersection, and the spot disappears.
      </p>

      <div class="illusion-box" id="grid-box">
        <div class="hermann-grid" style="gap: ${gridLineThickness}px; padding: ${gridLineThickness}px;">
          <div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div>
          <div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div>
          <div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div>
          <div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div>
          <div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div><div class="hermann-square"></div>
        </div>
      </div>

      <div class="slider-container" style="max-width: 320px;">
        <div class="slider-labels">
          <span>Narrow Gap</span>
          <span>Wide Gap</span>
        </div>
        <input type="range" class="blindspot-slider" id="grid-slider" min="3" max="30" value="${gridLineThickness}">
      </div>
    `;

    const slider = document.getElementById('grid-slider');
    const grid = document.querySelector('.hermann-grid');
    slider.addEventListener('input', () => {
      gridLineThickness = parseInt(slider.value);
      grid.style.gap = `${gridLineThickness}px`;
      grid.style.padding = `${gridLineThickness}px`;
    });

  } else if (currentTab === 'motion') {
    if (motionState === 'idle') {
      contentArea.innerHTML = `
        <p class="test-instructions">
          Stare at the center of the spinning spiral for 20s, then watch a static pattern **warp and move** before your eyes.
        </p>

        <div class="illusion-box">
          <div class="motion-spiral-container">
            <div class="motion-spiral" id="spiral-wheel"></div>
          </div>
        </div>

        <div class="illusion-controls">
          <button class="btn-primary-glow" id="btn-start-spiral">Stare and Adapt (20s)</button>
        </div>
      `;

      bindAction(document.getElementById('btn-start-spiral'), () => {
        motionState = 'counting';
        motionSecondsLeft = 20;
        renderActiveTab();
        startMotionCountdown();
      });
    } else if (motionState === 'counting') {
      contentArea.innerHTML = `
        <p class="test-instructions" style="color: var(--neon-coral);">
          Keep staring directly at the **center** of the spiral! Don't look away.
        </p>

        <div class="illusion-box">
          <div class="motion-spiral-container">
            <div class="motion-spiral spinning" id="spiral-wheel"></div>
            <div class="illusion-timer" style="position: absolute; font-family: var(--font-header); font-size: 3.5rem; text-shadow: 0 0 10px rgba(0,0,0,0.9); z-index: 10;">
              ${motionSecondsLeft}s
            </div>
          </div>
        </div>

        <div class="illusion-controls">
          <button class="btn-secondary-border" disabled>Adapting Retinal Cells...</button>
        </div>
      `;
    } else if (motionState === 'aftereffect') {
      contentArea.innerHTML = `
        <p class="test-instructions" style="color: var(--neon-emerald);">
          Stare at the static lines. They will appear to **expand and swell outward**!
        </p>

        <div class="illusion-box">
          <div class="motion-spiral-container" style="background: #08090c;">
            <svg viewBox="0 0 200 200" style="width: 90%; height: 90%; overflow: visible;">
              <g stroke="var(--neon-teal)" stroke-width="0.75" fill="none" opacity="0.8">
                <circle cx="100" cy="100" r="10"/>
                <circle cx="100" cy="100" r="20"/>
                <circle cx="100" cy="100" r="30"/>
                <circle cx="100" cy="100" r="40"/>
                <circle cx="100" cy="100" r="50"/>
                <circle cx="100" cy="100" r="60"/>
                <circle cx="100" cy="100" r="70"/>
                <circle cx="100" cy="100" r="80"/>
                <circle cx="100" cy="100" r="90"/>
                <circle cx="100" cy="100" r="100"/>
                
                <line x1="0" y1="0" x2="200" y2="200"/>
                <line x1="200" y1="0" x2="0" y2="200"/>
                <line x1="100" y1="0" x2="100" y2="200"/>
                <line x1="0" y1="100" x2="200" y2="100"/>
              </g>
            </svg>
          </div>
        </div>

        <div class="illusion-controls">
          <button class="btn-primary-glow" id="btn-reset-spiral">Try Again</button>
        </div>
      `;

      bindAction(document.getElementById('btn-reset-spiral'), () => {
        motionState = 'idle';
        renderActiveTab();
      });
    }
  }
}

function startMotionCountdown() {
  motionTimer = setInterval(() => {
    motionSecondsLeft--;
    renderActiveTab();
    
    if (motionSecondsLeft <= 0) {
      clearInterval(motionTimer);
      motionState = 'aftereffect';
      renderActiveTab();
    }
  }, 1000);
}

function renderStageC() {
  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Predictive Vision', 'Stage C: Reality Reconstructed')}
      <div class="stage-container">
        <div class="stage-card-premium">
          <div class="result-grid">
            <div class="result-display-premium">
              <div class="result-glow-circle">
                <div class="result-glow-accent" style="background: rgba(255,170,0,0.35);"></div>
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--neon-amber)" stroke-width="2" style="width: 50px; height: 50px;">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div class="result-label" style="font-size: 0.95rem; margin-top: 1.5rem;">Visual Overlay</div>
              <div class="result-badge" style="background: rgba(255,170,0,0.1); border-color: rgba(255,170,0,0.2); color: var(--neon-amber);">Predictive Loop</div>
            </div>

            <div class="insight-text">
              <h3 class="insight-headline">Your brain edits your reality.</h3>
              <p class="insight-desc">
                None of the three illusions were visual tricks of the eye. They happened because your **cortex adjusts inputs based on top-down logic**:
              </p>
              <p class="insight-desc" style="font-size: 0.95rem;">
                - <strong>Color Constancy:</strong> Your brain knows shadows make things darker, so it mentally "brightened" Square B in the shadow because it expected the checker tile to be light. It didn't show you the raw gray photons; it showed you its computed reflection value.
              </p>
              <p class="insight-desc" style="font-size: 0.95rem;">
                - <strong>Grid Illusion:</strong> High-contrast borders trigger lateral inhibition. Receptors looking at intersections receive inhibiting signals from four directions, causing them to signal lower brightness (darker spots) than lines.
              </p>
              <p class="insight-desc" style="font-size: 0.95rem;">
                - <strong>Motion Aftereffect:</strong> Staring at the spiral exhausted the neural pathways that detect inward motion. When the spiral stopped, the un-fatigued outward-motion sensors dominated, making the static lines warp and expand.
              </p>
            </div>
          </div>

          <div class="stage-actions" style="margin-top: 2rem;">
            <button class="btn-secondary-border" id="btn-retry-predictions">Explore Again</button>
            <a href="#" class="btn-primary-glow">Return to Dashboard</a>
          </div>
        </div>
      </div>
    </div>
  `;

  bindAction(document.getElementById('btn-retry-predictions'), () => {
    init(containerElement);
  });
}
