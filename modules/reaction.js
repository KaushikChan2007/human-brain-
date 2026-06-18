// Module 1: Reaction Speed

import { renderHeader, bindAction, renderStageACommon, getNeuronSVG } from './common.js';

let containerElement = null;
let currentStage = 'A'; // 'A', 'B', or 'C'
let trials = [];
let currentTrial = 0;
const totalTrials = 5;
let timerState = 'idle'; // 'idle', 'waiting', 'ready', 'foul'
let timeoutId = null;
let startTime = 0;

export function init(container) {
  containerElement = container;
  currentStage = 'A';
  trials = [];
  currentTrial = 0;
  timerState = 'idle';
  
  renderStageA();
}

function renderStageA() {
  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Reaction Speed', 'Stage A: Synaptic Gate')}
      ${renderStageACommon({
        moduleTitle: 'Reaction Speed',
        moduleTag: '01. Neural Latency',
        lessonTitle: 'Your impulses are running on lag.',
        lessonDescHtml: `
          When a flash of light hits your eye, it takes time to convert into an electrical pulse. That pulse must travel down your optic nerve, enter the visual cortex, traverse complex decision networks, and finally activate your hand's motor pathways.
          <br><br>
          Every single connection between two brain cells (a <strong>synapse</strong>) introduces a delay of about <strong>0.5ms</strong> as chemicals drift across the gap.
        `,
        sidebarItems: [
          { type: 'core', title: 'Axon Impulse', desc: 'Sodium-potassium channels trigger action potentials, transmitting electrical sparks down the axon.' },
          { type: 'cover', title: 'Synaptic Cleft', desc: 'Vesicles release neurotransmitters to bridge the 20nm chemical gap, adding a mandatory 0.5ms delay.' },
          { type: 'surface', title: 'Motor Response', desc: 'Motor neurons trigger acetylcholine release at muscle junctions, initiating physical contraction.' }
        ],
        diagramSvg: getNeuronSVG(),
        btnId: 'btn-start-test',
        btnText: 'Begin Speed Test'
      })}
    </div>
  `;

  bindAction(document.getElementById('btn-start-test'), () => {
    currentStage = 'B';
    renderStageB();
  });
}

function renderStageB() {
  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Reaction Speed', `Stage B: Trial ${currentTrial + 1} of ${totalTrials}`)}
      <div class="stage-container">
        <div class="stage-card-premium">
          <div class="test-panel-premium" id="reaction-panel">
            <div class="reaction-trigger-area reaction-state-waiting" id="reaction-trigger">
              <div class="trials-tracker" id="trials-tracker">TRIAL ${currentTrial + 1} / ${totalTrials}</div>
              <div class="test-prompt" id="reaction-prompt">Tap and Hold. Wait for Green.</div>
              <div class="reaction-indicator-dot" id="foul-dot"></div>
            </div>
          </div>
          <div class="stage-actions">
            <button class="btn-secondary-border" id="btn-restart-reaction">Restart Test</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const panel = document.getElementById('reaction-trigger');
  const prompt = document.getElementById('reaction-prompt');
  const tracker = document.getElementById('trials-tracker');
  const dot = document.getElementById('foul-dot');

  if (timeoutId) clearTimeout(timeoutId);
  timerState = 'idle';

  let touchStarted = false;

  const handlePress = () => {
    if (timerState === 'idle') {
      timerState = 'waiting';
      panel.className = 'reaction-trigger-area reaction-state-waiting';
      prompt.textContent = 'Wait for Flash...';
      dot.style.display = 'block';
      tracker.textContent = `TRIAL ${currentTrial + 1} / ${totalTrials}`;

      const delay = 1800 + Math.random() * 2700;
      timeoutId = setTimeout(() => {
        timerState = 'ready';
        panel.className = 'reaction-trigger-area reaction-state-flash';
        prompt.textContent = 'TAP NOW!';
        dot.style.display = 'none';
        startTime = performance.now();
      }, delay);
      
      touchStarted = true;
    }
  };

  const handleRelease = () => {
    if (!touchStarted) return;
    touchStarted = false;

    if (timerState === 'waiting') {
      clearTimeout(timeoutId);
      timerState = 'foul';
      panel.className = 'reaction-trigger-area reaction-state-foul';
      prompt.textContent = 'FALSE START! Release and Hold.';
      dot.style.display = 'none';
      
      setTimeout(() => {
        timerState = 'idle';
        panel.className = 'reaction-trigger-area reaction-state-waiting';
        prompt.textContent = 'Tap and Hold. Wait for Green.';
        dot.style.display = 'block';
      }, 1500);

    } else if (timerState === 'ready') {
      const endTime = performance.now();
      const score = Math.round(endTime - startTime);
      trials.push(score);
      
      timerState = 'idle';
      currentTrial++;

      if (currentTrial < totalTrials) {
        renderStageB();
      } else {
        currentStage = 'C';
        renderStageC();
      }
    }
  };

  bindAction(panel, (e) => {
    e.preventDefault();
    if (timerState === 'idle') {
      handlePress();
    } else {
      handleRelease();
    }
  });

  bindAction(document.getElementById('btn-restart-reaction'), () => {
    init(containerElement);
  });
}

function renderStageC() {
  const average = Math.round(trials.reduce((a, b) => a + b, 0) / trials.length);
  
  let headline = "Your impulses are cruising.";
  let evaluation = "average response";
  let colorGlow = "rgba(79, 172, 254, 0.4)";
  
  if (average < 180) {
    headline = "Your skull contains pure electricity.";
    evaluation = "lightning reflexes";
    colorGlow = "rgba(0, 255, 136, 0.4)";
  } else if (average > 270) {
    headline = "Your synaptic pathways are leisurely.";
    evaluation = "relaxed transmission";
    colorGlow = "rgba(255, 51, 102, 0.4)";
  }

  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Reaction Speed', 'Stage C: Synaptic Breakdown')}
      <div class="stage-container">
        <div class="stage-card-premium">
          <div class="result-grid">
            <div class="result-display-premium">
              <div class="result-glow-circle">
                <div class="result-glow-accent" style="background: ${colorGlow};"></div>
                <span class="result-value" style="font-size: 3.5rem;">${average}</span>
                <span style="font-family: var(--font-mono); font-size: 1.1rem; color: var(--neon-teal); margin-top: -0.25rem;">ms</span>
              </div>
              <div class="result-label" style="font-size: 0.95rem; margin-top: 1.5rem;">Average Speed</div>
              <div class="result-badge">${evaluation}</div>
            </div>
            
            <div class="insight-text">
              <h3 class="insight-headline">${headline}</h3>
              <p class="insight-desc">
                Your brain registered the green light and fired motor neurons in ${average} milliseconds. For comparison, the standard human reaction speed is about <strong>200–250ms</strong>.
              </p>
              
              <div class="reaction-graph-container">
                <div class="reaction-graph-bar">
                  <span class="bar-label">Your Reflexes</span>
                  <div class="bar-wrapper">
                    <div class="bar-fill" id="your-bar-fill" style="background: linear-gradient(to right, var(--neon-teal), var(--neon-blue)); width: 0%;"></div>
                  </div>
                  <span class="bar-value" id="your-bar-val">${average} ms</span>
                </div>
                
                <div class="reaction-graph-bar">
                  <span class="bar-label">Human Average</span>
                  <div class="bar-wrapper">
                    <div class="bar-fill" id="avg-bar-fill" style="background: var(--text-dim); width: 0%;"></div>
                  </div>
                  <span class="bar-value">225 ms</span>
                </div>
                
                <div class="reaction-graph-bar">
                  <span class="bar-label">Synapse Gap</span>
                  <div class="bar-wrapper">
                    <div class="bar-fill" id="synapse-bar-fill" style="background: var(--neon-coral); width: 0%;"></div>
                  </div>
                  <span class="bar-value">~10 ms</span>
                </div>
              </div>
              
              <p class="insight-desc" style="margin-top: 1.5rem; font-size: 0.95rem;">
                Of those ${average}ms, about <strong>50ms</strong> was visual conversion, <strong>30ms</strong> was motor transmission down your spine, and the rest was the decision conflict resolution within your cortex.
              </p>
            </div>
          </div>
          
          <div class="stage-actions" style="margin-top: 2rem;">
            <button class="btn-secondary-border" id="btn-retry-reaction">Retake Test</button>
            <a href="#" class="btn-primary-glow">Return to Dashboard</a>
          </div>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    const yourBar = document.getElementById('your-bar-fill');
    const avgBar = document.getElementById('avg-bar-fill');
    const synBar = document.getElementById('synapse-bar-fill');

    if (yourBar) yourBar.style.width = `${Math.min(100, (average / 450) * 100)}%`;
    if (avgBar) avgBar.style.width = `${(225 / 450) * 100}%`;
    if (synBar) synBar.style.width = `${(10 / 450) * 100}%`;
  }, 100);

  bindAction(document.getElementById('btn-retry-reaction'), () => {
    init(containerElement);
  });
}
