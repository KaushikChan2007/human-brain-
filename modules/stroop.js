// Module 4: Stroop Effect

import { renderHeader, bindAction, renderStageACommon, getStroopConflictSVG } from './common.js';

let containerElement = null;
let currentStage = 'A'; // 'A', 'B', or 'C'
let deck = [];
let currentIndex = 0;
let results = {
  congruent: [],
  incongruent: []
};
let errors = {
  congruent: 0,
  incongruent: 0
};
let trialStartTime = 0;

const COLORS = {
  red: { name: 'RED', hex: '#d52b58' },      // Darker rich red for light mode
  blue: { name: 'BLUE', hex: '#2b6cb0' },    // Darker rich blue
  green: { name: 'GREEN', hex: '#2f855a' },  // Darker rich green
  yellow: { name: 'YELLOW', hex: '#c05621' },// Darker amber/orange
  purple: { name: 'PURPLE', hex: '#6b46c1' } // Rich purple
};

const COLOR_KEYS = Object.keys(COLORS);

export function init(container) {
  containerElement = container;
  currentStage = 'A';
  deck = [];
  currentIndex = 0;
  results = { congruent: [], incongruent: [] };
  errors = { congruent: 0, incongruent: 0 };
  
  renderStageA();
}

function generateDeck() {
  const tempDeck = [];
  
  for (let i = 0; i < 8; i++) {
    const key = COLOR_KEYS[i % COLOR_KEYS.length];
    tempDeck.push({
      word: COLORS[key].name,
      inkColor: key,
      congruent: true
    });
  }
  
  for (let i = 0; i < 8; i++) {
    const wordKey = COLOR_KEYS[i % COLOR_KEYS.length];
    let inkKey = COLOR_KEYS[(i + 1) % COLOR_KEYS.length];
    if (inkKey === wordKey) {
      inkKey = COLOR_KEYS[(i + 2) % COLOR_KEYS.length];
    }
    tempDeck.push({
      word: COLORS[wordKey].name,
      inkColor: inkKey,
      congruent: false
    });
  }
  
  return tempDeck.sort(() => Math.random() - 0.5);
}

function renderStageA() {
  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Stroop Conflict', 'Stage A: Executive Conflict')}
      ${renderStageACommon({
        moduleTitle: 'Stroop Conflict',
        moduleTag: '04. Cognitive Override',
        lessonTitle: 'Your habits are running on autopilot.',
        lessonDescHtml: `
          Since childhood, you've trained your brain to read words automatically. Reading is a <strong>highly automated cognitive process</strong>.
          <br><br>
          Naming colors is deliberate and slower. When the word <strong>RED</strong> is printed in <span style="color: var(--neon-blue); font-weight: 700;">BLUE</span>, these pathways collide in your <strong>Anterior Cingulate Cortex (ACC)</strong>.
        `,
        sidebarItems: [
          { type: 'core', title: 'Reading Path', desc: 'Highly automated word reading pathway in the left occipitotemporal system. Instant and involuntary.' },
          { type: 'cover', title: 'Naming Path', desc: 'Controlled color naming pathway in the frontal eye fields. Requires active attention.' },
          { type: 'surface', title: 'ACC Collision', desc: 'The Anterior Cingulate Cortex resolves the conflict between pathways, introducing a response lag.' }
        ],
        diagramSvg: getStroopConflictSVG(),
        btnId: 'btn-start-stroop',
        btnText: 'Start Stroop Conflict'
      })}
    </div>
  `;

  bindAction(document.getElementById('btn-start-stroop'), () => {
    deck = generateDeck();
    currentStage = 'B';
    renderStageB();
  });
}

function renderStageB() {
  if (currentIndex >= deck.length) {
    currentStage = 'C';
    renderStageC();
    return;
  }

  const trial = deck[currentIndex];
  const inkHex = COLORS[trial.inkColor].hex;

  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Stroop Conflict', `Stage B: Trial ${currentIndex + 1} of ${deck.length}`)}
      <div class="stage-container">
        <div class="stage-card-premium">
          <div class="test-panel-premium">
            <div class="trials-tracker">TRIAL ${currentIndex + 1} / ${deck.length}</div>
            
            <div class="stroop-deck">
              <div class="stroop-word" id="stroop-word-element" style="color: ${inkHex};">
                ${trial.word}
              </div>
              
              <div class="stroop-buttons">
                <button class="btn-stroop btn-stroop-red" data-color="red">RED</button>
                <button class="btn-stroop btn-stroop-blue" data-color="blue">BLUE</button>
                <button class="btn-stroop btn-stroop-green" data-color="green">GREEN</button>
                <button class="btn-stroop btn-stroop-yellow" data-color="yellow">YELLOW</button>
                <button class="btn-stroop btn-stroop-purple" data-color="purple">PURPLE</button>
              </div>

              <div class="stroop-warning-banner" id="warning-banner">Too fast! Accidental tap recycled.</div>
            </div>
          </div>
          <div class="stage-actions">
            <button class="btn-secondary-border" id="btn-restart-stroop">Restart Test</button>
          </div>
        </div>
      </div>
    </div>
  `;

  trialStartTime = performance.now();
  const warningBanner = document.getElementById('warning-banner');

  const buttons = document.querySelectorAll('.btn-stroop');
  buttons.forEach(btn => {
    bindAction(btn, () => {
      const responseTime = performance.now() - trialStartTime;
      const chosenColor = btn.getAttribute('data-color');

      if (responseTime < 150) {
        warningBanner.classList.add('visible');
        deck.push(trial);
        
        setTimeout(() => {
          renderStageB();
        }, 800);
        return;
      }

      const isCorrect = (chosenColor === trial.inkColor);
      
      if (isCorrect) {
        if (trial.congruent) {
          results.congruent.push(responseTime);
        } else {
          results.incongruent.push(responseTime);
        }
      } else {
        if (trial.congruent) {
          errors.congruent++;
        } else {
          errors.incongruent++;
        }
      }

      currentIndex++;
      renderStageB();
    });
  });

  bindAction(document.getElementById('btn-restart-stroop'), () => {
    init(containerElement);
  });
}

