// Module 2: The Blind Spot

import { renderHeader, bindAction, renderStageACommon, getEyeSVG } from './common.js';

let containerElement = null;
let currentStage = 'A'; // 'A', 'B', or 'C'
let isGridBg = true;
let showZone = false;
const blindSpotMin = 56;
const blindSpotMax = 64;

export function init(container) {
  containerElement = container;
  currentStage = 'A';
  isGridBg = true;
  showZone = false;
  
  renderStageA();
}

function renderStageA() {
  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('The Blind Spot', 'Stage A: Optic Gap')}
      ${renderStageACommon({
        moduleTitle: 'The Blind Spot',
        moduleTag: '02. Retinal Void',
        lessonTitle: 'There is a hole in your vision.',
        lessonDescHtml: `
          Your retina is lined with light-sensitive cells, except for one spot: the <strong>optic disk</strong>. This is where all the nerve wires bundle together and exit the eyeball to travel to the brain.
          <br><br>
          Because this exit point has no room for rods or cones, it creates a literal <strong>blind spot</strong> in your field of view. You don't notice it because your brain automatically guesses what <em>should</em> be there.
        `,
        sidebarItems: [
          { type: 'core', title: 'Optic Disk Gate', desc: 'The retinal escape hatch where axon bundles exit the eyeball, devoid of light-sensitive receptors.' },
          { type: 'cover', title: 'Retinal Sheath', desc: 'Rods and cones capture light, but leave a literal 15-degree visual blind gap on the outer field.' },
          { type: 'surface', title: 'Predictive Paint', desc: 'The visual cortex fills in the missing space with surrounding pixel predictions, faking continuous space.' }
        ],
        diagramSvg: getEyeSVG(),
        btnId: 'btn-start-blindspot',
        btnText: 'Enter Blind Spot Lab'
      })}
    </div>
  `;

  bindAction(document.getElementById('btn-start-blindspot'), () => {
    currentStage = 'B';
    renderStageB();
  });
}

function renderStageB() {
  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('The Blind Spot', 'Stage B: Aligning Vision')}
      <div class="stage-container">
        <div class="stage-card-premium">
          <div style="display: flex; flex-direction: column; align-items: center; width: 100%;">
            
            <!-- Calibration Ruler -->
            <div class="calibration-bar-container">
              <div class="calibration-label">CALIBRATION: Thumb-width at arm's length (about 30cm)</div>
              <div class="calibration-bar"></div>
            </div>

            <p class="test-instructions">
              1. Close your <strong>left eye</strong> and stare only at the cross (<strong>+</strong>).<br>
              2. Keep your screen straight. Hold your face about 30cm away.<br>
              3. Slowly slide the circle. At some point, the blue dot will **completely disappear**!
            </p>

            <!-- Test Canvas -->
            <div class="blindspot-canvas ${isGridBg ? 'grid-bg' : ''}" id="test-canvas">
              <span class="blindspot-cross">+</span>
              <div class="blindspot-dot-container" id="dot-container" style="left: 35%;">
                <div class="blindspot-dot" id="focal-dot"></div>
              </div>
            </div>

            <!-- Controls -->
            <div class="slider-container">
              <div class="slider-labels">
                <span>Narrow Angle</span>
                <span>Wide Angle</span>
              </div>
              <input type="range" class="blindspot-slider" id="dot-slider" min="15" max="85" value="35">
            </div>

            <div style="display: flex; gap: 1rem; margin-top: 2rem; flex-wrap: wrap; justify-content: center;">
              <button class="btn-secondary-border" id="btn-toggle-grid">${isGridBg ? 'Use Solid Background' : 'Use Grid Background'}</button>
              <button class="btn-secondary-border" id="btn-toggle-zone">${showZone ? 'Hide Blind Zone' : 'Reveal Blind Zone'}</button>
            </div>

          </div>

          <div class="stage-actions" style="margin-top: 2.5rem;">
            <button class="btn-primary-glow" id="btn-complete-blindspot">
              Reveal Mechanism
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  const slider = document.getElementById('dot-slider');
  const dotContainer = document.getElementById('dot-container');
  const focalDot = document.getElementById('focal-dot');
  const testCanvas = document.getElementById('test-canvas');
  const btnToggleGrid = document.getElementById('btn-toggle-grid');
  const btnToggleZone = document.getElementById('btn-toggle-zone');

  const updateDotPosition = () => {
    const val = parseInt(slider.value);
    dotContainer.style.left = `${val}%`;

    if (val >= blindSpotMin && val <= blindSpotMax) {
      focalDot.style.opacity = '0';
      focalDot.style.transform = 'scale(0)';
    } else {
      focalDot.style.opacity = '1';
      focalDot.style.transform = 'scale(1)';
    }

    if (showZone) {
      if (val >= blindSpotMin && val <= blindSpotMax) {
        testCanvas.style.borderColor = 'var(--neon-emerald)';
      } else {
        testCanvas.style.borderColor = 'rgba(255,255,255,0.1)';
      }
    }
  };

  slider.value = 35;
  updateDotPosition();

  slider.addEventListener('input', updateDotPosition);

  bindAction(btnToggleGrid, () => {
    isGridBg = !isGridBg;
    btnToggleGrid.textContent = isGridBg ? 'Use Solid Background' : 'Use Grid Background';
    testCanvas.classList.toggle('grid-bg', isGridBg);
  });

  bindAction(btnToggleZone, () => {
    showZone = !showZone;
    btnToggleZone.textContent = showZone ? 'Hide Blind Zone' : 'Reveal Blind Zone';
    
    if (showZone) {
      testCanvas.style.boxShadow = `inset 0 0 20px rgba(0,242,254,0.1)`;
      let zoneIndicator = document.getElementById('zone-marker');
      if (!zoneIndicator) {
        zoneIndicator = document.createElement('div');
        zoneIndicator.id = 'zone-marker';
        zoneIndicator.style.cssText = `
          position: absolute;
          left: ${blindSpotMin}%;
          width: ${blindSpotMax - blindSpotMin}%;
          height: 100%;
          background: rgba(0, 242, 254, 0.08);
          border-left: 1px dashed rgba(0, 242, 254, 0.3);
          border-right: 1px dashed rgba(0, 242, 254, 0.3);
          top: 0;
          pointer-events: none;
        `;
        testCanvas.appendChild(zoneIndicator);
      }
    } else {
      testCanvas.style.boxShadow = '';
      const zoneIndicator = document.getElementById('zone-marker');
      if (zoneIndicator) zoneIndicator.remove();
      testCanvas.style.borderColor = '';
    }
    updateDotPosition();
  });

  bindAction(document.getElementById('btn-complete-blindspot'), () => {
    currentStage = 'C';
    renderStageC();
  });
}

function renderStageC() {
  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('The Blind Spot', 'Stage C: Predictive Filling')}
      <div class="stage-container">
        <div class="stage-card-premium">
          <div class="result-grid">
            <div class="result-display-premium">
              <div class="result-glow-circle">
                <div class="result-glow-accent" style="background: rgba(79, 172, 254, 0.35);"></div>
                <span class="result-value" style="font-size: 3rem; font-weight: 800; color: var(--neon-blue);">VOID</span>
                <div style="position: absolute; width: 30px; height: 30px; border-radius: 50%; background: var(--bg-deep); border: 2px dashed var(--neon-coral); right: 15px; top: 15px; animation: pulse-dot 1.5s infinite alternate;"></div>
              </div>
              <div class="result-label" style="font-size: 0.95rem; margin-top: 1.5rem;">Visual Optic Disk</div>
              <div class="result-badge" style="background: rgba(79,172,254,0.1); border-color: rgba(79,172,254,0.2); color: var(--neon-blue);">Active filling-in</div>
            </div>

            <div class="insight-text">
              <h3 class="insight-headline">Your brain faked reality to hide the gap.</h3>
              <p class="insight-desc">
                When the blue dot hit your optic gap, it disappeared. But you didn't see a black hole or static. If you had the grid active, your brain **drew the lines right through the blind spot** based on the surrounding layout.
              </p>
              <p class="insight-desc">
                This is **predictive processing**. Your visual system isn't displaying a raw camera feed. It generates a top-down model of reality and updates it only when there is a mismatch. Since it expects the grid to continue, it renders the grid.
              </p>
            </div>
          </div>

          <div class="stage-actions" style="margin-top: 2rem;">
            <button class="btn-secondary-border" id="btn-retry-blindspot">Retake Test</button>
            <a href="#" class="btn-primary-glow">Return to Dashboard</a>
          </div>
        </div>
      </div>
    </div>
  `;

  bindAction(document.getElementById('btn-retry-blindspot'), () => {
    init(containerElement);
  });
}
