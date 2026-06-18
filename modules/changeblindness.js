// Module 3: Change Blindness

import { renderHeader, bindAction, renderStageACommon, getAttentionSVG } from './common.js';

let containerElement = null;
let currentStage = 'A'; // 'A', 'B', or 'C'
let startTime = 0;
let totalTime = 0;
let flickerInterval = null;
let flickerState = 'A'; // 'A', 'flash', 'B', 'flash'
let isSolved = false;

export function init(container) {
  containerElement = container;
  currentStage = 'A';
  isSolved = false;
  
  if (flickerInterval) clearInterval(flickerInterval);
  renderStageA();
}

function renderStageA() {
  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Change Blindness', 'Stage A: Attention Bottlenecks')}
      ${renderStageACommon({
        moduleTitle: 'Change Blindness',
        moduleTag: '03. Attention Filter',
        lessonTitle: 'You are blind to 98% of the world.',
        lessonDescHtml: `
          Your brain gives you the illusion of a continuous, high-definition visual field. In reality, only the center of your eye (the **fovea**) can see details sharply.
          <br><br>
          When something shifts, your brain detects the <strong>motion transient</strong> and pivots your eyes to look. If we introduce a gray flash, the motion signal is wiped.
        `,
        sidebarItems: [
          { type: 'core', title: 'Foveal Focus', desc: 'A tiny 2-degree high-definition cone at the center of your sight. The rest is blurry spatial scaffolding.' },
          { type: 'cover', title: 'Saccadic Mask', desc: 'A brain mechanism that shuts off visual feed during eye motions, preventing visual smear.' },
          { type: 'surface', title: 'Attention Frame', desc: 'Your brain tracks objects, not pixels. A gray flash wipes motion signals, forcing item-by-item search.' }
        ],
        diagramSvg: getAttentionSVG(),
        btnId: 'btn-start-changeblindness',
        btnText: 'Begin Attention Test'
      })}
    </div>
  `;

  bindAction(document.getElementById('btn-start-changeblindness'), () => {
    currentStage = 'B';
    renderStageB();
  });
}

function renderStageB() {
  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Change Blindness', 'Stage B: Spot the Difference')}
      <div class="stage-container">
        <div class="stage-card-premium">
          <div class="changeblindness-panel">
            <p class="test-instructions">
              Stare at the scene. It will flicker. One detail is **shifting/disappearing**. Click/tap the changing element as fast as you can.
            </p>

            <div class="vector-canvas-container" id="canvas-container">
              <!-- Flicker Gray Overlay -->
              <div class="flicker-blank" id="flicker-overlay"></div>
              
              <!-- Redesigned Ink-line City Sketch SVG -->
              <svg class="vector-svg" id="city-scene" viewBox="0 0 400 300">
                <!-- White paper back -->
                <rect x="0" y="0" width="400" height="300" fill="#ffffff"/>
                
                <!-- Grid background inside the drawing panel -->
                <path d="M0 30h400M0 60h400M0 90h400M0 120h400M0 150h400M0 180h400M0 210h400M0 240h400M0 270h400" stroke="rgba(0,0,0,0.02)" stroke-width="1"/>
                <path d="M30 0v300M60 0v300M90 0v300M120 0v300M150 0v300M180 0v300M210 0v300M240 0v300M270 0v300M300 0v300M330 0v300M360 0v300" stroke="rgba(0,0,0,0.02)" stroke-width="1"/>

                <!-- Skyscraper 1 (Left) -->
                <rect x="30" y="100" width="70" height="200" fill="#ffffff" stroke="var(--ink)" stroke-width="2"/>
                <!-- Skyscraper Windows -->
                <rect x="42" y="115" width="10" height="15" fill="rgba(0,0,0,0.05)" stroke="var(--ink)" stroke-width="1.2"/>
                <rect x="58" y="115" width="10" height="15" fill="rgba(255, 212, 59, 0.4)" stroke="var(--ink)" stroke-width="1.2"/>
                <rect x="74" y="115" width="10" height="15" fill="rgba(0,0,0,0.05)" stroke="var(--ink)" stroke-width="1.2"/>
                <rect x="42" y="145" width="10" height="15" fill="rgba(255, 212, 59, 0.4)" stroke="var(--ink)" stroke-width="1.2"/>
                <rect x="58" y="145" width="10" height="15" fill="rgba(0,0,0,0.05)" stroke="var(--ink)" stroke-width="1.2"/>
                <rect x="74" y="145" width="10" height="15" fill="rgba(0,0,0,0.05)" stroke="var(--ink)" stroke-width="1.2"/>
                <rect x="42" y="175" width="10" height="15" fill="rgba(0,0,0,0.05)" stroke="var(--ink)" stroke-width="1.2"/>
                <rect x="58" y="175" width="10" height="15" fill="rgba(255, 212, 59, 0.4)" stroke="var(--ink)" stroke-width="1.2"/>
                <rect x="74" y="175" width="10" height="15" fill="rgba(255, 212, 59, 0.4)" stroke="var(--ink)" stroke-width="1.2"/>
                
                <!-- Skyscraper 2 (Center tower) -->
                <rect x="140" y="60" width="80" height="240" fill="#ffffff" stroke="var(--ink)" stroke-width="2"/>
                <line x1="180" y1="20" x2="180" y2="60" stroke="var(--ink)" stroke-width="2"/>
                <circle cx="180" cy="20" r="4.5" fill="var(--neon-pink)" stroke="var(--ink)" stroke-width="1.5"/>
                
                <!-- Skyscraper 3 (Right) -->
                <rect x="270" y="130" width="90" height="170" fill="#ffffff" stroke="var(--ink)" stroke-width="2"/>
                <!-- Crane on Skyscraper 3 -->
                <line x1="315" y1="130" x2="315" y2="105" stroke="var(--ink)" stroke-width="2"/>
                <line x1="280" y1="105" x2="350" y2="105" stroke="var(--ink)" stroke-width="1.8"/>
                
                <!-- Dynamic Changing Sketched Cargo Crate -->
                <g id="crane-cargo" style="pointer-events: all; cursor: pointer;">
                  <rect x="270" y="100" width="90" height="35" fill="transparent"/>
                  <line id="crane-rope" x1="340" y1="105" x2="340" y2="125" stroke="var(--ink)" stroke-width="1.5"/>
                  <rect id="crane-crate" x="333" y="125" width="14" height="10" fill="var(--pastel-amber-dark)" stroke="var(--ink)" stroke-width="1.5" rx="1"/>
                </g>

                <!-- Bridge in background (sketched arches) -->
                <path d="M0 250c80-15 160-15 240 0s80 15 160 0" stroke="var(--ink)" stroke-width="2.5" fill="none"/>
                
                <!-- Trees / Foliage representation -->
                <path d="M10 270c10-5 25-5 35 0M230 280c8-4 18-4 25 0" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
              </svg>
            </div>
            
            <div id="found-feedback-anchor" style="position: relative; width: 100%; height: 0;"></div>
            
            <div class="trials-tracker" style="position: static; margin-top: 1.5rem;" id="timer-display">TIME: 0.0s</div>
          </div>
          <div class="stage-actions" style="margin-top: 1.5rem;">
            <button class="btn-secondary-border" id="btn-give-up">Reveal Difference</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const overlay = document.getElementById('flicker-overlay');
  const container = document.getElementById('canvas-container');
  const timerDisplay = document.getElementById('timer-display');
  
  const craneRope = document.getElementById('crane-rope');
  const craneCrate = document.getElementById('crane-crate');

  isSolved = false;
  startTime = performance.now();
  flickerState = 'A';

  const applyState = (state) => {
    if (state === 'A') {
      overlay.style.display = 'none';
      if (craneRope) {
        craneRope.setAttribute('stroke', 'var(--ink)');
        craneRope.setAttribute('stroke-width', '1.5');
      }
      if (craneCrate) {
        craneCrate.setAttribute('fill', 'var(--pastel-amber-dark)');
        craneCrate.setAttribute('stroke', 'var(--ink)');
      }
    } else if (state === 'B') {
      overlay.style.display = 'none';
      if (craneRope) {
        craneRope.setAttribute('stroke', 'transparent');
      }
      if (craneCrate) {
        craneCrate.setAttribute('fill', 'transparent');
        craneCrate.setAttribute('stroke', 'transparent');
      }
    } else if (state === 'flash') {
      overlay.style.display = 'block';
    }
  };

  const tick = () => {
    if (isSolved) return;

    if (flickerState === 'A') {
      flickerState = 'flash';
      applyState('flash');
      setTimeout(() => {
        flickerState = 'B';
        applyState('B');
        setTimeout(tick, 700);
      }, 100);
    } else if (flickerState === 'B') {
      flickerState = 'flash';
      applyState('flash');
      setTimeout(() => {
        flickerState = 'A';
        applyState('A');
        setTimeout(tick, 700);
      }, 100);
    }
  };

  setTimeout(tick, 700);

  const timerInterval = setInterval(() => {
    if (isSolved) {
      clearInterval(timerInterval);
      return;
    }
    const elapsed = ((performance.now() - startTime) / 1000).toFixed(1);
    timerDisplay.textContent = `TIME: ${elapsed}s`;
  }, 100);

  const triggerSuccess = (e) => {
    if (isSolved) return;
    isSolved = true;
    totalTime = ((performance.now() - startTime) / 1000).toFixed(1);
    
    if (flickerInterval) clearInterval(flickerInterval);
    clearInterval(timerInterval);
    
    overlay.style.display = 'none';
    craneRope.setAttribute('stroke', 'var(--ink)');
    craneRope.setAttribute('stroke-width', '2.5');
    craneCrate.setAttribute('fill', 'var(--pastel-emerald-dark)');
    craneCrate.setAttribute('stroke', 'var(--ink)');

    const feedback = document.createElement('div');
    feedback.className = 'found-feedback feedback-success';
    feedback.textContent = 'SPOTTED!';
    feedback.style.left = `${e.offsetX || 340}px`;
    feedback.style.top = `${(e.offsetY || 120) - 20}px`;
    container.appendChild(feedback);

    setTimeout(() => {
      currentStage = 'C';
      renderStageC(true);
    }, 1200);
  };

  bindAction(document.getElementById('crane-cargo'), (e) => {
    e.stopPropagation();
    triggerSuccess(e);
  });

  bindAction(container, (e) => {
    if (isSolved) return;
    
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const scaleX = 400 / rect.width;
    const scaleY = 300 / rect.height;
    const svgX = x * scaleX;
    const svgY = y * scaleY;

    if (svgX >= 310 && svgX <= 360 && svgY >= 95 && svgY <= 145) {
      triggerSuccess(e);
      return;
    }

    const feedback = document.createElement('div');
    feedback.className = 'found-feedback feedback-fail';
    feedback.textContent = 'NO CHANGE';
    feedback.style.left = `${x}px`;
    feedback.style.top = `${y - 20}px`;
    container.appendChild(feedback);
    
    setTimeout(() => feedback.remove(), 1000);
  });

  bindAction(document.getElementById('btn-give-up'), () => {
    isSolved = true;
    totalTime = "n/a";
    if (flickerInterval) clearInterval(flickerInterval);
    clearInterval(timerInterval);
    
    overlay.style.display = 'none';
    craneRope.setAttribute('stroke', 'var(--ink)');
    craneRope.setAttribute('stroke-width', '2.5');
    craneCrate.setAttribute('fill', 'var(--pastel-pink-dark)');
    craneCrate.setAttribute('stroke', 'var(--ink)');

    setTimeout(() => {
      currentStage = 'C';
      renderStageC(false);
    }, 1500);
  });
}

function renderStageC(success) {
  let headline = success ? "You broke through the blindness." : "Your brain filters reality.";
  let description = "";

  if (success) {
    description = `
      It took you <strong>${totalTime} seconds</strong> to spot the skyscraper crane cargo crate appearing and disappearing. Once focus locked onto it, the change seemed obvious — yet your eyes scanned it multiple times before.
    `;
  } else {
    description = `
      The crane cargo box (dangling on the right-hand skyscraper) was appearing and disappearing in sync with the gray flash. Because the flash masked the movement signal, it was virtually invisible until pointed out.
    `;
  }

  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Change Blindness', 'Stage C: Attention Deconstructed')}
      <div class="stage-container">
        <div class="stage-card-premium">
          <div class="result-grid">
            <div class="result-display-premium">
              <div class="result-glow-circle">
                <div class="result-glow-accent" style="background: rgba(127, 0, 255, 0.15);"></div>
                <span class="result-value" style="font-size: 3rem;">
                  ${success ? totalTime + 's' : 'FAIL'}
                </span>
              </div>
              <div class="result-label" style="font-size: 0.95rem; margin-top: 1.5rem;">Search Duration</div>
              <div class="result-badge" style="background: var(--pastel-purple-dark); color: var(--ink);">
                ${success ? 'Attention Lock-on' : 'Saccadic Blindness'}
              </div>
            </div>

            <div class="insight-text">
              <h3 class="insight-headline">${headline}</h3>
              <p class="insight-desc">
                ${description}
              </p>
              <p class="insight-desc">
                When your eyes move, your brain suspends visual inputs for a fraction of a second so your vision doesn't blur. This is called **saccadic suppression**. 
              </p>
              <p class="insight-desc">
                Because we flicker a gray frame between images, we simulate this suppression. Your brain is forced to search the scene object-by-object, loading it into working memory, rather than letting your hardware motion sensors alert you automatically.
              </p>
            </div>
          </div>

          <div class="stage-actions" style="margin-top: 2rem;">
            <button class="btn-secondary-border" id="btn-retry-change">Retake Test</button>
            <a href="#" class="btn-primary-glow">Return to Dashboard</a>
          </div>
        </div>
      </div>
    </div>
  `;

  bindAction(document.getElementById('btn-retry-change'), () => {
    init(containerElement);
  });
}