function renderStageC() {
  const avgCongruent = results.congruent.length > 0 
    ? Math.round(results.congruent.reduce((a,b)=>a+b, 0) / results.congruent.length) 
    : 0;
  
  const avgIncongruent = results.incongruent.length > 0 
    ? Math.round(results.incongruent.reduce((a,b)=>a+b, 0) / results.incongruent.length) 
    : 0;

  const stroopDelta = avgIncongruent - avgCongruent;
  const totalErrors = errors.congruent + errors.incongruent;
  const accuracy = Math.round(((deck.length - totalErrors) / deck.length) * 100);

  let statusMsg = "Standard cognitive resistance.";
  let badgeColor = "var(--ink)";
  let colorGlow = "rgba(255, 0, 127, 0.15)";
  
  if (stroopDelta > 200) {
    statusMsg = "High interference. Automated habits dominate.";
  } else if (stroopDelta < 80 && stroopDelta > 0) {
    statusMsg = "Exceptional cognitive override ability.";
    badgeColor = "var(--ink)";
    colorGlow = "rgba(0, 255, 136, 0.15)";
  } else if (stroopDelta <= 0) {
    statusMsg = "Equalized speed. Did you ignore reading?";
  }

  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Stroop Conflict', 'Stage C: Cognitive Result')}
      <div class="stage-container">
        <div class="stage-card-premium">
          <div class="result-grid">
            <div class="result-display-premium">
              <div class="result-glow-circle">
                <div class="result-glow-accent" style="background: ${colorGlow};"></div>
                <span class="result-value" style="font-size: 3.5rem;">+${stroopDelta}</span>
                <span style="font-family: var(--font-mono); font-size: 1.1rem; color: var(--ink); margin-top: -0.25rem;">ms</span>
              </div>
              <div class="result-label" style="font-size: 0.95rem; margin-top: 1.5rem;">Stroop Interference</div>
              <div class="result-badge" style="background: var(--pastel-pink-dark); color: ${badgeColor};">${statusMsg}</div>
            </div>

            <div class="insight-text">
              <h3 class="insight-headline">Your habits got in the way.</h3>
              <p class="insight-desc">
                When the word and ink color matched, you responded in **${avgCongruent}ms**. When they clashed, your speed dropped to **${avgIncongruent}ms** — adding a delay of **${stroopDelta}ms** and hitting **${accuracy}% accuracy**.
              </p>
              
              <div class="reaction-graph-container">
                <div class="reaction-graph-bar">
                  <span class="bar-label">Congruent (Match)</span>
                  <div class="bar-wrapper">
                    <div class="bar-fill" id="cong-bar-fill" style="background: var(--pastel-teal-dark); width: 0%;"></div>
                  </div>
                  <span class="bar-value">${avgCongruent} ms</span>
                </div>
                
                <div class="reaction-graph-bar">
                  <span class="bar-label">Incongruent (Clash)</span>
                  <div class="bar-wrapper">
                    <div class="bar-fill" id="incong-bar-fill" style="background: var(--pastel-pink-dark); width: 0%;"></div>
                  </div>
                  <span class="bar-value">${avgIncongruent} ms</span>
                </div>
              </div>

              <p class="insight-desc" style="margin-top: 1.5rem; font-size: 0.95rem;">
                This delay is the **Stroop interference effect**. That extra time is the literal physical duration your brain needed to identify the conflict, inhibit the automatic reading reflex in your occipitotemporal path, and activate the correct naming signals.
              </p>
            </div>
          </div>

          <div class="stage-actions" style="margin-top: 2rem;">
            <button class="btn-secondary-border" id="btn-retry-stroop">Retake Test</button>
            <a href="#" class="btn-primary-glow">Return to Dashboard</a>
          </div>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    const maxVal = Math.max(avgCongruent, avgIncongruent, 600);
    const congBar = document.getElementById('cong-bar-fill');
    const incongBar = document.getElementById('incong-bar-fill');

    if (congBar) congBar.style.width = `${(avgCongruent / maxVal) * 100}%`;
    if (incongBar) incongBar.style.width = `${(avgIncongruent / maxVal) * 100}%`;
  }, 100);

  bindAction(document.getElementById('btn-retry-stroop'), () => {
    init(containerElement);
  });
}
