import { AccordionConfig, ModalConfig, TabsConfig, ThemeType, GeneratedCodeBundle } from '../types';

// Theme configuration helper
const getThemeVariables = (theme: ThemeType): string => {
  const themes = {
    indigo: {
      primary: '79, 70, 229',      // #4f46e5
      primaryHover: '67, 56, 202', // #4338ca
      accentBg: '238, 242, 255',   // #eef2ff
      accentText: '67, 56, 202',
    },
    emerald: {
      primary: '5, 150, 105',      // #059669
      primaryHover: '4, 120, 87',  // #047857
      accentBg: '236, 253, 245',   // #ecfdf5
      accentText: '4, 120, 87',
    },
    amber: {
      primary: '217, 119, 6',      // #d97706
      primaryHover: '180, 83, 9',  // #b45309
      accentBg: '255, 251, 235',   // #fffbeb
      accentText: '180, 83, 9',
    },
    crimson: {
      primary: '220, 38, 38',      // #dc2626
      primaryHover: '185, 28, 28',  // #b91c1c
      accentBg: '254, 242, 242',   // #fef2f2
      accentText: '185, 28, 28',
    },
    slate: {
      primary: '30, 41, 59',       // #1e293b
      primaryHover: '15, 23, 42',  // #0f172a
      accentBg: '241, 245, 249',   // #f1f5f9
      accentText: '15, 23, 42',
    },
  };

  const selected = themes[theme];
  return `
  --primary-rgb: ${selected.primary};
  --primary-hover-rgb: ${selected.primaryHover};
  --accent-bg-rgb: ${selected.accentBg};
  --primary-color: rgb(var(--primary-rgb));
  --primary-hover: rgb(var(--primary-hover-rgb));
  --accent-bg: rgb(var(--accent-bg-rgb));
  --text-dark: #1e293b;
  --text-muted: #64748b;
  --bg-white: #ffffff;
  --border-light: #e2e8f0;
  --focus-ring: rgba(var(--primary-rgb), 0.4);
  `;
};

// Generates Accordion Bundle
export const generateAccordion = (config: AccordionConfig, theme: ThemeType): GeneratedCodeBundle => {
  const themeVars = getThemeVariables(theme);
  const roundedClass = {
    none: '0px',
    md: '6px',
    lg: '12px',
    full: '24px',
  }[config.roundedCorners];

  const spacingStyle = config.itemSpacing === 'none' ? 'margin-bottom: 0px;' : config.itemSpacing === 'sm' ? 'margin-bottom: 8px;' : 'margin-bottom: 16px;';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Accessible Vanilla Accordion</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="playground-wrapper">
    <h1 class="demo-title">Interactive Accordion Demo</h1>
    <p class="demo-subtitle">Fully responsive, accessible (WAI-ARIA compliant), and features smooth keyboard navigation.</p>

    <!-- Accordion Component -->
    <div 
      class="accordion-container" 
      id="accordionGroup"
      data-multi-expand="${config.multiExpand}"
    >
      <!-- Accordion Item 1 -->
      <div class="accordion-item" style="${spacingStyle}">
        <h2 class="accordion-header">
          <button 
            type="button"
            class="accordion-trigger"
            id="accordion-header-1"
            aria-expanded="false"
            aria-controls="accordion-panel-1"
          >
            ${config.chevronPosition === 'left' ? '<span class="chevron-icon" aria-hidden="true"></span>' : ''}
            <span class="trigger-text">What is the focus of this component?</span>
            ${config.chevronPosition === 'right' ? '<span class="chevron-icon" aria-hidden="true"></span>' : ''}
          </button>
        </h2>
        <div 
          class="accordion-panel"
          id="accordion-panel-1"
          role="region"
          aria-labelledby="accordion-header-1"
          style="height: 0px;"
        >
          <div class="panel-content">
            <p>This component is engineered using vanilla HTML, CSS, and modern JavaScript. It is designed to enhance user engagement by presenting expandable/collapsible content panels in a highly responsive and accessible manner.</p>
          </div>
        </div>
      </div>

      <!-- Accordion Item 2 -->
      <div class="accordion-item" style="${spacingStyle}">
        <h2 class="accordion-header">
          <button 
            type="button"
            class="accordion-trigger"
            id="accordion-header-2"
            aria-expanded="false"
            aria-controls="accordion-panel-2"
          >
            ${config.chevronPosition === 'left' ? '<span class="chevron-icon" aria-hidden="true"></span>' : ''}
            <span class="trigger-text">How is accessibility (WAI-ARIA) handled?</span>
            ${config.chevronPosition === 'right' ? '<span class="chevron-icon" aria-hidden="true"></span>' : ''}
          </button>
        </h2>
        <div 
          class="accordion-panel"
          id="accordion-panel-2"
          role="region"
          aria-labelledby="accordion-header-2"
          style="height: 0px;"
        >
          <div class="panel-content">
            <p>Accessibility is a first-class citizen here. We implement:</p>
            <ul>
              <li><strong>ARIA attributes:</strong> <code>aria-expanded</code> dynamically updates, and <code>aria-controls</code> links headers to their panels.</li>
              <li><strong>Semantic Roles:</strong> Panels use <code>role="region"</code> and <code>aria-labelledby</code> to let screen readers announce titles.</li>
              <li><strong>Keyboard Navigation:</strong> Fully supports Arrow Up, Arrow Down, Home, and End keys to shift focus between headers.</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Accordion Item 3 -->
      <div class="accordion-item" style="${spacingStyle}">
        <h2 class="accordion-header">
          <button 
            type="button"
            class="accordion-trigger"
            id="accordion-header-3"
            aria-expanded="false"
            aria-controls="accordion-panel-3"
          >
            ${config.chevronPosition === 'left' ? '<span class="chevron-icon" aria-hidden="true"></span>' : ''}
            <span class="trigger-text">Does it support smooth height animations?</span>
            ${config.chevronPosition === 'right' ? '<span class="chevron-icon" aria-hidden="true"></span>' : ''}
          </button>
        </h2>
        <div 
          class="accordion-panel"
          id="accordion-panel-3"
          role="region"
          aria-labelledby="accordion-header-3"
          style="height: 0px;"
        >
          <div class="panel-content">
            <p>Yes! Many accordions animate using a fixed <code>max-height</code>, which results in jerky movements or cut-off content. This component calculates the exact <code>scrollHeight</code> of each panel in JavaScript dynamically and transitions the <code>height</code> property for buttery-smooth animations regardless of content length.</p>
          </div>
        </div>
      </div>
    </div>
  </main>

  <script src="script.js"></script>
</body>
</html>`;

  const css = `:root {
${themeVars}
  --rounded-corner: ${roundedClass};
  --transition-speed: ${config.transitionDuration}ms;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  color: var(--text-dark);
  background-color: #f8fafc;
  line-height: 1.5;
  padding: 40px 20px;
}

.playground-wrapper {
  max-width: 680px;
  margin: 0 auto;
}

.demo-title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 8px;
  color: var(--text-dark);
  letter-spacing: -0.025em;
}

