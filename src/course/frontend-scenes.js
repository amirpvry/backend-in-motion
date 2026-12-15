// Each scene describes a frontend lesson's 5 visual parts + custom non-graph SVG illustration.
const frontendScenes = Object.fromEntries(Object.entries({
  'fe-html-dom-tree': ['chain', 'Unclosed tags or a blocking script pauses parsing before the DOM tree is complete.',
    ['HTML TEXT', 'card', 'The browser receives raw HTML markup with nested tags like <main> and <h1>.', 'HTML is plain text until the parser reads it.', '<main>\n  <h1>Hello</h1>\n  <p>Welcome</p>\n</main>'],
    ['TOKENIZER', 'cube', 'The HTML parser scans angle brackets and turns tags into structured tokens.', 'Tag nesting determines which element is parent or child.', 'Token: StartTag(main) → StartTag(h1)'],
    ['DOM TREE', 'cylinder', 'Tokens become parent, child, and sibling node objects in the live DOM tree.', 'Even text between tags becomes a Text node in the tree.', 'document → html → body → main → [h1, p]'],
    ['JS ACCESS', 'ring', 'JavaScript queries any node with document.querySelector() and updates it.', 'Changing a node updates the live page without reloading.', 'const h1 = document.querySelector("h1");\nh1.textContent = "Updated";'],
    ['LIVE PAGE', 'browser', 'The structured DOM tree is ready for styling, accessibility, and interaction.', 'Every UI feature starts from a clean, valid DOM hierarchy.', 'DOMContentLoaded: tree ready']],

  'fe-html-semantics-a11y': ['fork', 'Using a fake <div onclick> breaks Tab focus, Enter activation, and screen readers.',
    ['SEMANTIC TAG', 'card', 'Choose meaningful HTML tags like <header>, <nav>, <main>, and <button>.', 'Pick the tag for what it means, not how it looks.', '<nav>...</nav>\n<main>\n  <button>Save</button>\n</main>'],
    ['DOM MEANING', 'cube', 'Browsers map semantic tags to built-in roles, landmarks, and states.', 'You get standard behavior for free with zero extra JS.', '<button> → role: "button", focusable: true'],
    ['A11Y TREE', 'shield', 'Assistive tools read the Accessibility Tree built directly from semantic HTML.', 'Screen-reader users jump between landmarks and headings.', 'Landmark: navigation | main | button "Save"'],
    ['KEYBOARD', 'ring', 'Native controls support Tab focus and Enter/Space activation automatically.', 'Always test flows with keyboard-only navigation.', 'Tab → Focus <button> → Enter triggers click'],
    ['INCLUSIVE UI', 'browser', 'Everyone can navigate and operate the page via mouse, touch, or keyboard.', 'Accessible HTML also improves SEO and maintainability.', 'Keyboard ✓ · Screen Reader ✓ · Mouse ✓']],

  'fe-html-forms-validation': ['chain', 'Missing labels or plain text inputs let invalid data submit without helpful feedback.',
    ['LABEL', 'card', 'A <label for="..."> connects a visible caption directly to its input field.', 'Clicking the label focuses the input and helps screen readers.', '<label for="email">Email</label>'],
    ['INPUT TYPE', 'cube', 'Specific types like email, number, and url pick the right mobile keyboard.', 'The input type is your first line of UX and validation.', '<input id="email" type="email" required>'],
    ['CONSTRAINTS', 'shield', 'Attributes like required, minlength, and pattern define valid input rules.', 'Native rules work even before any JavaScript loads.', 'validity.typeMismatch === false'],
    ['FORM CHECK', 'queue', 'On submit, the browser blocks invalid fields and shows built-in error hints.', 'Use :invalid / :valid CSS pseudo-classes for visual cues.', 'form.checkValidity() // false if empty'],
    ['VALID SUBMIT', 'browser', 'Only clean, validated values proceed to your submit handler or server.', 'Still validate on the server—client checks are for UX.', 'submit → validated payload sent']],

  'fe-css-cascade-specificity': ['fork', 'Overusing IDs or !important creates specificity wars where styles are hard to override.',
    ['STYLE RULES', 'card', 'Multiple CSS rules from defaults, classes, and IDs can match the same element.', 'Every rule that matches enters the cascade.', 'p { color: gray; }\n.card p { color: navy; }'],
    ['SPECIFICITY', 'shield', 'Selectors are scored: IDs (1,0,0) beat classes (0,1,0), which beat tags (0,0,1).', 'Keep selectors flat (mostly single classes) to stay predictable.', '#hero p → (1,0,1) beats .card p → (0,1,1)'],
    ['SOURCE ORDER', 'queue', 'When two selectors have equal specificity, the rule written later wins.', 'Order matters when organizing base styles and overrides.', '.btn { bg: gray; }\n.btn { bg: green; } // wins'],
    ['INHERITANCE', 'ring', 'Text properties like color and font-family flow down from parent to child.', 'Layout properties like border and padding do not inherit.', 'body { font-family: sans-serif; }'],
    ['FINAL STYLE', 'browser', 'Each DOM element ends up with one resolved set of computed CSS values.', 'DevTools Computed tab shows the final winning value.', 'computed color: rgb(28, 41, 40)']],

  'fe-css-box-flexbox-grid': ['hub', 'Using default content-box makes padding and borders push boxes wider than 100%.',
    ['BOX MODEL', 'card', 'Every element is a box with content, inner padding, border, and outer margin.', 'Margin separates neighbors; padding breathes inside the border.', 'margin → border → padding → content'],
    ['BORDER BOX', 'shield', 'box-sizing: border-box includes padding and border inside your declared width.', 'Set border-box globally so column widths never surprise you.', '* { box-sizing: border-box; }'],
    ['FLEXBOX', 'ring', 'Flexbox aligns items cleanly along one axis—either a row or a column.', 'Use Flexbox for navbars, toolbars, and button groups.', 'display: flex; justify-content: space-between;'],
    ['CSS GRID', 'cube', 'CSS Grid places items into two-dimensional rows and columns at once.', 'Use Grid for page shells and responsive card galleries.', 'display: grid; grid-template-columns: repeat(3, 1fr);'],
    ['ALIGNED UI', 'browser', 'Elements sit predictably without fragile floats or hardcoded pixel offsets.', 'Combine Grid for outer layout and Flex for inner alignment.', '1D Flex + 2D Grid = clean layout']],

  'fe-css-responsive-design': ['fork', 'Fixed pixel widths overflow narrow phone screens and force sideways scrolling.',
    ['VIEWPORT', 'browser', 'Phones, tablets, and desktops open the same page at very different widths.', 'Always include <meta name="viewport" content="width=device-width">.', '<meta name="viewport" content="width=device-width, initial-scale=1">'],
    ['MOBILE BASE', 'card', 'Start with a clean single-column layout that fits narrow screens naturally.', 'Mobile-first CSS keeps smaller devices fast and simple.', '.grid { grid-template-columns: 1fr; }'],
    ['FLUID UNITS', 'ring', 'Use %, rem, vw, and clamp() so sizes scale smoothly with the screen.', 'Fluid sizing avoids awkward jumps between breakpoints.', 'font-size: clamp(1rem, 2.5vw, 1.5rem);'],
    ['MEDIA QUERY', 'shield', '@media breakpoints expand into multi-column grids when more space is available.', 'Add breakpoints where the content needs them, not by device brand.', '@media (min-width: 768px) { ... }'],
    ['ANY SCREEN', 'cube', 'The layout stays readable and balanced with zero horizontal overflow.', 'max-width: 100% keeps images from breaking containers.', '375px ✓ · 768px ✓ · 1280px ✓']],

  'fe-render-critical-path': ['chain', 'A render-blocking stylesheet delays the Render Tree and leaves the screen blank.',
    ['HTML', 'card', 'The browser parses HTML bytes into the DOM tree of elements.', 'Keep the initial HTML lean so parsing finishes quickly.', 'HTML bytes → DOM tree'],
    ['CSSOM', 'card', 'Stylesheets are parsed into the CSSOM tree of visual rules.', 'CSS is render-blocking so users never see unstyled flashes.', 'CSS bytes → CSSOM tree'],
    ['RENDER TREE', 'cube', 'DOM and CSSOM combine into the Render Tree, skipping display: none.', 'Only visible nodes enter Layout and Paint.', 'DOM + CSSOM → Render Tree'],
    ['LAYOUT', 'cube', 'Layout calculates exact box widths, heights, and x/y screen coordinates.', 'Deep, complex DOM trees make Layout slower.', 'box: { x: 24, y: 80, w: 320, h: 120 }'],
    ['PAINT', 'browser', 'Paint fills pixels (text, colors, shadows) and composites layers to screen.', 'Once painted, the user finally sees the rendered page.', 'Paint pixels → Composite layers → Screen']],

  'fe-render-reflow-repaint': ['fork', 'Animating width or top in a loop forces expensive Layout on every single frame.',
    ['STYLE UPDATE', 'card', 'JavaScript or CSS changes a visual property on a DOM element.', 'Different CSS properties trigger very different browser work.', 'el.style.transform = "translateX(40px)"'],
    ['REFLOW', 'queue', 'Changing width, height, or top forces Layout to re-measure the page.', 'Avoid animating geometry properties inside scroll or frame loops.', 'width / top → Layout + Paint + Composite'],
    ['REPAINT', 'cube', 'Changing color or background skips Layout and only redraws pixels.', 'Repaint is cheaper than reflow, but still costs main-thread work.', 'color / bg → Paint + Composite'],
    ['COMPOSITOR', 'ring', 'Animating transform and opacity skips Layout and Paint on the GPU.', 'Prefer transform and opacity for smooth 60 fps motion.', 'transform / opacity → Composite only'],
    ['SMOOTH UI', 'browser', 'Animations glide smoothly without stuttering or shifting nearby content.', 'Check DevTools Layers to inspect promoted GPU layers.', '60 fps compositor-only animation']],

  'fe-render-frame-budget': ['loop', 'A slow script or layout pass runs past 16.6 ms and drops frames during scroll.',
    ['VSYNC', 'ring', 'At 60 Hz, the display asks for a fresh frame every 16.6 ms.', 'Higher refresh displays (120 Hz) have only 8.3 ms per frame.', '1000 ms ÷ 60 Hz = 16.6 ms'],
    ['INPUT', 'browser', 'The browser delivers pending clicks, taps, and scroll events first.', 'Delayed frames make scrolling feel sticky or laggy.', 'Pointer & scroll events dispatched'],
    ['SCRIPT', 'cube', 'Event handlers and requestAnimationFrame callbacks run on the main thread.', 'Use requestAnimationFrame for visual updates synced to VSync.', 'requestAnimationFrame(drawNextFrame)'],
    ['STYLE & LAYOUT', 'card', 'Dirty styles and box positions are recalculated for the current frame.', 'Keep DOM updates small so Layout finishes in a couple of ms.', 'Recalculate Style + Layout'],
    ['COMPOSITE', 'shield', 'Painted layers are committed to the screen before the 16.6 ms deadline.', 'Staying under budget keeps motion silky smooth.', 'Frame committed < 16.6 ms ✓']],

  'fe-loop-event-loop': ['fork', 'A heavy synchronous loop blocks the Call Stack so clicks and animations freeze.',
    ['CALL STACK', 'cube', 'JavaScript runs one function at a time on a single Call Stack.', 'While the stack is busy, the browser cannot paint or handle clicks.', 'fnA() → fnB() → return'],
    ['MICROTASKS', 'queue', 'Resolved Promises run right after the current task, before any paint.', 'An endless Promise loop starves rendering just like a sync loop.', 'Promise.resolve().then(cb) // microtask'],
    ['TASK QUEUE', 'queue', 'Timers (setTimeout) and click events wait here for the next loop turn.', 'Breaking work into tasks lets the browser breathe between turns.', 'setTimeout(nextChunk, 0) // macrotask'],
    ['FRAME PAINT', 'ring', 'Between tasks, the browser updates the screen so the UI stays responsive.', 'Yielding to the event loop keeps Interaction to Next Paint low.', 'Microtasks empty → Browser Paints'],
    ['WEB WORKER', 'cloud', 'Heavy CPU math with no DOM access can run on a background Worker thread.', 'Keep the main thread for UI, events, and light state updates.', 'new Worker("heavy-calc.js")']],

  'fe-dom-event-delegation': ['hub', 'Adding separate listeners to every row wastes memory and misses newly added items.',
    ['CLICK TARGET', 'browser', 'The user clicks a button inside a list item or card.', 'e.target is the exact inner element that was clicked.', 'Click on <button class="delete">'],
    ['BUBBLING', 'ring', 'The click event travels upward from the button through parent elements.', 'Most UI events (click, input, keydown) bubble up by default.', 'button → li → ul → body'],
    ['PARENT LISTENER', 'cube', 'One listener on the parent container catches clicks for all children.', 'One listener handles 10 rows or 10,000 rows equally well.', 'ul.addEventListener("click", handleClick)'],
    ['CLOSEST CHECK', 'shield', 'event.target.closest() checks whether a matching control was clicked.', 'closest() works even if the user clicks an icon inside the button.', 'const btn = e.target.closest("[data-del]");'],
    ['ACTION', 'card', 'One shared handler works for existing rows and newly added rows alike.', 'No need to re-bind listeners whenever the list updates.', 'if (btn) removeItem(btn.dataset.id);']],

  'fe-dom-state-batching': ['fork', 'Reading offsetHeight right after writing styles in a loop causes layout thrashing.',
    ['JS STATE', 'cylinder', 'Keep data in a plain JavaScript object as your single source of truth.', 'Never scrape text back out of HTML to figure out app state.', 'const state = { count: 3, items: [] };'],
    ['READ FIRST', 'card', 'Read any needed DOM measurements together before making style writes.', 'Mixing reads and writes forces synchronous reflows.', 'const h = el.offsetHeight; // read first'],
    ['FRAGMENT', 'cube', 'Build new elements offscreen in a DocumentFragment instead of one by one.', 'A DocumentFragment appends all rows in one DOM operation.', 'const frag = document.createDocumentFragment();'],
    ['BATCH WRITE', 'ring', 'Apply DOM updates together so the browser lays out the page only once.', 'Group visual updates inside requestAnimationFrame when animating.', 'list.appendChild(frag); // 1 layout pass'],
    ['SYNCED DOM', 'browser', 'The screen reflects your latest JavaScript state in a single clean frame.', 'State → Render → DOM keeps updates predictable.', 'DOM matches state { count: 3 }']],

  'fe-net-fetch-abort': ['chain', 'An older slow response arrives after a faster one and overwrites newer results.',
    ['USER INPUT', 'browser', 'The user submits a form or types rapidly into a live search box.', 'Each keystroke can trigger a new async network request.', 'input.addEventListener("input", search)'],
    ['ABORT SIGNAL', 'shield', 'An AbortController cancels any older in-flight request automatically.', 'Canceling superseded requests saves bandwidth and avoids stale UI.', 'prevController?.abort();\nconst ac = new AbortController();'],
    ['FETCH API', 'cloud', 'fetch() sends the HTTP request and shows a loading state while waiting.', 'Pass { signal: ac.signal } to wire cancellation.', 'fetch(url, { signal: ac.signal })'],
    ['OK CHECK', 'cube', 'Check response.ok so 404 or 500 server errors are handled explicitly.', 'fetch() only rejects on network failure, not HTTP 404/500.', 'if (!res.ok) throw new Error(res.status);'],
    ['UI STATE', 'card', 'Ignore stale responses by request ID and show data, empty, or error state.', 'Never let an older request overwrite a newer one.', 'if (reqId === latestId) renderResults(data);']],

  'fe-net-cache-races': ['fork', 'Missing Cache-Control headers force full re-downloads on every single page visit.',
    ['REQUEST', 'browser', 'The browser requests a script, stylesheet, image, or API resource.', 'First visits always fetch from the network (200 OK).', 'GET /app.js → first visit 200 OK'],
    ['LOCAL CACHE', 'cylinder', 'With Cache-Control: max-age, repeat visits load from local cache in 0 ms.', 'Static hashed files (app.a1b2.js) can cache for a full year.', 'Cache-Control: public, max-age=3600'],
    ['ETAG CHECK', 'shield', 'When cached data expires, ETag asks the server if the file changed.', 'An unchanged file returns a tiny 304 Not Modified header.', 'If-None-Match: "v42" → 304 Not Modified'],
    ['ORIGIN', 'cloud', 'Only modified resources transfer a full 200 payload from the server.', 'Caching cuts server load and makes repeat navigation instant.', 'Changed file → 200 OK (new ETag)'],
    ['FAST RELOAD', 'cube', 'Repeat visits reuse local copies or validate cheaply in milliseconds.', 'Check the Network tab Size column for "(disk cache)".', 'Repeat load: 0 ms from disk cache']],

  'fe-perf-loading-vitals': ['hub', 'Blocking scripts and unsized images delay LCP, freeze INP, and jump CLS.',
    ['DEFER SCRIPT', 'card', '<script defer> downloads JS in parallel without pausing HTML parsing.', 'Deferred scripts run in order right before DOMContentLoaded.', '<script defer src="app.js"></script>'],
    ['LAZY LOAD', 'cloud', 'Dynamic import() and loading="lazy" load offscreen features only when needed.', 'Smaller initial bundles mean faster startup on mobile.', '<img loading="lazy" width="400" height="300">'],
    ['LCP', 'browser', 'Largest Contentful Paint measures how fast the main hero content appears.', 'Target LCP ≤ 2.5s by preloading hero images and deferring JS.', 'LCP ≤ 2.5s (loading speed)'],
    ['INP', 'ring', 'Interaction to Next Paint measures how fast the page reacts to clicks/taps.', 'Target INP ≤ 200ms by avoiding Long Tasks over 50 ms.', 'INP ≤ 200ms (responsiveness)'],
    ['CLS', 'shield', 'Cumulative Layout Shift ensures sized images and layouts never jump around.', 'Target CLS ≤ 0.1 by reserving width/height on media and ads.', 'CLS ≤ 0.1 (visual stability)']]
}).map(([id, [pattern, failure, ...nodes]]) => [
  id,
  {
    pattern,
    failure,
    nodes: nodes.map(([label, shape, description, insight, code]) => ({
      label, shape, description, insight, code
    }))
  }
]));

