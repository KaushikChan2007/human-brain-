// Shared common templates, SVGs, and helper functions for NeuroLab redesign (Infographic Sketchbook)

/**
 * Standard module navigation header.
 */
export function renderHeader(title, stepText) {
  return `
    <div class="module-nav">
      <a href="#" class="btn-back-premium" id="back-to-home">
        <svg fill="none" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        Back to Labs
      </a>
      <div class="module-title-container">
        <h2 class="module-title">${title}</h2>
        <span class="module-step-indicator">${stepText}</span>
      </div>
    </div>
  `;
}

/**
 * Helper to render Stage A with the 3-column cell-portfolio mockup style.
 */
export function renderStageACommon({
  moduleTitle,
  moduleTag,
  lessonTitle,
  lessonDescHtml,
  sidebarItems, // Array of { title, desc, type: 'core'|'cover'|'surface' }
  diagramSvg,
  btnId,
  btnText
}) {
  const sidebarHtml = sidebarItems.map((item, index) => {
    let thumbClass = 'thumb-core';
    if (item.type === 'cover') thumbClass = 'thumb-cover';
    if (item.type === 'surface') thumbClass = 'thumb-surface';

    return `
      <div class="breakdown-item">
        <div class="breakdown-thumb ${thumbClass}">${index + 1}</div>
        <div class="breakdown-details">
          <span class="breakdown-label">${item.title}</span>
          <span class="breakdown-desc">${item.desc}</span>
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="stage-container">
      <div class="stage-card-premium">
        <div class="lesson-grid-redesign">
          <!-- Column 1: Text & Actions -->
          <div class="lesson-text-col">
            <div>
              <span class="lesson-tag">${moduleTag}</span>
              <h3 class="lesson-title-redesign">${lessonTitle}</h3>
              <div class="lesson-desc-redesign">
                ${lessonDescHtml}
              </div>
            </div>
            <div class="stage-actions" style="justify-content: flex-start; margin-top: 1.5rem;">
              <button class="btn-primary-glow" id="${btnId}">
                ${btnText}
                <svg fill="none" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>

          <!-- Column 2: Breakdown Sidebar -->
          <div class="breakdown-sidebar">
            <span class="breakdown-sidebar-title">Infographic Breakdown</span>
            ${sidebarHtml}
          </div>

          <!-- Column 3: Chalkboard Diagram -->
          <div class="lesson-diagram-col">
            ${diagramSvg}
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Zero-latency pointer listener.
 */
export function bindAction(element, callback) {
  if (!element) return;
  
  const handler = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    callback(e);
  };
  
  element.addEventListener('pointerdown', handler, { passive: false });
  return () => {
    element.removeEventListener('pointerdown', handler);
  };
}

// Marker ink animation and style overrides
const inkStyles = `
<style>
  @keyframes spark-flow {
    0% { stroke-dashoffset: 24; }
    100% { stroke-dashoffset: 0; }
  }
  @keyframes vesicle-drift {
    0% { transform: translateY(0) scale(1); opacity: 0.8; }
    80% { transform: translateY(30px) scale(0.8); opacity: 0.8; }
    100% { transform: translateY(30px) scale(0); opacity: 0; }
  }
  @keyframes ray-glow {
    0% { opacity: 0.4; }
    100% { opacity: 1; }
  }
  @keyframes burst-glow {
    0% { transform: scale(0.95); opacity: 0.7; }
    100% { transform: scale(1.05); opacity: 1; }
  }
  .spark-line {
    stroke-dasharray: 6 6;
    animation: spark-flow 1.2s linear infinite;
  }
  .drifting-vesicle {
    animation: vesicle-drift 2.2s infinite ease-in;
  }
  .pulse-ray {
    animation: ray-glow 1s infinite alternate ease-in-out;
  }
  .clash-burst {
    transform-origin: center;
    animation: burst-glow 0.8s infinite alternate ease-in-out;
  }
</style>
`;

/**
 * REDESIGNED DIAGRAM 1: Synaptic Cleft Infographic (Lipid Bilayer, Calcium, Receptors)
 */
export function getNeuronSVG() {
  return `
    <svg viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${inkStyles}
      <!-- Sketch grid lines -->
      <path d="M0 40h320M0 80h320M0 120h320M0 160h320M0 200h320" stroke="rgba(0,0,0,0.02)" stroke-width="1"/>
      <path d="M40 0v240M80 0v240M120 0v240M160 0v240M200 0v240M240 0v240M280 0v240" stroke="rgba(0,0,0,0.02)" stroke-width="1"/>

      <!-- Presynaptic Axon Bulb (Double Outline Lipid Bilayer) -->
      <!-- Outer Membrane -->
      <path class="ink-path" d="M10 115c20-5 35 15 65 0 12-6 16-22 30-22 30 0 65 15 65 52s-35 52-65 52c-14 0-18-16-30-22-30-15-45 5-65 0" fill="rgba(0, 242, 254, 0.05)"/>
      <!-- Inner Membrane (Double layer detail) -->
      <path d="M10 118c20-5 33 13 62 0 11-5 15-20 27-20 27 0 60 13 60 47s-33 47-60 47c-12 0-16-15-27-20-29-14-42 5-62 0" stroke="rgba(0,0,0,0.15)" stroke-width="1" fill="none"/>
      
      <!-- Calcium Gate (sketched yellow block) -->
      <rect class="ink-path" x="145" y="80" width="12" height="6" rx="1" fill="var(--pastel-amber-dark)"/>
      <path d="M151 75v12M148 78l3-3 3 3" stroke="var(--ink)" stroke-width="1.2" stroke-linecap="round"/>
      <text class="sketch-text" x="135" y="72" font-size="12px">Ca2+ Gate</text>

      <!-- Postsynaptic Membrane (Double Outline Lipid Bilayer) -->
      <!-- Outer -->
      <path class="ink-path fill-watercolor-blue" d="M250 45c-15 15-15 130 0 150v5H310V40H250z"/>
      <!-- Inner -->
      <path d="M255 50c-13 13-13 120 0 140" stroke="rgba(0,0,0,0.15)" stroke-width="1" fill="none"/>
      
      <!-- Detailed Receptors (sketch keys embedded) -->
      <!-- Receptor 1 -->
      <path class="ink-path" d="M246 80h8v12h-8z" fill="#ffffff"/>
      <path d="M242 86h4" stroke="var(--ink)" stroke-width="1.5"/>
      <!-- Receptor 2 -->
      <path class="ink-path" d="M246 112h8v12h-8z" fill="#ffffff"/>
      <path d="M242 118h4" stroke="var(--ink)" stroke-width="1.5"/>
      <!-- Receptor 3 -->
      <path class="ink-path" d="M246 145h8v12h-8z" fill="#ffffff"/>
      <path d="M242 151h4" stroke="var(--ink)" stroke-width="1.5"/>

      <!-- Synaptic Vesicles containing neurotransmitters -->
      <!-- Vesicle 1 -->
      <circle class="ink-path" cx="130" cy="115" r="9" fill="rgba(254, 243, 199, 0.9)"/>
      <circle cx="127" cy="112" r="1.5" fill="var(--neon-pink)"/>
      <circle cx="133" cy="114" r="1.5" fill="var(--neon-pink)"/>
      <circle cx="129" cy="118" r="1.5" fill="var(--neon-pink)"/>
      <!-- Vesicle 2 -->
      <circle class="ink-path" cx="110" cy="138" r="9" fill="rgba(254, 243, 199, 0.9)"/>
      <circle cx="107" cy="135" r="1.5" fill="var(--neon-pink)"/>
      <circle cx="113" cy="137" r="1.5" fill="var(--neon-pink)"/>
      
      <!-- Fusing Vesicle (Releasing) -->
      <path class="ink-path" d="M162 135c-2-8-12-8-14 0" fill="rgba(254, 243, 199, 0.9)"/>
      
      <!-- Drifting vesicle circles -->
      <circle class="drifting-vesicle" cx="178" cy="110" r="5" stroke="var(--ink)" stroke-width="1.8" fill="rgba(255, 0, 127, 0.2)"/>
      <circle class="drifting-vesicle" cx="172" cy="135" r="5" stroke="var(--ink)" stroke-width="1.8" fill="rgba(255, 0, 127, 0.2)"/>

      <!-- Released Neurotransmitters (floating dots) -->
      <circle class="drifting-vesicle" cx="210" cy="115" r="2.5" fill="var(--neon-pink)" style="animation-delay: 0.5s;"/>
      <circle class="drifting-vesicle" cx="225" cy="125" r="2.5" fill="var(--neon-pink)" style="animation-delay: 1.5s;"/>
      <circle class="drifting-vesicle" cx="215" cy="140" r="2.5" fill="var(--neon-pink)" style="animation-delay: 0.1s;"/>
      
      <!-- Neurotransmitter bound to receptor -->
      <circle cx="243" cy="118" r="2" fill="var(--neon-pink)"/>

      <!-- Action potential electrical wave entering -->
      <path class="ink-path spark-line" d="M10 120c20-5 35 15 65 0" stroke="var(--neon-teal)"/>
      
      <!-- Labeled details -->
      <path d="M120 180l15-22" stroke="var(--ink)" stroke-width="1.5" stroke-linecap="round"/>
      <text class="sketch-text" x="75" y="195">Synaptic Vesicles</text>
      
      <path d="M260 170h35" stroke="var(--ink)" stroke-width="1.5" stroke-linecap="round"/>
      <text class="sketch-text" x="250" y="190" text-anchor="middle">Na+ Gate Receptors</text>

      <text class="sketch-text" x="200" y="55" text-anchor="middle" font-size="12px">Cleft (~20nm)</text>
    </svg>
  `;
}

/**
 * REDESIGNED DIAGRAM 2: Eyeball Sagittal Section (Cornea, Lens, Retina Layers, Optic Nerve)
 */
export function getEyeSVG() {
  return `
    <svg viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${inkStyles}
      <path d="M0 40h320M0 80h320M0 120h320M0 160h320M0 200h320" stroke="rgba(0,0,0,0.02)" stroke-width="1"/>
      <path d="M40 0v240M80 0v240M120 0v240M160 0v240M200 0v240M240 0v240M280 0v240" stroke="rgba(0,0,0,0.02)" stroke-width="1"/>

      <!-- Eyeball Outlines (Sclera and Retina layers) -->
      <!-- Sclera outer layer (charcoal ink) -->
      <path class="ink-path" d="M120 40c-52 0-75 40-75 80s23 80 75 80c45 0 75-30 80-70h20c3 0 5-5 5-10s-2-10-5-10h-20c-5-40-35-70-80-70z" fill="#ffffff"/>
      
      <!-- Choroid / Retinal layer (Pink wash & Inner line) -->
      <path class="ink-path fill-watercolor-pink" d="M120 46c-48 0-69 35-69 74s20 74 69 74c40 0 69-27 74-64h10v-10h-10c-5-37-34-64-74-64z"/>
      
      <!-- Pupil Cornea gap (Watercolor Blue) -->
      <path class="ink-path fill-watercolor-blue" d="M45 90c-8 10-8 50 0 60" stroke-width="2.5"/>
      <path class="ink-path" d="M50 96c-5 8-5 40 0 48" fill="#ffffff"/>

      <!-- Lens structure (sketchy glass circle) -->
      <path class="ink-path" d="M55 100c-8 10-8 30 0 40 8-10 8-30 0-40z" fill="rgba(0, 242, 254, 0.15)"/>
      <text class="sketch-text" x="65" y="90" font-size="12px">Lens</text>
      
      <!-- Ciliary body mounts (indicator lines) -->
      <line x1="55" y1="100" x2="52" y2="92" stroke="var(--ink)" stroke-width="1.5"/>
      <line x1="55" y1="140" x2="52" y2="148" stroke="var(--ink)" stroke-width="1.5"/>

      <!-- Fovea depression at back of retina -->
      <path class="ink-path" d="M128 120a10 10 0 011 4" stroke="var(--neon-amber)" stroke-width="3.5"/>
      
      <!-- Optic nerve bundle exiting temporal side -->
      <path class="ink-path fill-watercolor-amber" d="M194 140c12 5 22 18 32 36l12-8c-10-18-20-28-32-34z"/>
      <line x1="194" y1="145" x2="225" y2="170" stroke="rgba(0,0,0,0.15)" stroke-width="1.2"/>
      <line x1="200" y1="140" x2="230" y2="162" stroke="rgba(0,0,0,0.15)" stroke-width="1.2"/>
      
      <!-- Blind Spot Void: Gap in retina layers -->
      <path class="ink-path" d="M192 120c1 8 2 15 3 20" stroke="var(--neon-pink)" stroke-width="3" stroke-linecap="round"/>

      <!-- Optical ray projections -->
      <!-- Focus ray (blue) -->
      <path class="pulse-ray" d="M15 110l40 10 73 1" stroke="var(--neon-blue)" stroke-width="1.5" stroke-dasharray="3 3"/>
      <path class="pulse-ray" d="M15 130l40-10 73 3" stroke="var(--neon-blue)" stroke-width="1.5" stroke-dasharray="3 3"/>
      <polygon points="128,121 123,117 125,125" fill="var(--neon-blue)"/>
      
      <!-- Blind spot ray (pink) -->
      <path class="pulse-ray" d="M15 120l40 0 137 15" stroke="var(--neon-pink)" stroke-width="1.8" stroke-opacity="0.8"/>
      
      <!-- Annotations -->
      <path d="M130 114l25-25h20" stroke="var(--ink)" stroke-width="1.2" stroke-linecap="round"/>
      <text class="sketch-text" x="180" y="85">Fovea (Focus)</text>

      <path d="M195 130l35-5h20" stroke="var(--ink)" stroke-width="1.2" stroke-linecap="round"/>
      <text class="sketch-text sketch-text-pink" x="255" y="120">Optic Disk (Void)</text>
    </svg>
  `;
}

/**
 * REDESIGNED DIAGRAM 3: Visual Field Fovea vs Periphery (Rods vs Cones zoom)
 */
export function getAttentionSVG() {
  return `
    <svg viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${inkStyles}
      <path d="M0 40h320M0 80h320M0 120h320M0 160h320M0 200h320" stroke="rgba(0,0,0,0.02)" stroke-width="1"/>
      <path d="M40 0v240M80 0v240M120 0v240M160 0v240M200 0v240M240 0v240M280 0v240" stroke="rgba(0,0,0,0.02)" stroke-width="1"/>

      <!-- Wide field of view cone (Light background wash) -->
      <polygon points="160,200 40,50 280,50" fill="rgba(0,0,0,0.015)"/>
      <path class="ink-path" d="M160 200L40 50M160 200L280 50" stroke-width="1.5" stroke-dasharray="3 3"/>
      
      <!-- High definition fovea focus cone (watercolor purple) -->
      <polygon points="160,200 135,50 185,50" fill="rgba(127, 0, 255, 0.12)"/>
      <path class="ink-path" d="M160 200L135 50M160 200L185 50" stroke="var(--neon-purple)" stroke-width="2"/>

      <!-- Eye sketch at bottom center -->
      <circle class="ink-path" cx="160" cy="200" r="14" fill="#ffffff"/>
      <circle cx="160" cy="196" r="4.5" fill="var(--neon-purple)"/>

      <!-- Zoom circle showing Photoreceptor Density in Retina -->
      <circle class="ink-path fill-watercolor-teal" cx="65" cy="115" r="32"/>
      
      <!-- Photoreceptor cell details inside zoom (sketch rods/cones) -->
      <!-- Cones (dense in fovea, triangles) -->
      <polygon points="65,95 62,105 68,105" fill="var(--neon-purple)" stroke="var(--ink)" stroke-width="0.8"/>
      <polygon points="73,98 70,108 76,108" fill="var(--neon-purple)" stroke="var(--ink)" stroke-width="0.8"/>
      <!-- Rods (peripheral, cylinders) -->
      <rect x="42" y="110" width="4" height="15" fill="var(--neon-blue)" stroke="var(--ink)" stroke-width="0.8"/>
      <rect x="52" y="112" width="4" height="15" fill="var(--neon-blue)" stroke="var(--ink)" stroke-width="0.8"/>
      <rect x="80" y="105" width="4" height="15" fill="var(--neon-blue)" stroke="var(--ink)" stroke-width="0.8"/>
      
      <text class="sketch-text" x="65" y="140" text-anchor="middle" font-size="12px">Rods & Cones</text>

      <!-- Saccadic Gate Block -->
      <g transform="translate(195, 120)">
        <rect class="ink-path fill-watercolor-pink" x="0" y="0" width="75" height="40" rx="6"/>
        <text class="sketch-text" x="37.5" y="24" text-anchor="middle" font-size="12px">Saccadic Gate</text>
        <line x1="37.5" y1="0" x2="37.5" y2="-20" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="2 2"/>
      </g>
      
      <!-- Labels -->
      <text class="sketch-text sketch-text-purple" x="160" y="30" text-anchor="middle">Fovea (2° HD Focus)</text>
      <text class="sketch-text" x="42" y="30">Peripheral (Blurry)</text>
      <text class="sketch-text" x="278" y="30" text-anchor="end">Peripheral (Blurry)</text>
    </svg>
  `;
}

/**
 * REDESIGNED DIAGRAM 4: Human Brain Lobe Conflict Map (Occipital, Temporal, ACC Conflict)
 */
export function getStroopConflictSVG() {
  return `
    <svg viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${inkStyles}
      <path d="M0 40h320M0 80h320M0 120h320M0 160h320M0 200h320" stroke="rgba(0,0,0,0.02)" stroke-width="1"/>
      <path d="M40 0v240M80 0v240M120 0v240M160 0v240M200 0v240M240 0v240M280 0v240" stroke="rgba(0,0,0,0.02)" stroke-width="1"/>

      <!-- Brain Contour drawing (Sagittal / Profile view outline) -->
      <path class="ink-path fill-watercolor-blue" d="M120 40c45 0 95 10 115 35 15 20 25 45 25 75s-20 50-45 60c-20 8-55 10-75 10-35 0-65-15-75-35-15-30-5-80 15-105 18-22 25-40 40-40z" opacity="0.1"/>
      
      <!-- Individual Lobes styled with watercolor washes -->
      <!-- 1. Occipital Lobe (back of brain, blue) -->
      <path class="ink-path fill-watercolor-blue" d="M220 85c18 0 32 15 32 40s-8 45-22 50c-10 4-20 0-25-10-8-15-3-60 15-80z"/>
      
      <!-- 2. Temporal Lobe (bottom, reading center, green) -->
      <path class="ink-path fill-watercolor-emerald" d="M140 125c15 0 25 15 25 35s-15 40-35 40-30-20-30-40 15-35 40-35z"/>
      
      <!-- 3. Anterior Cingulate Cortex (ACC, front-inner, pink) -->
      <path class="ink-path fill-watercolor-pink" d="M110 85c15 0 25 15 25 35s-15 35-25 35-25-15-25-35 15-35 25-35z"/>
      
      <!-- Sensory visual entry at back of head -->
      <circle class="ink-path" cx="240" cy="115" r="8" fill="#ffffff"/>
      <text class="sketch-text" x="240" y="98" text-anchor="middle" font-size="11px">Visual Input</text>

      <!-- Pathway A: Automatic Word Reading (Fast, temporal path) -->
      <path class="ink-path" d="M232 118c-10 15-40 20-67 22" stroke="var(--neon-teal)" stroke-dasharray="3 3"/>
      <path class="ink-path" d="M135 170c-25-5-25-25-10-38" stroke="var(--neon-teal)" stroke-dasharray="3 3"/>
      
      <!-- Pathway B: Color Perception (Slow, frontal path) -->
      <path class="ink-path" d="M232 110c-35-20-70-15-97-5" stroke="var(--neon-pink)" stroke-width="1.8"/>

      <!-- Collision Burst in the ACC -->
      <g class="clash-burst" transform="translate(110, 115)">
        <polygon points="0,-12 4,-4 12,-4 6,2 8,10 0,6 -8,10 -6,2 -12,-4 -4,-4" fill="var(--pastel-pink-dark)" stroke="var(--ink)" stroke-width="1.5"/>
        <text class="sketch-text sketch-text-pink" x="0" y="24" text-anchor="middle" font-size="12px" font-weight="700">CLASH!</text>
      </g>

      <!-- Labeled details -->
      <path d="M205 150h30" stroke="var(--ink)" stroke-width="1.2" stroke-linecap="round"/>
      <text class="sketch-text" x="240" y="165">Word Form Area</text>
      
      <path d="M100 85l-15-15" stroke="var(--ink)" stroke-width="1.2" stroke-linecap="round"/>
      <text class="sketch-text sketch-text-pink" x="85" y="62" text-anchor="middle">ACC (Resolver)</text>
    </svg>
  `;
}

/**
 * REDESIGNED DIAGRAM 5: Prefrontal conveyor Buffer (Active slots, Miller limit, Hipocampus)
 */
export function getMemorySVG() {
  return `
    <svg viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${inkStyles}
      <path d="M0 40h320M0 80h320M0 120h320M0 160h320M0 200h320" stroke="rgba(0,0,0,0.02)" stroke-width="1"/>
      <path d="M40 0v240M80 0v240M120 0v240M160 0v240M200 0v240M240 0v240M280 0v240" stroke="rgba(0,0,0,0.02)" stroke-width="1"/>

      <!-- Conveyor Belt tracks (double lines) -->
      <path class="ink-path" d="M15 150h220M15 155h220" stroke-width="1.5"/>
      <circle cx="20" cy="152.5" r="4" fill="var(--ink)"/>
      <circle cx="230" cy="152.5" r="4" fill="var(--ink)"/>

      <!-- Active Slots (boxes placed on the conveyor belt) -->
      <!-- Box 1 -->
      <rect class="ink-path fill-watercolor-emerald" x="30" y="105" width="22" height="30" rx="4"/>
      <text class="sketch-text" x="41" y="125" text-anchor="middle">5</text>
      <!-- Box 2 -->
      <rect class="ink-path fill-watercolor-emerald" x="58" y="105" width="22" height="30" rx="4"/>
      <text class="sketch-text" x="69" y="125" text-anchor="middle">2</text>
      <!-- Box 3 -->
      <rect class="ink-path fill-watercolor-emerald" x="86" y="105" width="22" height="30" rx="4"/>
      <text class="sketch-text" x="97" y="125" text-anchor="middle">9</text>
      <!-- Box 4 -->
      <rect class="ink-path fill-watercolor-emerald" x="114" y="105" width="22" height="30" rx="4"/>
      <text class="sketch-text" x="125" y="125" text-anchor="middle">7</text>
      <!-- Box 5 -->
      <rect class="ink-path fill-watercolor-emerald" x="142" y="105" width="22" height="30" rx="4"/>
      <text class="sketch-text" x="153" y="125" text-anchor="middle">3</text>
      <!-- Box 6 -->
      <rect class="ink-path fill-watercolor-emerald" x="170" y="105" width="22" height="30" rx="4"/>
      <text class="sketch-text" x="181" y="125" text-anchor="middle">1</text>
      <!-- Box 7 (End of active belt capacity) -->
      <rect class="ink-path fill-watercolor-emerald" x="198" y="105" width="22" height="30" rx="4"/>
      <text class="sketch-text" x="209" y="125" text-anchor="middle">8</text>

      <!-- Miller Threshold vertical fence -->
      <path class="ink-path" d="M226 80v65" stroke="var(--neon-pink)" stroke-width="2" stroke-dasharray="3 3"/>
      <text class="sketch-text sketch-text-pink" x="226" y="70" text-anchor="middle">Miller Barrier (7±2)</text>

      <!-- Overflow Spillage drawers (off the belt) -->
      <g transform="translate(240, 160) rotate(20)">
        <rect class="ink-path fill-watercolor-pink" x="0" y="0" width="22" height="30" rx="4"/>
        <text class="sketch-text" x="11" y="20" text-anchor="middle">4</text>
      </g>
      <g transform="translate(270, 175) rotate(45)">
        <rect class="ink-path fill-watercolor-pink" x="0" y="0" width="22" height="30" rx="4"/>
        <text class="sketch-text" x="11" y="20" text-anchor="middle">0</text>
      </g>
      
      <!-- Spill trash bin -->
      <path class="ink-path fill-watercolor-pink" d="M255 190l10 40h20l10-40z"/>
      <line x1="260" y1="190" x2="290" y2="190" stroke="var(--ink)" stroke-width="2.5"/>
      <text class="sketch-text" x="275" y="215" text-anchor="middle" font-size="10px">Overwrite</text>

      <!-- Hippocampus pipeline (Long term vault) -->
      <path d="M125 105c0-30 40-30 40-50" stroke="var(--ink)" stroke-width="1.8" stroke-dasharray="2 2" stroke-linecap="round"/>
      <rect class="ink-path fill-watercolor-blue" x="145" y="25" width="40" height="28" rx="4"/>
      <text class="sketch-text" x="165" y="43" text-anchor="middle" font-size="11px">Vault</text>

      <!-- Labels -->
      <text class="sketch-text" x="100" y="195">Prefrontal Belt (Active)</text>
      <text class="sketch-text" x="165" y="15" text-anchor="middle" font-size="10px">Hippocampus</text>
    </svg>
  `;
}

/**
 * REDESIGNED DIAGRAM 6: Predictive Projection (Eye Hologram blueprint onto Cylinder)
 */
export function getPredictiveSVG() {
  return `
    <svg viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${inkStyles}
      <path d="M0 40h320M0 80h320M0 120h320M0 160h320M0 200h320" stroke="rgba(0,0,0,0.02)" stroke-width="1"/>
      <path d="M40 0v240M80 0v240M120 0v240M160 0v240M200 0v240M240 0v240M280 0v240" stroke="rgba(0,0,0,0.02)" stroke-width="1"/>

      <!-- Profile outline of Head (watercolor wash) -->
      <path class="ink-path fill-watercolor-blue" d="M15 150c0-45 30-75 60-75s40 10 40 40-10 40-30 40c-10 0-15-10-25-10-15-5-25 15-45 5" opacity="0.1"/>
      <path class="ink-path" d="M15 150c0-45 30-75 60-75s40 10 40 40M105 130c10 10 15 25 15 35" stroke-width="1.8"/>

      <!-- Eye projecting blueprint rays -->
      <!-- Eye outline -->
      <path class="ink-path" d="M98 120c4-4 10-4 14 0-4 4-10 4-14 0" fill="#ffffff"/>
      <circle cx="105" cy="120" r="3.5" fill="var(--neon-purple)"/>

      <!-- Visual target object: Checkered Cylinder -->
      <rect class="ink-path fill-watercolor-amber" x="230" y="80" width="50" height="90" rx="4"/>
      <!-- Grid lines inside cylinder to make it checkered -->
      <line x1="230" y1="110" x2="280" y2="110" stroke="var(--ink)" stroke-width="1.2"/>
      <line x1="230" y1="140" x2="280" y2="140" stroke="var(--ink)" stroke-width="1.2"/>
      <line x1="255" y1="80" x2="255" y2="170" stroke="var(--ink)" stroke-width="1.2"/>
      <text class="sketch-text" x="255" y="72" text-anchor="middle" font-size="12px">Object</text>

      <!-- Dotted blue blueprint projection (Top-Down Guess) -->
      <polygon points="105,120 230,85 230,165" fill="rgba(79, 172, 254, 0.08)"/>
      <path class="ink-path" d="M105 120L230 85M105 120L230 165" stroke="var(--neon-blue)" stroke-width="1.5" stroke-dasharray="3 3"/>
      
      <!-- Solid red rays returning to eye (Bottom-Up Sensory) -->
      <path class="ink-path pulse-ray" d="M230 125l-125-5" stroke="var(--neon-pink)" stroke-width="1.8"/>
      
      <!-- Comparator node in Visual Cortex -->
      <g transform="translate(55, 95)">
        <rect class="ink-path fill-watercolor-pink" x="0" y="0" width="34" height="24" rx="4"/>
        <text class="sketch-text" x="17" y="17" text-anchor="middle" font-size="11px">Match</text>
        <line x1="17" y1="0" x2="17" y2="-15" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="2 2"/>
      </g>
      
      <!-- Hologram text details -->
      <text class="sketch-text sketch-text-blue" x="160" y="94" text-anchor="middle">1. Top-Down Prediction</text>
      <text class="sketch-text sketch-text-pink" x="160" y="145" text-anchor="middle">2. Sensory Input</text>
    </svg>
  `;
}
export { getPredictiveSVG as getPredictiveConflictSVG };