.demo-subtitle {
  font-size: 15px;
  color: var(--text-muted);
  margin-bottom: 32px;
}

/* Accordion Styling */
.accordion-container {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.accordion-item {
  background-color: var(--bg-white);
  overflow: hidden;
  ${config.hasBorder ? 'border: 1px solid var(--border-light);' : ''}
  transition: border-color var(--transition-speed) ease, box-shadow var(--transition-speed) ease;
}

/* Handle borders between items when itemSpacing is none */
${config.itemSpacing === 'none' && config.hasBorder ? `
.accordion-item:not(:first-child) {
  border-top: none;
}
.accordion-item:first-child {
  border-top-left-radius: var(--rounded-corner);
  border-top-right-radius: var(--rounded-corner);
}
.accordion-item:last-child {
  border-bottom-left-radius: var(--rounded-corner);
  border-bottom-right-radius: var(--rounded-corner);
}
` : `
.accordion-item {
  border-radius: var(--rounded-corner);
}
`}

.accordion-header {
  margin: 0;
}

.accordion-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 24px;
  background: none;
  border: none;
  text-align: left;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-dark);
  cursor: pointer;
  outline: none;
  transition: background-color var(--transition-speed) ease, color var(--transition-speed) ease;
}

.accordion-trigger:hover {
  background-color: rgba(var(--primary-rgb), 0.03);
}

.accordion-trigger:focus-visible {
  background-color: rgba(var(--primary-rgb), 0.05);
  box-shadow: inset 0 0 0 2px var(--primary-color);
}

.trigger-text {
  flex-grow: 1;
}

/* Chevron arrow indicator */
.chevron-icon {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-right: 2px solid var(--text-muted);
  border-bottom: 2px solid var(--text-muted);
  transform: rotate(-45deg);
  transition: transform var(--transition-speed) cubic-bezier(0.4, 0, 0.2, 1);
  flex-shrink: 0;
  ${config.chevronPosition === 'left' ? 'margin-right: 16px;' : 'margin-left: 16px;'}
}

/* Chevron rotating state */
.accordion-trigger[aria-expanded="true"] .chevron-icon {
  transform: rotate(45deg);
  border-color: var(--primary-color);
}

.accordion-trigger[aria-expanded="true"] {
  color: var(--primary-color);
  background-color: var(--accent-bg);
}

/* Panel transitions */
.accordion-panel {
  will-change: height;
  transition: height var(--transition-speed) cubic-bezier(0.4, 0, 0.2, 1);
  background-color: var(--bg-white);
  border-top: 0 solid var(--border-light);
}

.accordion-trigger[aria-expanded="true"] + .accordion-panel {
  ${config.hasBorder ? 'border-top-width: 1px;' : ''}
}

.panel-content {
  padding: 24px;
  font-size: 15px;
  color: var(--text-muted);
  line-height: 1.6;
}

.panel-content p {
  margin-bottom: 12px;
}

.panel-content p:last-child {
  margin-bottom: 0;
}

.panel-content ul {
  padding-left: 20px;
  margin-top: 8px;
}

