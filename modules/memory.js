// Module 5: Working Memory Span

import { renderHeader, bindAction, renderStageACommon, getMemorySVG } from './common.js';

let containerElement = null;
let currentStage = 'A'; // 'A', 'B', or 'C'
let currentLength = 3;
let currentSequence = [];
let userSequence = [];
let testState = 'idle'; // 'idle', 'countdown', 'displaying', 'inputting', 'success', 'fail'

export function init(container) {
  containerElement = container;
  currentStage = 'A';
  currentLength = 3;
  testState = 'idle';
  
  renderStageA();
}

function renderStageA() {
  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Working Memory', "Stage A: Miller's Buffer")}
      ${renderStageACommon({
        moduleTitle: 'Working Memory',
        moduleTag: '05. Prefrontal Buffer',
        lessonTitle: 'Your active CPU buffer is tiny.',
        lessonDescHtml: `
          While long-term memories are compiled in the hippocampus, active thinking relies on <strong>Working Memory</strong>, handled by the <strong>Prefrontal Cortex</strong>.
          <br><br>
          Working memory is highly volatile: it holds information for only <strong>15–30 seconds</strong> and has an extremely limited capacity.
        `,
        sidebarItems: [
          { type: 'core', title: 'Prefrontal Buffer', desc: 'A fast prefrontal scratchpad holding active numbers, locations, and tokens. Volatile.' },
          { type: 'cover', title: 'Hippocampal Cache', desc: 'Temporary routing buffer that indexes active thoughts for long-term consolidation.' },
          { type: 'surface', title: 'Miller Boundary', desc: 'The physical capacity threshold of the scratchpad. Limits normal recall to 7±2 data chunks.' }
        ],
        diagramSvg: getMemorySVG(),
        btnId: 'btn-start-memory',
        btnText: 'Begin Buffer Test'
      })}
    </div>
  `;

  bindAction(document.getElementById('btn-start-memory'), () => {
    currentStage = 'B';
    startTestTrial();
  });
}

function generateSequence(length) {
  const seq = [];
  for (let i = 0; i < length; i++) {
    seq.push(Math.floor(Math.random() * 10));
  }
  return seq;
}

function startTestTrial() {
  currentSequence = generateSequence(currentLength);
  userSequence = [];
  testState = 'countdown';
  renderStageB();
  runCountdown();
}

function renderStageB() {
  let dotsHtml = '';
  for (let i = 0; i < currentLength; i++) {
    dotsHtml += `<div class="feedback-dot" id="dot-${i}"></div>`;
  }

  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Working Memory', `Stage B: Length ${currentLength}`)}
      <div class="stage-container">
        <div class="stage-card-premium">
          <div class="test-panel-premium">
            <div class="memory-board">
              <div class="memory-display" id="mem-display">3</div>
              
              <div class="memory-input-container" id="keypad-container" style="display: none; opacity: 0; transition: opacity 0.3s ease;">
                <div class="memory-feedback-dots">
                  ${dotsHtml}
                </div>
                
                <div class="memory-keypad">
                  <button class="btn-keypad" data-val="1">1</button>
                  <button class="btn-keypad" data-val="2">2</button>
                  <button class="btn-keypad" data-val="3">3</button>
                  <button class="btn-keypad" data-val="4">4</button>
                  <button class="btn-keypad" data-val="5">5</button>
                  <button class="btn-keypad" data-val="6">6</button>
                  <button class="btn-keypad" data-val="7">7</button>
                  <button class="btn-keypad" data-val="8">8</button>
                  <button class="btn-keypad" data-val="9">9</button>
                  <button class="btn-keypad btn-keypad-action" data-val="clear">Clear</button>
                  <button class="btn-keypad" data-val="0">0</button>
                  <button class="btn-keypad btn-keypad-action" data-val="back">Del</button>
                </div>
              </div>
            </div>
          </div>
          <div class="stage-actions">
            <button class="btn-secondary-border" id="btn-restart-memory">Restart Test</button>
          </div>
        </div>
      </div>
    </div>
  `;

  bindAction(document.getElementById('btn-restart-memory'), () => {
    init(containerElement);
  });
}

function runCountdown() {
  const display = document.getElementById('mem-display');
  let count = 3;
  display.textContent = count;
  display.style.color = 'var(--neon-amber)';

  const interval = setInterval(() => {
    count--;
    if (count > 0) {
      display.textContent = count;
    } else if (count === 0) {
      display.textContent = 'GO!';
      display.style.color = 'var(--neon-teal)';
    } else {
      clearInterval(interval);
      testState = 'displaying';
      displaySequence();
    }
  }, 900);
}

function displaySequence() {
  const display = document.getElementById('mem-display');
  display.style.color = 'var(--ink)';
  
  let index = 0;
  
  const showNextDigit = () => {
    if (index < currentSequence.length) {
      display.textContent = currentSequence[index];
      display.style.opacity = '1';
      
      setTimeout(() => {
        display.style.opacity = '0';
        index++;
        setTimeout(showNextDigit, 250);
      }, 800);
    } else {
      display.style.display = 'none';
      testState = 'inputting';
      
      const keypadContainer = document.getElementById('keypad-container');
      if (keypadContainer) {
        keypadContainer.style.display = 'flex';
        keypadContainer.offsetHeight;
        keypadContainer.style.opacity = '1';
      }
      setupKeypadListeners();
    }
  };

  showNextDigit();
}

