# NeuroLab — Build Brief for Antigravity

## Concept
A single-page web app that lets people experience their own brain's capabilities and limits, not just read about them. Landing page → pick a module → dedicated full-screen module (lesson + live test + result). No backend, no persistence, no login — pure client-side, single session.

## Tech stack
- Plain HTML/CSS/JS (or React if Antigravity defaults to it) — no need for Three.js/heavy 3D here, this is about crisp interaction and timing precision, not spectacle
- Dark theme, glassmorphism, premium Gen Z aesthetic (rounded cards, soft glow accents, generous spacing, smooth transitions — NOT generic Bootstrap-y look)
- Mobile-responsive — most people will try this on phone

## Global structure
1. **Landing page**
   - Hero: bold headline along the lines of "Your brain is doing things right now you don't know about." + subhead inviting exploration
   - Grid of 6 module cards, each with: icon/visual, module name, one-line teaser hook (NOT the explanation — the hook, e.g. "There's a hole in your vision. You've never noticed.")
   - Clicking a card transitions to that module's dedicated screen

2. **Module screen template** (every module follows this 3-stage flow within its own screen)
   - **Stage A — Micro-lesson**: short explainer (3-5 sentences max) + simple schematic diagram (SVG, clean boxes/arrows/labels, not photorealistic) of the underlying mechanism. A "Try it" button advances to Stage B.
   - **Stage B — Live test**: the actual interactive test, see module specs below. Must capture a real metric (ms, count, accuracy %, etc.)
   - **Stage C — Result + insight**: show the user's number, contextualize it (e.g. "average human reaction time is 200-250ms — you're at X") and tie it back to the mechanism from Stage A in 1-2 sentences. Button to retake or return to landing page.
   - Back button to landing page always visible (small, top-left)

## Module specs

### 1. Reaction Speed
- Lesson: brief explainer of action potential + synaptic delay as the source of reaction lag
- Test: blank screen, random delay, then screen flashes color/shape — user clicks/taps ASAP. Run 3-5 trials, show average ms.
- Result: compare to average human reaction (~200-250ms), tie back to "that's the time for signal to cross X synapses"

### 2. Blind Spot
- Lesson: brief explainer of optic nerve creating a literal gap in the retina, brain fills it in
- Test: classic test — fixation dot + target dot, user moves closer/further (or adjusts a slider for distance simulation) to a screen until the target disappears
- Result: "you just proved you have a blind spot you can never normally notice — that's predictive processing in action"

### 3. Change Blindness
- Lesson: brief explainer on attention and why brain doesn't track every pixel
- Test: flicker between two near-identical images (with one clear difference) with a blank gray flash between each, user clicks "found it" and marks the spot, timer running
- Result: show time taken vs how "obvious" the change actually is when shown side by side without flicker

### 4. Stroop Effect
- Lesson: brief explainer on automatic reading vs color-naming as competing processes
- Test: words like "RED" "BLUE" "GREEN" shown in mismatched ink colors, user must click the INK COLOR not the word, timed, with a mix of congruent/incongruent trials
- Result: show reaction time delta between congruent vs incongruent trials — this delta IS the Stroop effect, make that explicit

### 5. Memory Span
- Lesson: brief explainer on working memory capacity (Miller's "magic number 7")
- Test: flash a sequence of digits (or grid pattern), increasing length each round, user must repeat it back; stop at first failure
- Result: show max span reached, compare to average (~7±2), tie back to hippocampal/working memory buffer limits

### 6. Predictive Illusions
- Lesson: brief explainer that vision is prediction, corrected by input, not a raw camera feed
- Test: not a "test" with a score — instead, 2-3 interactive classic illusions (e.g. color constancy checkerboard, motion-induced illusion) the user can toggle/interact with to prove the effect is real
- Result: no numeric score here — instead a reflection screen: "Your eyes didn't lie to you. Your brain did — on purpose, and it does this constantly."

## Tone/copy guidelines
- Second person, direct, slightly provocative ("You just lost a race against your own skull" type energy is fine for result screens)
- Short sentences. No academic tone in the test/result screens (the lesson stage can be slightly more technical, but still tight)
- Each module's "hook" on the landing page card must create curiosity, not explain the punchline

## Explicitly out of scope for v1
- No login/accounts, no score persistence across sessions
- No backend/database
- No leaderboards (could be a v2 idea, not now)