.panel-content li {
  margin-bottom: 6px;
}
`;

  const js = `/**
 * Accessible Vanilla Accordion
 * 
 * - Handles smooth height transitions via dynamic scrollHeight tracking
 * - Manages multi-expand or single-expand states
 * - Accessible keyboard navigation: Up/Down arrow, Home/End key support
 */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('accordionGroup');
  const triggers = Array.from(container.querySelectorAll('.accordion-trigger'));
  const isMultiExpand = container.getAttribute('data-multi-expand') === 'true';

  // Toggle single accordion state
  const toggleItem = (trigger, expand) => {
    const panelId = trigger.getAttribute('aria-controls');
    const panel = document.getElementById(panelId);
    
    if (expand) {
      trigger.setAttribute('aria-expanded', 'true');
      panel.style.height = panel.scrollHeight + 'px';
    } else {
      trigger.setAttribute('aria-expanded', 'false');
      panel.style.height = '0px';
    }
  };

  // Close all other open accordion panels (for single-expand mode)
  const closeAllOthers = (currentTrigger) => {
    triggers.forEach(trigger => {
      if (trigger !== currentTrigger && trigger.getAttribute('aria-expanded') === 'true') {
        toggleItem(trigger, false);
      }
    });
  };

  // Main interaction handler
  triggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => {
      const isCurrentlyExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const shouldExpand = !isCurrentlyExpanded;

      if (shouldExpand && !isMultiExpand) {
        closeAllOthers(trigger);
      }

      toggleItem(trigger, shouldExpand);
    });

    // Handle keydown for accessibility and smooth keyboard traversal
    trigger.addEventListener('keydown', (event) => {
      let targetIndex = null;

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          targetIndex = (index + 1) % triggers.length;
          break;
        case 'ArrowUp':
          event.preventDefault();
          targetIndex = (index - 1 + triggers.length) % triggers.length;
          break;
        case 'Home':
          event.preventDefault();
          targetIndex = 0;
          break;
        case 'End':
          event.preventDefault();
          targetIndex = triggers.length - 1;
          break;
        default:
          return; // Allow default actions for Enter, Space, and Tab
      }

      if (targetIndex !== null) {
        triggers[targetIndex].focus();
      }
    });
  });

  // Adjust panel heights on window resize to keep layouts clean and dynamic
  window.addEventListener('resize', () => {
    triggers.forEach(trigger => {
      if (trigger.getAttribute('aria-expanded') === 'true') {
        const panelId = trigger.getAttribute('aria-controls');
        const panel = document.getElementById(panelId);
        panel.style.height = 'auto';
        panel.style.height = panel.scrollHeight + 'px';
      }
    });
  });
});
`;

  const readme = `# Vanilla Accordion Component

A fully responsive, highly accessible, and customizable Accordion component built with semantic HTML, vanilla CSS, and vanilla JS.

## Key Features

1. **Buttery-smooth Height Animation**: Uses dynamic JavaScript \`scrollHeight\` calculation for high-performance fluid animation. No jittering or static height limitations.
2. **Flexible Expand Modes**: Easily toggle between single-open mode (accordion style) or multiple-open mode.
3. **WAI-ARIA Accessibility Compliant**:
   - Headers use \`aria-expanded="true|false"\` to communicate state to screen readers.
   - Headers explicitly control content sections via \`aria-controls\`.
   - Content panels use \`role="region"\` and are labeled by headers via \`aria-labelledby\`.
4. **Complete Keyboard Traversal**:
   - \`Arrow Up\` / \`Arrow Down\` to cycle focus between headers.
   - \`Home\` / \`End\` keys to jump focus to the first or last header.
   - \`Space\` / \`Enter\` keys to toggle selection.

## Code Structure

- **\`index.html\`**: Semantic structures wrapping triggers inside \`<h2>\` tags.
- **\`style.css\`**: Responsive layouts utilizing CSS variables for cohesive theme synchronization.
- **\`script.js\`**: State management, height calculation, and accessibility keyboard navigation.

## Testing Instructions

1. Open \`index.html\` in any web browser.
2. **Keyboard test:** Focus the accordion header by clicking or using the \`Tab\` key. Use \`Arrow Down\` and \`Arrow Up\` to traverse and focus different panels. Press \`Space\` or \`Enter\` to open/close them.
3. **Screen Reader test:** Enable VoiceOver (macOS) or NVDA (Windows) to verify headers announce their expanded/collapsed state and relate cleanly to panels.
`;

  return { html, css, js, readme };
};

