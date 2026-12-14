import { createBeforeAfterSlider } from './BeforeAfterSlider.js';

const PRESETS = [
  { label: 'Before', split: 100 },
  { label: '25%', split: 25 },
  { label: '50%', split: 50 },
  { label: '75%', split: 75 },
  { label: 'After', split: 0 }
];

/**
 * Mounts the full Before & After renovation comparison section.
 *
 * @param {HTMLElement} root
 * @param {import('../data/renovationProjects.js').RenovationProject[]} projects
 * @param {{ eyebrow?: string, headingHtml?: string, lead?: string }} [copy]
 */
export function mountBeforeAfterSection(root, projects, copy = {}) {
  if (!projects?.length) return null;

  let activeIndex = 0;
  const initialProject = projects[0];

  root.innerHTML = `
    <section class="aa-ba" aria-labelledby="aa-ba-title">
      <div class="aa-ba-container">
        <header class="aa-ba-header">
          <div>
            <p class="aa-ba-eyebrow">${copy.eyebrow ?? 'Selected Transformations • India'}</p>
            <h2 class="aa-ba-heading" id="aa-ba-title">
              ${copy.headingHtml ?? 'Before &amp; After, <em>Framed in Craft</em>'}
            </h2>
          </div>
          <p class="aa-ba-lead">
            ${
              copy.lead ??
              'Slide across our residential and boutique commercial renovations across Delhi NCR, Mumbai, and Bengaluru—pairing Burma teakwood, honed terrazzo, and aged brass with quiet architectural restraint.'
            }
          </p>
        </header>

        <div class="aa-ba-tabs-wrap">
          <div class="aa-ba-tabs" role="tablist" aria-label="Renovation projects">
            ${projects
              .map(
                (project, idx) => `
                  <button
                    type="button"
                    class="aa-ba-tab"
                    role="tab"
                    id="aa-tab-${project.id}"
                    aria-selected="${idx === 0 ? 'true' : 'false'}"
                    data-index="${idx}"
                  >
                    <span>${project.tabLabel}</span>
                    <span class="aa-ba-tab-city">${project.cityBadge}</span>
                  </button>
                `
              )
              .join('')}
          </div>
        </div>

        <article class="aa-ba-card" aria-live="polite">
          <div class="aa-ba-slider-mount"></div>

          <div class="aa-ba-controls">
            <div class="aa-ba-presets" role="group" aria-label="Comparison split presets">
              ${PRESETS.map(
                (preset) => `
                  <button
                    type="button"
                    class="aa-ba-preset-btn"
                    data-split="${preset.split}"
                    aria-pressed="false"
                  >
                    ${preset.label}
                  </button>
                `
              ).join('')}
            </div>

            <div class="aa-ba-status">
              <span class="aa-ba-hint">Drag divider or use &larr; &rarr; keys</span>
              <span class="aa-ba-readout" data-readout>50% Split</span>
            </div>
          </div>

          <div class="aa-ba-details" data-details></div>
        </article>
      </div>
    </section>
  `;

  const sliderMount = root.querySelector('.aa-ba-slider-mount');
  const tabButtons = Array.from(root.querySelectorAll('.aa-ba-tab'));
  const presetButtons = Array.from(root.querySelectorAll('.aa-ba-preset-btn'));
  const readoutEl = root.querySelector('[data-readout]');
  const detailsEl = root.querySelector('[data-details]');

  function syncControls(split) {
    const rounded = Math.round(split);

    if (rounded <= 2) {
      readoutEl.textContent = '100% After';
    } else if (rounded >= 98) {
      readoutEl.textContent = '100% Before';
    } else {
      readoutEl.textContent = `${rounded}% / ${100 - rounded}% Split`;
    }

    presetButtons.forEach((btn) => {
      const target = Number(btn.dataset.split);
      const isMatch = Math.abs(split - target) <= 2;
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
  }

  function renderDetails(project) {
    detailsEl.innerHTML = `
      <div>
        <div class="aa-ba-meta-top">
          <span class="aa-ba-pill aa-ba-pill--scope">${project.scope}</span>
          <span class="aa-ba-pill">${project.area}</span>
        </div>
        <h3 class="aa-ba-project-title">${project.title}</h3>
        <p class="aa-ba-location">${project.location}</p>
        <p class="aa-ba-materials-label">Material Palette</p>
        <ul class="aa-ba-materials">
          ${project.materials.map((mat) => `<li class="aa-ba-material">${mat}</li>`).join('')}
        </ul>
      </div>

      <div class="aa-ba-notes">
        <div class="aa-ba-note aa-ba-note--before">
          <p class="aa-ba-note-label">Before</p>
          <p class="aa-ba-note-text">${project.beforeNote}</p>
        </div>
        <div class="aa-ba-note aa-ba-note--after">
          <p class="aa-ba-note-label">After</p>
          <p class="aa-ba-note-text">${project.afterNote}</p>
        </div>
      </div>
    `;
  }

  const slider = createBeforeAfterSlider(sliderMount, {
    beforeImage: initialProject.beforeImage,
    afterImage: initialProject.afterImage,
    beforeAlt: initialProject.beforeAlt,
    afterAlt: initialProject.afterAlt,
    initialSplit: initialProject.defaultSplit ?? 50,
    onChange: syncControls
  });

  renderDetails(initialProject);
  syncControls(initialProject.defaultSplit ?? 50);

  function selectProject(index) {
    if (index === activeIndex || index < 0 || index >= projects.length) return;
    activeIndex = index;
    const project = projects[index];

    tabButtons.forEach((btn, idx) => {
      btn.setAttribute('aria-selected', idx === index ? 'true' : 'false');
    });

    slider.setImages({
      beforeImage: project.beforeImage,
      afterImage: project.afterImage,
      beforeAlt: project.beforeAlt,
      afterAlt: project.afterAlt
    });

    slider.setSplit(project.defaultSplit ?? 50, { animate: true });
    renderDetails(project);
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectProject(Number(btn.dataset.index));
    });
  });

  presetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      slider.setSplit(Number(btn.dataset.split), { animate: true });
    });
  });

  return {
    selectProject,
    destroy() {
      slider.destroy();
    }
  };
}