// Purpose-built visual SVG scenes for Frontend lessons (instead of generic node graphs).
function frontendCustomScene(lesson, step, scenario, load) {
  const id = lesson.frontendTopic.topic_id;
  const nodes = frontendScenes[id].nodes;
  const keys = nodes.map(n => n.label.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
  const titles = nodes.map(n => n.label);
  const activeIdx = Math.min(4, step);
  const failedIdx = sceneFailureTargets[lesson.title] ?? 0;

  const box = (idx, x, y, w, h, fill, title, sub = '', rx = 10) => {
    const isFailed = scenario && idx === failedIdx;
    const isHot = !scenario && idx === activeIdx;
    const stroke = isFailed ? '#c94c42' : isHot ? '#2d6548' : 'var(--diagram-outline)';
    const sw = isFailed || isHot ? 3 : 2;
    const bg = isFailed ? '#ffd4d0' : fill;
    return `<g class="diagram-node ${isHot ? 'node-hot' : ''} ${isFailed ? 'node-failed' : ''}" data-inspect="${keys[idx]}" tabindex="0" role="button" aria-label="Inspect ${svgEscape(titles[idx])}" transform="translate(${x} ${y})">
      <rect width="${w}" height="${h}" rx="${rx}" fill="${bg}" stroke="${stroke}" stroke-width="${sw}" filter="url(#feShadow)"/>
      <g transform="translate(${w / 2} 15) scale(.26)" aria-hidden="true" stroke="${stroke}" stroke-width="2.5">
        ${componentArt(componentArtByShape[nodes[idx].shape] ?? 'document', step, false)}
        ${isHot ? '<animate attributeName="opacity" values=".65;1;1" dur="1.8s" repeatCount="indefinite"/>' : ''}
      </g>
      <text x="${w / 2}" y="${sub ? h / 2 - 4 : h / 2 + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#1c2928">${svgEscape(title)}</text>
      ${sub ? `<text x="${w / 2}" y="${h / 2 + 15}" text-anchor="middle" font-size="11" fill="#465852">${svgEscape(sub)}</text>` : ''}
      ${isFailed ? `<text class="fail-mark" x="${w - 14}" y="18">×</text>` : ''}
    </g>`;
  };

  let arrowCount = 0;
  let activeArrow;
  const arrow = (x1, y1, x2, y2, active = true, failed = false) => {
    const stroke = failed ? '#c94c42' : active ? '#388a5a' : '#b7c4bc';
    const edgeId = `frontend-${arrowCount++}`;
    if (active && !failed) activeArrow = edgeId;
    return `<path id="flow-edge-${edgeId}" d="M${x1} ${y1}L${x2} ${y2}" stroke="${stroke}" stroke-width="${active || failed ? 2.5 : 1.8}" stroke-dasharray="${active || failed ? 'none' : '5 4'}" marker-end="url(#flow-arrow-${failed ? 'failed' : active ? 'active' : 'muted'})"/>`;
  };

  let body = '';

  if (id === 'fe-html-dom-tree') {
    body += box(0, 70, 80, 190, 84, '#fff7e6', 'HTML TEXT', '<main><h1>...</h1></main>');
    body += arrow(260, 122, 330, 122, step >= 1, scenario);
    body += box(1, 335, 80, 175, 84, '#e8f1fb', 'TOKENIZER', 'StartTag · Text · EndTag');
    body += arrow(510, 122, 575, 122, step >= 2, false);
    // Hierarchical DOM Tree
    body += `<g class="diagram-node ${step === 2 ? 'node-hot' : ''}" data-inspect="${keys[2]}" tabindex="0" role="button" aria-label="Inspect ${svgEscape(titles[2])}" transform="translate(580 55)">
      <rect width="350" height="245" rx="12" fill="#f3f9f2" stroke="${step === 2 ? '#2d6548' : 'var(--diagram-outline)'}" stroke-width="${step === 2 ? 3 : 2}" filter="url(#feShadow)"/>
      <text x="175" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#2d6548">DOM TREE</text>
      <rect x="125" y="42" width="100" height="32" rx="8" fill="#d7efd9" stroke="#34463c" stroke-width="1.8"/><text x="175" y="63" text-anchor="middle" font-size="12" font-weight="700">&lt;main&gt;</text>
      <path d="M175 74 V98 M100 98 H250 M100 98 V118 M250 98 V118" stroke="#465852" stroke-width="2" fill="none"/>
      <rect x="45" y="118" width="110" height="34" rx="8" fill="${step >= 3 ? '#ffe2bf' : '#fffdf7'}" stroke="#34463c" stroke-width="1.8"/><text x="100" y="140" text-anchor="middle" font-size="12" font-weight="700">&lt;h1&gt; Hello</text>
      <rect x="195" y="118" width="110" height="34" rx="8" fill="#fffdf7" stroke="#34463c" stroke-width="1.8"/><text x="250" y="140" text-anchor="middle" font-size="12" font-weight="700">&lt;p&gt; Welcome</text>
      <text x="175" y="195" text-anchor="middle" font-size="11" fill="#465852">parent: &lt;main&gt; · children: [&lt;h1&gt;, &lt;p&gt;]</text>
      <text x="175" y="220" text-anchor="middle" font-size="11" fill="#2d6548">querySelector("h1") → &lt;h1&gt;</text>
    </g>`;
    body += box(3, 120, 340, 290, 88, '#efe8fa', 'JS ACCESS', 'document.querySelector("h1").textContent');
    body += arrow(410, 384, 520, 384, step >= 4, false);
    body += box(4, 525, 340, 260, 88, '#d9f0e2', 'LIVE PAGE', '<h1>Updated</h1> rendered');
  } else if (id === 'fe-html-semantics-a11y') {
    body += box(0, 70, 75, 210, 150, '#e8f1fb', 'SEMANTIC HTML', '<nav> · <main> · <button>');
    body += arrow(280, 150, 355, 150, step >= 1, false);
    body += box(1, 360, 75, 220, 150, '#f3f9f2', 'DOM MEANING', 'Built-in roles & focus');
    body += arrow(580, 150, 655, 150, step >= 2, false);
    body += box(2, 660, 75, 260, 150, '#efe8fa', 'ACCESSIBILITY TREE', 'Landmark: main · Button: Save');
    body += box(3, 160, 300, 290, 115, '#fff7e6', 'KEYBOARD NAVIGATION', scenario ? '<div onclick> skipped by Tab!' : 'Tab → Focus → Enter activates');
    body += arrow(450, 357, 540, 357, step >= 4, scenario);
    body += box(4, 545, 300, 290, 115, '#d9f0e2', 'INCLUSIVE UI', 'Mouse ✓ · Keyboard ✓ · Screen Reader ✓');
  } else if (id === 'fe-html-forms-validation') {
    body += box(0, 80, 95, 200, 86, '#fff7e6', '<label for="email">', 'Clicks focus input');
    body += box(1, 80, 225, 200, 86, '#e8f1fb', '<input type="email">', 'Mobile @ keyboard');
    body += box(2, 80, 355, 200, 86, '#efe8fa', 'required · minlength', 'Built-in rules');
    body += arrow(280, 268, 380, 268, step >= 3, scenario);
    body += box(3, 385, 175, 240, 180, '#f3f9f2', 'BROWSER CHECK', scenario ? 'Invalid email blocked!' : 'checkValidity() === true');
    body += arrow(625, 268, 705, 268, step >= 4 && !scenario, scenario);
    body += box(4, 710, 195, 210, 140, '#d9f0e2', 'VALID SUBMIT', 'Clean data sent');
  } else if (id === 'fe-css-cascade-specificity') {
    body += box(0, 75, 75, 240, 80, '#f3f9f2', 'p { color: gray }', 'Specificity: (0, 0, 1)');
    body += box(1, 75, 190, 240, 80, '#e8f1fb', '.card p { color: navy }', 'Specificity: (0, 1, 1)');
    body += box(2, 75, 305, 240, 80, '#ffe2bf', '#hero p { color: teal }', 'Specificity: (1, 0, 1) · WINS');
    body += arrow(315, 230, 415, 230, step >= 1, scenario);
    body += box(3, 420, 155, 220, 150, '#efe8fa', 'INHERITANCE', 'font-family & color flow down');
    body += arrow(640, 230, 715, 230, step >= 4, false);
    body += box(4, 720, 155, 210, 150, '#d9f0e2', 'COMPUTED STYLE', 'Final color: teal');
  } else if (id === 'fe-css-box-flexbox-grid') {
    // Visual concentric Box Model on left, Flexbox & Grid preview on right
    body += `<g class="diagram-node ${step <= 1 ? 'node-hot' : ''}" data-inspect="${keys[0]}" tabindex="0" role="button" aria-label="Inspect ${svgEscape(titles[0])}" transform="translate(65 75)">
      <rect width="310" height="230" rx="12" fill="#ffe9cc" stroke="${step === 0 ? '#2d6548' : 'var(--diagram-outline)'}" stroke-width="2" filter="url(#feShadow)"/>
      <text x="155" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#7a4e1d">MARGIN</text>
      <rect x="28" y="34" width="254" height="170" rx="10" fill="#f3d9b1" stroke="#5c4938" stroke-width="2"/>
      <text x="155" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#5c4938">BORDER</text>
      <rect x="52" y="64" width="206" height="118" rx="8" fill="#d9f0e2" stroke="#2d6548" stroke-width="1.8"/>
      <text x="155" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#2d6548">PADDING</text>
      <rect x="78" y="96" width="154" height="64" rx="6" fill="#fffdf7" stroke="#2d6548" stroke-width="1.8"/>
      <text x="155" y="133" text-anchor="middle" font-size="12" font-weight="700" fill="#1c2928">CONTENT</text>
    </g>`;
    body += box(1, 65, 330, 310, 95, '#efe8fa', 'box-sizing: border-box', scenario ? 'content-box overflows 100%!' : 'width includes padding + border');
    // Flexbox 1D visual
    body += `<g class="diagram-node ${step === 2 ? 'node-hot' : ''}" data-inspect="${keys[2]}" tabindex="0" role="button" aria-label="Inspect ${svgEscape(titles[2])}" transform="translate(420 75)">
      <rect width="515" height="125" rx="12" fill="#e8f1fb" stroke="${step === 2 ? '#2d6548' : 'var(--diagram-outline)'}" stroke-width="${step === 2 ? 3 : 2}" filter="url(#feShadow)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="#1c2928">FLEXBOX (1D ROW) · justify-content: space-between</text>
      <rect x="22" y="44" width="135" height="58" rx="8" fill="#b7d8f3" stroke="#2d4c66" stroke-width="1.8"/><text x="89" y="78" text-anchor="middle" font-size="12" font-weight="700">Item 1</text>
      <rect x="190" y="44" width="135" height="58" rx="8" fill="#b7d8f3" stroke="#2d4c66" stroke-width="1.8"/><text x="257" y="78" text-anchor="middle" font-size="12" font-weight="700">Item 2</text>
      <rect x="358" y="44" width="135" height="58" rx="8" fill="#b7d8f3" stroke="#2d4c66" stroke-width="1.8"/><text x="425" y="78" text-anchor="middle" font-size="12" font-weight="700">Item 3</text>
    </g>`;
    // CSS Grid 2D visual
    body += `<g class="diagram-node ${step >= 3 ? 'node-hot' : ''}" data-inspect="${keys[3]}" tabindex="0" role="button" aria-label="Inspect ${svgEscape(titles[3])}" transform="translate(420 225)">
      <rect width="515" height="200" rx="12" fill="#f3f9f2" stroke="${step >= 3 ? '#2d6548' : 'var(--diagram-outline)'}" stroke-width="${step >= 3 ? 3 : 2}" filter="url(#feShadow)"/>
      <text x="20" y="26" font-size="12" font-weight="700" fill="#1c2928">CSS GRID (2D) · repeat(3, 1fr)</text>
      ${[0, 1].map(r => [0, 1, 2].map(c =>
        `<rect x="${22 + c * 162}" y="${44 + r * 72}" width="146" height="58" rx="8" fill="#c9ecb7" stroke="#2d6548" stroke-width="1.8"/><text x="${95 + c * 162}" y="${78 + r * 72}" text-anchor="middle" font-size="12" font-weight="700">Cell ${r * 3 + c + 1}</text>`
      ).join('')).join('')}
    </g>`;
    body += box(4, 420, 440, 515, 40, '#d9f0e2', '1D Flex + 2D Grid = Predictable Layout');
  } else if (id === 'fe-css-responsive-design') {
    body += box(0, 75, 70, 210, 70, '#e8f1fb', 'VIEWPORT META', 'width=device-width');
    body += box(2, 315, 70, 320, 70, '#efe8fa', 'FLUID UNITS', '%, rem, clamp(1rem, 2.5vw, 1.5rem)');
    body += box(3, 665, 70, 260, 70, '#fff7e6', '@media (min-width: 768px)', 'Expand columns when wide');
    // 3 device frames
    body += box(1, 80, 175, 165, 270, '#f3f9f2', 'MOBILE · 375px', scenario ? '800px box overflows!' : '1-column stack', 14);
    body += box(4, 290, 175, 250, 270, '#d9f0e2', 'TABLET · 768px', '2-column grid', 14);
    body += `<g transform="translate(585 175)"><rect width="340" height="270" rx="14" fill="#d9f0e2" stroke="var(--diagram-outline)" stroke-width="2" filter="url(#feShadow)"/><text x="170" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1c2928">DESKTOP · 1280px</text>
      ${[0, 1, 2].map(c => `<rect x="${22 + c * 104}" y="60" width="88" height="175" rx="8" fill="#fffdf7" stroke="#2d6548" stroke-width="1.8"/><text x="${66 + c * 104}" y="152" text-anchor="middle" font-size="11" font-weight="700">Col ${c + 1}</text>`).join('')}
    </g>`;
  } else if (id === 'fe-render-critical-path') {
    body += box(0, 60, 95, 165, 100, '#fff7e6', 'HTML', 'Builds DOM tree');
    body += box(1, 60, 245, 165, 100, '#e8f1fb', 'CSSOM', 'Builds CSS rules');
    body += arrow(225, 145, 295, 210, step >= 2, scenario);
    body += arrow(225, 295, 295, 235, step >= 2, scenario);
    body += box(2, 300, 170, 180, 110, '#efe8fa', 'RENDER TREE', 'Visible nodes only');
    body += arrow(480, 225, 535, 225, step >= 3, false);
    body += box(3, 540, 170, 175, 110, '#f3f9f2', 'LAYOUT', 'x, y, width, height');
    body += arrow(715, 225, 765, 225, step >= 4, false);
    body += box(4, 770, 170, 175, 110, '#d9f0e2', 'PAINT & SCREEN', 'Pixels & GPU layers');
  } else if (id === 'fe-render-reflow-repaint') {
    body += box(0, 70, 185, 200, 130, '#fff7e6', 'STYLE UPDATE', 'CSS or JS changes prop');
    body += arrow(270, 215, 360, 120, step >= 1, scenario);
    body += arrow(270, 250, 360, 250, step >= 2, false);
    body += arrow(270, 285, 360, 380, step >= 3, false);
    body += box(1, 365, 75, 330, 90, '#ffe2bf', 'REFLOW (width, top)', 'Layout + Paint + Composite');
    body += box(2, 365, 205, 330, 90, '#e8f1fb', 'REPAINT (color, shadow)', 'Paint + Composite');
    body += box(3, 365, 335, 330, 90, '#d9f0e2', 'COMPOSITOR (transform)', 'GPU Composite only · 60fps');
    body += arrow(695, 380, 760, 285, step >= 4, false);
    body += box(4, 765, 195, 170, 110, '#d9f0e2', 'SMOOTH UI', 'Zero layout jank');
  } else if (id === 'fe-render-frame-budget') {
    // 16.6ms horizontal frame budget bar
    body += `<rect x="70" y="85" width="860" height="44" rx="10" fill="#eef2ed" stroke="var(--diagram-outline)" stroke-width="2"/>
      <text x="500" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="${scenario ? '#c94c42' : '#2d6548'}">${scenario ? '26 ms — MISSED 16.6 ms BUDGET (DROPPED FRAME!)' : '16.6 ms FRAME BUDGET AT 60 FPS'}</text>`;
    body += box(0, 80, 165, 145, 115, '#efe8fa', 'VSYNC', 'Every 16.6 ms');
    body += box(1, 245, 165, 145, 115, '#e8f1fb', 'INPUT', 'Clicks & scroll');
    body += box(2, 410, 165, 165, 115, '#fff7e6', 'SCRIPT', scenario ? 'Long JS (18 ms)' : 'rAF & handlers');
    body += box(3, 595, 165, 165, 115, '#ffe2bf', 'STYLE & LAYOUT', 'Measure boxes');
    body += box(4, 780, 165, 145, 115, '#d9f0e2', 'COMPOSITE', 'Draw to screen');
  } else if (id === 'fe-loop-event-loop') {
    body += box(0, 80, 85, 220, 290, '#e8f1fb', 'CALL STACK', scenario ? 'Blocked by sync loop!' : '1 function at a time');
    body += arrow(300, 165, 380, 130, step >= 1, false);
    body += arrow(300, 265, 380, 270, step >= 2, false);
    body += box(1, 385, 85, 250, 115, '#ffe2bf', 'MICROTASKS', 'Promise.then (runs first)');
    body += box(2, 385, 230, 250, 115, '#fff7e6', 'TASK QUEUE', 'setTimeout · click events');
    body += arrow(635, 215, 705, 215, step >= 3, false);
    body += box(3, 710, 85, 210, 150, '#d9f0e2', 'FRAME PAINT', 'Screen updates');
    body += box(4, 710, 265, 210, 110, '#efe8fa', 'WEB WORKER', 'Off-thread CPU math');
  } else if (id === 'fe-dom-event-delegation') {
    // Nested DOM container diagram showing bubbling upward
    body += box(2, 110, 65, 520, 360, '#f3f9f2', '<ul> PARENT LISTENER', '1 listener handles all rows');
    body += box(1, 165, 155, 410, 220, '#e8f1fb', '<li> ROW ITEM', 'Event bubbles upward ↑');
    body += box(0, 235, 245, 270, 90, '#fff7e6', '<button> CLICK TARGET', 'User clicks here');
    body += arrow(630, 195, 695, 195, step >= 3, false);
    body += box(3, 700, 115, 225, 120, '#efe8fa', 'target.closest()', 'Matches [data-del]');
    body += arrow(812, 235, 812, 295, step >= 4, false);
    body += box(4, 700, 300, 225, 120, '#d9f0e2', 'ACTION', 'Works for new rows too');
  } else if (id === 'fe-dom-state-batching') {
    body += box(0, 70, 180, 180, 130, '#efe8fa', 'JS STATE', '{ count: 3 }');
    body += arrow(250, 245, 310, 145, step >= 1, scenario);
    body += arrow(250, 245, 310, 245, step >= 2, false);
    body += box(1, 315, 85, 210, 110, '#fff7e6', 'READ FIRST', 'offsetHeight together');
    body += box(2, 315, 220, 210, 110, '#e8f1fb', 'FRAGMENT', 'Build nodes offscreen');
    body += arrow(525, 200, 585, 230, step >= 3, scenario);
    body += box(3, 590, 175, 170, 130, '#f3f9f2', 'BATCH WRITE', scenario ? 'Loop thrashing!' : '1 layout pass');
    body += arrow(760, 240, 800, 240, step >= 4, false);
    body += box(4, 805, 175, 140, 130, '#d9f0e2', 'SYNCED DOM', 'Clean frame');
  } else if (id === 'fe-net-fetch-abort') {
    body += box(0, 65, 185, 165, 120, '#e8f1fb', 'USER INPUT', 'Types "reac..."');
    body += arrow(230, 245, 290, 145, step >= 1, false);
    body += arrow(230, 245, 290, 315, step >= 2, false);
    body += box(1, 295, 85, 215, 115, '#fff7e6', 'ABORT SIGNAL', 'Cancels old Req #1');
    body += box(2, 295, 245, 215, 115, '#efe8fa', 'FETCH REQ #2', 'Latest request in flight');
    body += arrow(510, 302, 575, 245, step >= 3, scenario);
    body += box(3, 580, 185, 165, 120, '#f3f9f2', 'OK CHECK', 'res.ok === true');
    body += arrow(745, 245, 790, 245, step >= 4, scenario);
    body += box(4, 795, 185, 150, 120, '#d9f0e2', 'UI STATE', scenario ? 'Stale Req #1 overwrote!' : 'Latest results');
  } else if (id === 'fe-net-cache-races') {
    body += box(0, 70, 185, 165, 125, '#e8f1fb', 'REQUEST', 'GET /app.js');
    body += arrow(235, 245, 305, 155, step >= 1, scenario);
    body += arrow(235, 245, 305, 330, step >= 2, false);
    body += box(1, 310, 85, 235, 115, '#d9f0e2', 'LOCAL CACHE', scenario ? 'No Cache-Control!' : 'max-age hit → 0 ms');
    body += box(2, 310, 265, 235, 115, '#fff7e6', 'ETAG CHECK', 'If-None-Match → 304');
    body += arrow(545, 322, 610, 245, step >= 3, false);
    body += box(3, 615, 185, 155, 125, '#efe8fa', 'ORIGIN', '200 if changed');
    body += arrow(770, 245, 810, 245, step >= 4, false);
    body += box(4, 815, 185, 130, 125, '#f3f9f2', 'FAST RELOAD', 'Instant repeat');
  } else {
    // fe-perf-loading-vitals: Loading + 3 Core Web Vitals gauges
    body += box(0, 75, 75, 405, 95, '#e8f1fb', '<script defer>', 'Downloads in parallel · no HTML block');
    body += box(1, 520, 75, 405, 95, '#efe8fa', 'LAZY LOAD · import() & loading="lazy"', 'Load offscreen features on demand');
    body += box(2, 75, 225, 265, 180, '#d9f0e2', 'LCP ≤ 2.5s', 'Loading speed: hero visible');
    body += box(3, 368, 225, 265, 180, '#fff7e6', 'INP ≤ 200ms', 'Responsiveness: click to paint');
    body += box(4, 660, 225, 265, 180, '#f3f9f2', 'CLS ≤ 0.1', scenario ? 'Unsized img jumped layout!' : 'Stability: zero layout jump');
  }

  const banner = scenario
    ? `<g class="failure-banner"><rect x="315" y="14" width="370" height="32" rx="16"/><text x="500" y="35" text-anchor="middle">FAILURE MODE · INSPECT THE FAILED PART</text></g>`
    : '';
  const defs = `<defs>${diagramShadow('feShadow')}${flowMarkers()}</defs>`;
  return {
    html: defs + body + (activeArrow && !scenario ? lessonPacket(activeArrow, titles[activeIdx], load) : '') + banner,
    nodes: [],
    layout: {kind: 'frontend'},
    failedNode: scenario ? keys[failedIdx] : null
  };
}