// Generates Modal Bundle
export const generateModal = (config: ModalConfig, theme: ThemeType): GeneratedCodeBundle => {
  const themeVars = getThemeVariables(theme);
  const sizeWidth = {
    sm: '400px',
    md: '560px',
    lg: '800px',
  }[config.size];

  const blurValue = {
    none: '0px',
    sm: '4px',
    md: '8px',
    lg: '16px',
  }[config.backdropBlur];

  const animateClass = {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
  }[config.animateSpeed];

  // Align positions
  let positionStyles = 'display: flex; align-items: center; justify-content: center;';
  let modalTransformStart = 'scale(0.95); opacity: 0;';
  let modalTransformEnd = 'scale(1); opacity: 1;';
  let alignClass = 'modal-center';

  if (config.position === 'top') {
    positionStyles = 'display: flex; align-items: flex-start; justify-content: center; padding-top: 60px;';
    modalTransformStart = 'translateY(-30px); opacity: 0;';
    modalTransformEnd = 'translateY(0); opacity: 1;';
    alignClass = 'modal-top';
  } else if (config.position === 'right-drawer') {
    positionStyles = 'display: flex; align-items: stretch; justify-content: flex-end;';
    modalTransformStart = 'translateX(100%);';
    modalTransformEnd = 'translateX(0);';
    alignClass = 'modal-drawer';
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Accessible Vanilla Modal Dialog</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="playground-wrapper">
    <h1 class="demo-title">Interactive Modal Dialog</h1>
    <p class="demo-subtitle">Fully responsive, highly secure dialog conforming to W3C ARIA dialog specifications.</p>

    <!-- Trigger Button -->
    <button 
      type="button" 
      class="trigger-btn" 
      id="openModalBtn"
    >
      Open Interactive Modal
    </button>
  </main>

  <!-- Modal Overlay Container -->
  <div 
    class="modal-overlay" 
    id="myModalOverlay"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modalTitle"
    aria-describedby="modalDescription"
    aria-hidden="true"
    style="display: none;"
    data-close-backdrop="${config.closeOnBackdrop}"
    data-close-escape="${config.closeOnEscape}"
    data-scroll-lock="${config.hasScrollLock}"
  >
    <!-- Modal Dialog Content Frame -->
    <div class="modal-content ${alignClass}" id="myModalContent">
      <!-- Modal Header -->
      <header class="modal-header">
        <h2 class="modal-title" id="modalTitle">Configure Settings</h2>
        <button 
          type="button" 
          class="modal-close-btn" 
          id="closeModalBtn" 
          aria-label="Close dialog"
        >
          <svg class="close-icon" viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </header>

      <!-- Modal Body -->
      <section class="modal-body" id="modalDescription">
        <p>This modal dialog is designed to comply perfectly with modern UX conventions and accessibility regulations.</p>
        
        <div class="info-card">
          <h4>Active Integration Safeguards:</h4>
          <ul>
            <li><strong>Keyboard Trap:</strong> Pressing <code>Tab</code> or <code>Shift + Tab</code> cycles focus exclusively inside the modal. The browser will never focus on background controls while active.</li>
            <li><strong>Escape Key Close:</strong> Pressing <code>Esc</code> automatically triggers the closing event cycle seamlessly.</li>
            <li><strong>Scroll Lock:</strong> Body scroll is safely disabled to avoid background scrolling distraction.</li>
            <li><strong>Focus Restoration:</strong> Once closed, the focus is correctly restored to the trigger button that launched it.</li>
          </ul>
        </div>
      </section>

      <!-- Modal Footer -->
      <footer class="modal-footer">
        <button type="button" class="btn btn-secondary" id="cancelModalBtn">Cancel</button>
        <button type="button" class="btn btn-primary" id="confirmModalBtn">Apply Changes</button>
      </footer>
    </div>
  </div>

  <script src="script.js"></script>
</body>
</html>`;

  const css = `:root {
${themeVars}
  --modal-width: ${sizeWidth};
  --backdrop-blur: ${blurValue};
  --animation-speed: ${animateClass};
  --modal-transform-start: ${modalTransformStart};
  --modal-transform-end: ${modalTransformEnd};
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  color: var(--text-dark);
  background-color: #f8fafc;
  line-height: 1.5;
  padding: 80px 20px;
  min-height: 100vh;
}

body.modal-open {
  overflow: hidden;
}

.playground-wrapper {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

.demo-title {
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 8px;
  letter-spacing: -0.025em;
}

.demo-subtitle {
  font-size: 15px;
  color: var(--text-muted);
  margin-bottom: 40px;
}

.trigger-btn {
  background-color: var(--primary-color);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 28px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color var(--animation-speed) ease, transform 100ms ease;
  box-shadow: 0 4px 12px rgba(var(--primary-rgb), 0.2);
}

.trigger-btn:hover {
  background-color: var(--primary-hover);
}

.trigger-btn:active {
  transform: scale(0.98);
}

.trigger-btn:focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 2px;
}

/* Modal Overlay Container */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1000;
  background-color: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(var(--backdrop-blur));
  -webkit-backdrop-filter: blur(var(--backdrop-blur));
  opacity: 0;
  transition: opacity var(--animation-speed) ease;
  ${positionStyles}
}

.modal-overlay.active {
  opacity: 1;
}

/* Modal Content Card */
.modal-content {
  background-color: var(--bg-white);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  max-height: 90vh;
  width: 100%;
  transform: var(--modal-transform-start);
  transition: transform var(--animation-speed) cubic-bezier(0.34, 1.56, 0.64, 1), 
              opacity var(--animation-speed) ease;
}

.modal-overlay.active .modal-content {
  transform: var(--modal-transform-end);
}

/* Specific alignments styles */
.modal-center {
  border-radius: 12px;
  max-width: var(--modal-width);
  margin: 16px;
}

.modal-top {
  border-radius: 12px;
  max-width: var(--modal-width);
  margin: 16px;
}

.modal-drawer {
  height: 100%;
  max-height: 100vh;
  max-width: ${config.size === 'sm' ? '320px' : config.size === 'md' ? '460px' : '640px'};
  border-top-left-radius: 16px;
  border-bottom-left-radius: 16px;
  /* Redefine animation for drawer translation sliding */
  transition: transform var(--animation-speed) cubic-bezier(0.16, 1, 0.3, 1);
}

/* Header, body, footer spacing */
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--border-light);
}

.modal-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-dark);
}