function setupKeypadListeners() {
  const buttons = document.querySelectorAll('.btn-keypad');
  buttons.forEach(btn => {
    bindAction(btn, () => {
      if (testState !== 'inputting') return;

      const val = btn.getAttribute('data-val');
      
      if (val === 'clear') {
        userSequence = [];
        updateDots();
      } else if (val === 'back') {
        userSequence.pop();
        updateDots();
      } else {
        if (userSequence.length < currentLength) {
          userSequence.push(parseInt(val));
          updateDots();
          
          if (userSequence.length === currentLength) {
            testState = 'checking';
            verifyInput();
          }
        }
      }
    });
  });
}

function updateDots() {
  for (let i = 0; i < currentLength; i++) {
    const dot = document.getElementById(`dot-${i}`);
    if (dot) {
      if (i < userSequence.length) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    }
  }
}

function verifyInput() {
  const isCorrect = userSequence.every((val, index) => val === currentSequence[index]);
  const dots = document.querySelectorAll('.feedback-dot');
  
  if (isCorrect) {
    testState = 'success';
    dots.forEach(dot => {
      dot.style.background = 'var(--pastel-emerald-dark)';
      dot.style.borderColor = 'var(--ink)';
      dot.style.boxShadow = '2px 2px 0px var(--ink)';
    });

    setTimeout(() => {
      currentLength++;
      startTestTrial();
    }, 1200);
  } else {
    testState = 'fail';
    dots.forEach(dot => {
      dot.style.background = 'var(--pastel-pink-dark)';
      dot.style.borderColor = 'var(--ink)';
      dot.style.boxShadow = '2px 2px 0px var(--ink)';
    });

    const displayElement = document.getElementById('keypad-container');
    if (displayElement) {
      displayElement.style.animation = 'shake 0.4s ease';
      const style = document.createElement('style');
      style.textContent = `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-8px); }
          40%, 80% { transform: translateX(8px); }
        }
      `;
      document.head.appendChild(style);
      setTimeout(() => style.remove(), 500);
    }

    setTimeout(() => {
      currentStage = 'C';
      renderStageC();
    }, 1500);
  }
}

function renderStageC() {
  const maxSpan = currentLength - 1;
  
  let headline = "Prefrontal buffer capacity hit.";
  let badgeColor = "var(--ink)";
  let evaluation = "Standard storage";
  let colorGlow = "rgba(0, 255, 136, 0.15)";

  if (maxSpan >= 9) {
    headline = "Your frontal lobes are outstanding.";
    evaluation = "High buffer capacity";
  } else if (maxSpan >= 6) {
    headline = "A solid working memory.";
    evaluation = "Average capacity";
  } else {
    headline = "Your attention filter is dropping packets.";
    evaluation = "Narrow buffer";
    colorGlow = "rgba(255, 51, 102, 0.15)";
  }

  containerElement.innerHTML = `
    <div class="module-screen">
      ${renderHeader('Working Memory', 'Stage C: Memory Span Result')}
      <div class="stage-container">
        <div class="stage-card-premium">
          <div class="result-grid">
            <div class="result-display-premium">
              <div class="result-glow-circle">
                <div class="result-glow-accent" style="background: ${colorGlow};"></div>
                <span class="result-value" style="font-size: 3.5rem;">${maxSpan}</span>
                <span style="font-family: var(--font-mono); font-size: 1.1rem; color: var(--ink); margin-top: -0.25rem;">digits</span>
              </div>
              <div class="result-label" style="font-size: 0.95rem; margin-top: 1.5rem;">Maximum Recall</div>
              <div class="result-badge" style="background: var(--pastel-emerald-dark); color: ${badgeColor};">${evaluation}</div>
            </div>

            <div class="insight-text">
              <h3 class="insight-headline">${headline}</h3>
              <p class="insight-desc">
                You successfully memorized a sequence of **${maxSpan}** digits before failing at **${currentLength}** digits. 
              </p>
              <p class="insight-desc">
                This places you in line with **Miller's magic number 7±2** — the biological threshold of working memory slots. When you hit this limit, the prefrontal cortex suffers from **cognitive bottlenecking** and older items are overwritten to make room for new ones.
              </p>
              <p class="insight-desc" style="font-size: 0.95rem;">
                <strong>Pro-Tip:</strong> You can cheat this limit through **chunking**. Memorizing "3-8-2-9" is processed as 4 separate chunks, but grouping them into "38" and "29" collapses them into just 2 chunks, freeing up slots in your neural scratchpad.
              </p>
            </div>
          </div>

          <div class="stage-actions" style="margin-top: 2rem;">
            <button class="btn-secondary-border" id="btn-retry-memory">Retake Test</button>
            <a href="#" class="btn-primary-glow">Return to Dashboard</a>
          </div>
        </div>
      </div>
    </div>
  `;

  bindAction(document.getElementById('btn-retry-memory'), () => {
    init(containerElement);
  });
}