.modal-close-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 6px;
  transition: background-color var(--animation-speed) ease, color var(--animation-speed) ease;
}

.modal-close-btn:hover {
  background-color: var(--border-light);
  color: var(--text-dark);
}

.modal-close-btn:focus-visible {
  outline: 2px solid var(--primary-color);
}

.close-icon {
  width: 20px;
  height: 20px;
}

.modal-body {
  padding: 24px;
  overflow-y: auto;
  font-size: 15px;
  color: var(--text-muted);
  line-height: 1.6;
  flex-grow: 1;
}

.info-card {
  background-color: var(--accent-bg);
  border-left: 4px solid var(--primary-color);
  padding: 16px;
  border-radius: 6px;
  margin-top: 16px;
}

.info-card h4 {
  font-weight: 600;
  margin-bottom: 8px;
  color: rgb(var(--primary-rgb));
}

.info-card ul {
  padding-left: 20px;
}

.info-card li {
  margin-bottom: 6px;
}

.modal-footer {
  padding: 16px 24px;
  border-top: 1px solid var(--border-light);
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  background-color: #f8fafc;
  ${config.position === 'right-drawer' ? 'border-bottom-left-radius: 16px;' : ''}
}

/* Buttons inside modal */
.btn {
  padding: 10px 18px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color var(--animation-speed) ease, border-color var(--animation-speed) ease;
}

.btn-secondary {
  background-color: #fff;
  border: 1px solid var(--border-light);
  color: var(--text-dark);
}

.btn-secondary:hover {
  background-color: #f1f5f9;
}

.btn-secondary:focus-visible {
  outline: 2px solid var(--border-light);
  outline-offset: 2px;
}

.btn-primary {
  background-color: var(--primary-color);
  border: none;
  color: #fff;
}

.btn-primary:hover {
  background-color: var(--primary-hover);
}

.btn-primary:focus-visible {
  outline: 2px solid var(--primary-color);
  outline-offset: 2px;
}
`;

  const js = `/**
 * Accessible Vanilla Modal Engine
 * 
 * Includes:
 * - Focus Trap cycling (Tab / Shift+Tab)
 * - Restoring focus upon closing
 * - Escape key dismissal
 * - Backdrop click closure
 * - Body scroll lock handling
 */

document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.getElementById('openModalBtn');
  const overlay = document.getElementById('myModalOverlay');
  const content = document.getElementById('myModalContent');
  const closeBtn = document.getElementById('closeModalBtn');
  const cancelBtn = document.getElementById('cancelModalBtn');
  const confirmBtn = document.getElementById('confirmModalBtn');

  const closeBackdrop = overlay.getAttribute('data-close-backdrop') === 'true';
  const closeEscape = overlay.getAttribute('data-close-escape') === 'true';
  const scrollLock = overlay.getAttribute('data-scroll-lock') === 'true';

  let lastActiveElement = null;

  // List of focusable selectors inside modal
  const focusableSelectors = [
    'button', '[href]', 'input', 'select', 'textarea', '[tabindex]:not([tabindex="-1"])'
  ];

  // Open modal operation
  const openModal = () => {
    lastActiveElement = document.activeElement; // Track for restoration
    
    // Unhide overlay
    overlay.style.display = '';
    overlay.setAttribute('aria-hidden', 'false');
    
    // Trigger transition Reflow
    overlay.offsetHeight;
    
    overlay.classList.add('active');
    
    if (scrollLock) {
      document.body.classList.add('modal-open');
    }

    // Auto-focus first focusable element inside modal
    const focusables = Array.from(content.querySelectorAll(focusableSelectors.join(',')));
    if (focusables.length > 0) {
      // Prefer confirming or close button, otherwise focus first
      const defaultFocus = focusables.find(el => el.id === 'confirmModalBtn') || focusables[0];
      defaultFocus.focus();
    }
  };

  // Close modal operation
  const closeModal = () => {
    overlay.classList.remove('active');
    
    if (scrollLock) {
      document.body.classList.remove('modal-open');
    }

    // Wait for css animations to finish before fully hiding
    const computedSpeed = getComputedStyle(overlay).getPropertyValue('transition-duration');
    const speedMs = parseFloat(computedSpeed) * (computedSpeed.includes('ms') ? 1 : 1000) || 300;

    setTimeout(() => {
      overlay.style.display = 'none';
      overlay.setAttribute('aria-hidden', 'true');
      
      // Restore focus to original element
      if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
        lastActiveElement.focus();
      }
    }, speedMs);
  };

  // Bind trigger clicks
  openBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);
  confirmBtn.addEventListener('click', () => {
    alert('Action confirmed successfully!');
    closeModal();
  });

  // Backdrop Click Handling
  if (closeBackdrop) {
    overlay.addEventListener('click', (event) => {
      // Only close if click is directly on background overlay, not on card children
      if (event.target === overlay) {
        closeModal();
      }
    });
  }

  // Keydown listener on overlay to implement keyboard trap & Escape
  overlay.addEventListener('keydown', (event) => {
    // Esc closes modal
    if (closeEscape && event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }

    // Handle Tab focusing trap
    if (event.key === 'Tab') {
      const focusables = Array.from(content.querySelectorAll(focusableSelectors.join(',')));
      if (focusables.length === 0) return;

      const firstFocusable = focusables[0];
      const lastFocusable = focusables[focusables.length - 1];

      if (event.shiftKey) {
        // Shift + Tab: loop back to last if on first
        if (document.activeElement === firstFocusable) {
          event.preventDefault();
          lastFocusable.focus();
        }
      } else {
        // Tab: loop to first if on last
        if (document.activeElement === lastFocusable) {
          event.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  });
});
`;

  const readme = `# Accessible Vanilla Modal Dialog

A production-ready Modal Dialog component engineered to adhere fully to WAI-ARIA modal dialog patterns using pure HTML, CSS, and vanilla JS.

## Key Features

1. **WAI-ARIA Spec Compliance**:
   - Uses \`role="dialog"\` to identify the role.
   - Declares \`aria-modal="true"\` to force screen reader focus boundary.
   - Links modal header title directly to parent container using \`aria-labelledby\`.
   - Embeds body content summary via \`aria-describedby\`.
2. **Keyboard Focus Trap (Tab Trap)**:
   - When open, users cannot tab outside the modal container to avoid background content interaction.
   - Focus wraps around from last element to first element and vice versa.
3. **Esc and Backdrop dismissals**:
   - Cleanly intercepts \`Escape\` keystrokes to close.
   - Toggles body scroll lock to prevent background content navigation jittering.
4. **Target Focus Restoration**: Automatically restores visual browser focus back to the opening trigger button.

## Browser Configurations

Customize sizes, position, speeds, and background blur effects inside CSS custom variables located at the top of the \`style.css\` file.

## Testing Instructions

1. Open \`index.html\` in a browser.
2. Click the open trigger or focus and press \`Space|Enter\` to launch.
3. Try navigating using \`Tab\` and \`Shift+Tab\` to check the Focus Trap.
4. Press \`Esc\` to verify the modal closes and focus lands back onto the trigger.
`;

  return { html, css, js, readme };
};

// Generates Tabs Bundle
export const generateTabs = (config: TabsConfig, theme: ThemeType): GeneratedCodeBundle => {
  const themeVars = getThemeVariables(theme);
  const isVertical = config.orientation === 'vertical';

  const flexClass = isVertical ? 'flex-row' : 'flex-col';
  const tabListClass = isVertical ? 'tab-list-vertical' : 'tab-list-horizontal';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Accessible Vanilla Tabs System</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="playground-wrapper">
    <h1 class="demo-title">Interactive Tabs Component</h1>
    <p class="demo-subtitle">A highly customized, accessible tab switcher with fluid sliding underline animation.</p>

    <!-- Tabs Container -->
    <div 
      class="tabs-container ${isVertical ? 'tabs-vertical' : ''}" 
      id="myTabsSystem"
      data-trigger-on="${config.triggerOn}"
      data-orientation="${config.orientation}"
    >
      <!-- Tablist header -->
      <div 
        class="tab-list ${tabListClass}" 
        role="tablist" 
        aria-label="Technology Categories"
        aria-orientation="${config.orientation}"
      >
        <button 
          type="button" 
          class="tab-btn active" 
          role="tab" 
          aria-selected="true" 
          aria-controls="panel-react" 
          id="tab-react"
          tabindex="0"
        >
          React JS
        </button>
        <button 
          type="button" 
          class="tab-btn" 
          role="tab" 
          aria-selected="false" 
          aria-controls="panel-vue" 
          id="tab-vue"
          tabindex="-1"
        >
          Vue JS
        </button>
        <button 
          type="button" 
          class="tab-btn" 
          role="tab" 
          aria-selected="false" 
          aria-controls="panel-angular" 
          id="tab-angular"
          tabindex="-1"
        >
          Angular
        </button>
        
        <!-- Active underline slider -->
        ${config.style === 'underline' ? '<div class="tab-indicator" id="tabIndicator"></div>' : ''}
      </div>

      <!-- Tab Content Panels -->
      <div class="tab-content-container">
        <!-- Panel 1 -->
        <div 
          class="tab-panel active" 
          id="panel-react" 
          role="tabpanel" 
          aria-labelledby="tab-react"
          tabindex="0"
        >
          <h3>React JS UI Ecosystem</h3>
          <p>React is a highly popular declarative UI library. By utilizing components, developers manage separate client-side logic states and pass variables easily. Perfect for single-page applications.</p>
          <div class="highlight-box">
            <code>npm i react react-dom</code>
          </div>
        </div>

        <!-- Panel 2 -->
        <div 
          class="tab-panel" 
          id="panel-vue" 
          role="tabpanel" 
          aria-labelledby="tab-vue"
          tabindex="0"
          style="display: none;"
        >
          <h3>Vue JS Progressive Framework</h3>
          <p>Vue is designed from the ground up to be incrementally adoptable. Its core library focuses exclusively on the view layer, providing seamless integrations with existing code bases.</p>
          <div class="highlight-box">
            <code>npm install vue</code>
          </div>
        </div>

        <!-- Panel 3 -->
        <div 
          class="tab-panel" 
          id="panel-angular" 
          role="tabpanel" 
          aria-labelledby="tab-angular"
          tabindex="0"
          style="display: none;"
        >
          <h3>Angular Enterprise Platform</h3>
          <p>Angular is a structural framework for dynamic web apps. It lets you use HTML as your template language and lets you extend HTML's syntax to express your application's components clearly.</p>
          <div class="highlight-box">
            <code>npm install -g @angular/cli</code>
          </div>
        </div>
      </div>
    </div>
  </main>

  <script src="script.js"></script>
</body>
</html>`;

  const css = `:root {
${themeVars}
  --tab-align: ${config.alignment === 'start' ? 'flex-start' : config.alignment === 'center' ? 'center' : 'flex-end'};
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  color: var(--text-dark);
  background-color: #f8fafc;
  line-height: 1.5;
  padding: 40px 20px;
}

.playground-wrapper {
  max-width: 720px;
  margin: 0 auto;
}

.demo-title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 8px;
  letter-spacing: -0.025em;
}

.demo-subtitle {
  font-size: 15px;
  color: var(--text-muted);
  margin-bottom: 32px;
}

/* Tabs Architecture */
.tabs-container {
  display: flex;
  flex-direction: column;
  background-color: var(--bg-white);
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  overflow: hidden;
  border: 1px solid var(--border-light);
}

.tabs-vertical {
  flex-direction: row;
}

/* Tab List Header */
.tab-list {
  display: flex;
  position: relative;
  background-color: #f8fafc;
  border-bottom: 1px solid var(--border-light);
}

.tab-list-horizontal {
  flex-direction: row;
  justify-content: var(--tab-align);
  padding: 0 16px;
}

.tab-list-vertical {
  flex-direction: column;
  border-bottom: none;
  border-right: 1px solid var(--border-light);
  min-width: 180px;
  padding: 16px 0;
}

/* Individual tab buttons */
.tab-btn {
  background: none;
  border: none;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-muted);
  padding: 16px 20px;
  cursor: pointer;
  outline: none;
  transition: color 250ms ease, background-color 250ms ease;
  position: relative;
  z-index: 2;
  text-align: left;
}

.tab-list-horizontal .tab-btn {
  text-align: center;
}

.tab-btn:hover {
  color: var(--text-dark);
}

/* Tab Active states and visual variants */

/* Style Option 1: Underline */
${config.style === 'underline' ? `
.tab-list-horizontal .tab-btn.active {
  color: var(--primary-color);
}
.tab-list-vertical .tab-btn.active {
  color: var(--primary-color);
  background-color: var(--accent-bg);
}
.tab-indicator {
  position: absolute;
  background-color: var(--primary-color);
  transition: all 300ms cubic-bezier(0.25, 1, 0.5, 1);
  z-index: 1;
}
.tab-list-horizontal .tab-indicator {
  bottom: 0;
  height: 2px;
}
.tab-list-vertical .tab-indicator {
  right: 0;
  width: 2px;
}
` : ''}

/* Style Option 2: Pills */
${config.style === 'pills' ? `
.tab-list {
  background-color: #f1f5f9;
  padding: 6px;
  gap: 4px;
  border: none;
}
.tab-list-horizontal {
  border-radius: 8px;
  margin: 16px 16px 8px;
}
.tab-list-vertical {
  border-radius: 8px;
  margin: 16px 8px 16px 16px;
}
.tab-btn {
  padding: 10px 16px;
  border-radius: 6px;
}
.tab-btn.active {
  background-color: var(--primary-color);
  color: #fff;
}
.tab-btn.active:hover {
  color: #fff;
}
` : ''}

/* Style Option 3: Card styled tabs */
${config.style === 'card' ? `
.tab-list {
  background-color: #f1f5f9;
  border-bottom: 1px solid var(--border-light);
}
.tab-list-horizontal .tab-btn {
  border: 1px solid transparent;
  border-bottom: none;
  border-radius: 8px 8px 0 0;
  margin-top: 8px;
  margin-right: 4px;
}
.tab-list-horizontal .tab-btn.active {
  background-color: var(--bg-white);
  border-color: var(--border-light);
  color: var(--primary-color);
  margin-bottom: -1px;
}
.tab-list-vertical .tab-btn {
  border: 1px solid transparent;
  border-right: none;
  border-radius: 8px 0 0 8px;
  margin-left: 8px;
  margin-bottom: 4px;
}
.tab-list-vertical .tab-btn.active {
  background-color: var(--bg-white);
  border-color: var(--border-light);
  color: var(--primary-color);
  margin-right: -1px;
}
` : ''}

.tab-btn:focus-visible {
  outline: 2px solid var(--primary-color);
  border-radius: 4px;
  outline-offset: -2px;
}

/* Tab Panels Content block */
.tab-content-container {
  padding: 32px;
  flex-grow: 1;
}

.tab-panel {
  outline: none;
  animation: ${config.animation === 'fade' ? 'tabFadeIn 350ms ease forwards;' : config.animation === 'slide' ? 'tabSlideIn 350ms cubic-bezier(0.16, 1, 0.3, 1) forwards;' : 'none;'};
}

.tab-panel h3 {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 12px;
  color: var(--text-dark);
}

.tab-panel p {
  font-size: 15px;
  color: var(--text-muted);
  line-height: 1.6;
}

.highlight-box {
  background-color: #f1f5f9;
  border-radius: 6px;
  padding: 12px 16px;
  font-family: SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace;
  font-size: 14px;
  color: #334155;
  margin-top: 20px;
}

@keyframes tabFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes tabSlideIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
`;

  const js = `/**
 * Accessible Vanilla Tab Control Engine
 * 
 * Includes:
 * - Dynamic active indicator positioning (for Underline styles)
 * - Automatic keyboard-activated focusing & tab switching
 * - Orientation detection for navigation keys
 * - Optional hover activation mode
 */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('myTabsSystem');
  const tabList = container.querySelector('[role="tablist"]');
  const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
  const panels = Array.from(container.querySelectorAll('[role="tabpanel"]'));
  const indicator = document.getElementById('tabIndicator');

  const triggerOn = container.getAttribute('data-trigger-on') || 'click';
  const orientation = container.getAttribute('data-orientation') || 'horizontal';

  // Reposition CSS Indicator slider for underline style
  const updateIndicator = (activeTab) => {
    if (!indicator) return;

    if (orientation === 'horizontal') {
      indicator.style.left = activeTab.offsetLeft + 'px';
      indicator.style.width = activeTab.offsetWidth + 'px';
      // Vertically position near border
      indicator.style.top = (activeTab.parentElement.offsetHeight - 2) + 'px';
      indicator.style.height = '2px';
    } else {
      indicator.style.top = activeTab.offsetTop + 'px';
      indicator.style.height = activeTab.offsetHeight + 'px';
      indicator.style.right = '0px';
      indicator.style.width = '2px';
    }
  };

  // Main active tab switcher action
  const selectTab = (selectedTab) => {
    tabs.forEach(tab => {
      const isSelected = tab === selectedTab;
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
      tab.classList.toggle('active', isSelected);
    });

    const targetPanelId = selectedTab.getAttribute('aria-controls');
    panels.forEach(panel => {
      if (panel.id === targetPanelId) {
        panel.style.display = '';
        panel.classList.add('active');
      } else {
        panel.style.display = 'none';
        panel.classList.remove('active');
      }
    });

    updateIndicator(selectedTab);
  };

  // Keyboard navigation mappings
  const focusAndSelectTabAt = (index) => {
    const targetTab = tabs[index];
    targetTab.focus();
    selectTab(targetTab);
  };

  // Add event listeners
  tabs.forEach((tab, index) => {
    // Click interactions
    tab.addEventListener('click', () => selectTab(tab));

    // Optional hover integration
    if (triggerOn === 'hover') {
      tab.addEventListener('mouseenter', () => selectTab(tab));
    }

    // Keydown arrow navigation following W3C Tabs specs
    tab.addEventListener('keydown', (event) => {
      let isHorizontal = orientation === 'horizontal';
      let nextKey = isHorizontal ? 'ArrowRight' : 'ArrowDown';
      let prevKey = isHorizontal ? 'ArrowLeft' : 'ArrowUp';
      let targetIndex = null;

      switch (event.key) {
        case nextKey:
          event.preventDefault();
          targetIndex = (index + 1) % tabs.length;
          break;
        case prevKey:
          event.preventDefault();
          targetIndex = (index - 1 + tabs.length) % tabs.length;
          break;
        case 'Home':
          event.preventDefault();
          targetIndex = 0;
          break;
        case 'End':
          event.preventDefault();
          targetIndex = tabs.length - 1;
          break;
        default:
          return; // Escape keyboard handler for normal Tab and Enter keys
      }

      if (targetIndex !== null) {
        focusAndSelectTabAt(targetIndex);
      }
    });
  });

  // Initial indicator placement setup
  const activeTab = tabs.find(t => t.classList.contains('active')) || tabs[0];
  setTimeout(() => updateIndicator(activeTab), 100);

  // Re-adjust slider on browser resize
  window.addEventListener('resize', () => {
    const currentActive = tabs.find(t => t.getAttribute('aria-selected') === 'true');
    if (currentActive) updateIndicator(currentActive);
  });
});
`;

  const readme = `# Accessible Vanilla Tabs System

A modern, light, and performance-tuned tab content switcher built with standard semantic HTML, CSS, and modern vanilla JS.

## Key Features

1. **WAI-ARIA Accessibility Standards**:
   - Tablist declared with \`role="tablist"\` and associated \`aria-orientation\`.
   - Actionable tab triggers declare \`role="tab"\`, and track \`aria-selected="true|false"\`.
   - Selected tab controls related panel using \`aria-controls\`.
   - Content panels use \`role="tabpanel"\`, referenced correctly via \`aria-labelledby\`.
2. **Keyboard Focus Management**:
   - Follows automatic activation patterns. Focusing an item using arrows activates the respective content panel instantly.
   - Non-selected tabs are removed from standard tab order (\`tabindex="-1"\`).
   - Selected tab is reachable via standard tabs (\`tabindex="0"\`).
   - Supports: \`Arrow Right|Down\` (Next), \`Arrow Left|Up\` (Previous), \`Home\` (First), and \`End\` (Last) keys.
3. **Dynamic Indication Slider**:
   - Generates responsive slide animations for underline styling without introducing bloating Javascript libraries.

## Code Testing

1. Open \`index.html\` in any modern browser.
2. Press \`Tab\` to focus the active tab.
3. Traverse tabs using your left and right arrow keys (or up and down if vertical orientation is chosen). Notice panels swap seamlessly.
4. Test on a screen reader to verify clean header-to-content region updates.
`;

  return { html, css, js, readme };
};
