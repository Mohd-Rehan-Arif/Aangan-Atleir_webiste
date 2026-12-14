/**
 * Standalone, accessible Before/After comparison slider.
 * Supports mouse/pen/touch pointer drag, click-to-jump, and keyboard arrows.
 */

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * @param {HTMLElement} container
 * @param {{
 *   beforeImage: string,
 *   afterImage: string,
 *   beforeAlt?: string,
 *   afterAlt?: string,
 *   initialSplit?: number,
 *   onChange?: (split: number) => void
 * }} options
 */
export function createBeforeAfterSlider(container, options) {
  let currentSplit = clamp(options.initialSplit ?? 50, 0, 100);
  let isDragging = false;
  let rafId = null;
  let animTimer = null;

  container.innerHTML = `
    <div
      class="aa-ba-stage"
      role="slider"
      tabindex="0"
      aria-label="Before and after renovation comparison slider"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow="${Math.round(currentSplit)}"
      style="--split: ${currentSplit}%"
    >
      <div class="aa-ba-layer aa-ba-layer--after">
        <img
          class="aa-ba-img aa-ba-img--after"
          src="${options.afterImage}"
          alt="${options.afterAlt ?? 'After renovation'}"
          decoding="async"
          draggable="false"
        />
      </div>

      <div class="aa-ba-layer aa-ba-layer--before">
        <img
          class="aa-ba-img aa-ba-img--before"
          src="${options.beforeImage}"
          alt="${options.beforeAlt ?? 'Before renovation'}"
          decoding="async"
          draggable="false"
        />
      </div>

      <span class="aa-ba-badge aa-ba-badge--before" aria-hidden="true">
        <span class="aa-ba-badge-dot"></span>Before
      </span>
      <span class="aa-ba-badge aa-ba-badge--after" aria-hidden="true">
        <span class="aa-ba-badge-dot"></span>After
      </span>

      <div class="aa-ba-divider" aria-hidden="true">
        <div class="aa-ba-handle">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <polyline points="9 18 3 12 9 6"></polyline>
            <polyline points="15 6 21 12 15 18"></polyline>
          </svg>
        </div>
      </div>
    </div>
  `;

  const stage = container.querySelector('.aa-ba-stage');
  const beforeImg = container.querySelector('.aa-ba-img--before');
  const afterImg = container.querySelector('.aa-ba-img--after');
  const beforeBadge = container.querySelector('.aa-ba-badge--before');
  const afterBadge = container.querySelector('.aa-ba-badge--after');

  function updateAria(split) {
    const rounded = Math.round(split);
    stage.setAttribute('aria-valuenow', String(rounded));
    if (rounded <= 2) {
      stage.setAttribute('aria-valuetext', 'Showing full After renovation');
    } else if (rounded >= 98) {
      stage.setAttribute('aria-valuetext', 'Showing full Before state');
    } else {
      stage.setAttribute(
        'aria-valuetext',
        `${rounded}% Before, ${100 - rounded}% After`
      );
    }
  }

  function applySplit(split, { animate = false } = {}) {
    currentSplit = clamp(split, 0, 100);

    if (animate) {
      stage.classList.add('aa-ba-stage--animating');
      clearTimeout(animTimer);
      animTimer = setTimeout(() => {
        stage.classList.remove('aa-ba-stage--animating');
      }, 450);
    } else {
      stage.classList.remove('aa-ba-stage--animating');
    }

    stage.style.setProperty('--split', `${currentSplit.toFixed(2)}%`);
    beforeBadge.classList.toggle('is-faded', currentSplit < 20);
    afterBadge.classList.toggle('is-faded', currentSplit > 80);

    updateAria(currentSplit);
    options.onChange?.(currentSplit);
  }

  function clientXToSplit(clientX) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return currentSplit;
    return clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
  }

  function onPointerDown(event) {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    isDragging = true;
    stage.classList.add('is-dragging');
    stage.classList.remove('aa-ba-stage--animating');
    stage.setPointerCapture?.(event.pointerId);
    applySplit(clientXToSplit(event.clientX), { animate: false });
  }

  function onPointerMove(event) {
    if (!isDragging) return;
    const x = event.clientX;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      applySplit(clientXToSplit(x), { animate: false });
    });
  }

  function onPointerUp(event) {
    if (!isDragging) return;
    isDragging = false;
    stage.classList.remove('is-dragging');
    if (stage.hasPointerCapture?.(event.pointerId)) {
      stage.releasePointerCapture(event.pointerId);
    }
  }

  function onKeyDown(event) {
    const step = event.shiftKey ? 10 : 2;
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        applySplit(currentSplit - step, { animate: true });
        break;
      case 'ArrowRight':
        event.preventDefault();
        applySplit(currentSplit + step, { animate: true });
        break;
      case 'Home':
        event.preventDefault();
        applySplit(0, { animate: true });
        break;
      case 'End':
        event.preventDefault();
        applySplit(100, { animate: true });
        break;
      default:
        break;
    }
  }

  stage.addEventListener('pointerdown', onPointerDown);
  stage.addEventListener('pointermove', onPointerMove);
  stage.addEventListener('pointerup', onPointerUp);
  stage.addEventListener('pointercancel', onPointerUp);
  stage.addEventListener('keydown', onKeyDown);

  applySplit(currentSplit, { animate: false });

  return {
    setSplit(split, opts = { animate: true }) {
      applySplit(split, opts);
    },
    getSplit() {
      return currentSplit;
    },
    setImages({ beforeImage, afterImage, beforeAlt, afterAlt }) {
      stage.classList.add('aa-ba-stage--switching');
      beforeImg.src = beforeImage;
      afterImg.src = afterImage;
      if (beforeAlt) beforeImg.alt = beforeAlt;
      if (afterAlt) afterImg.alt = afterAlt;
      requestAnimationFrame(() => {
        setTimeout(() => stage.classList.remove('aa-ba-stage--switching'), 160);
      });
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(animTimer);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', onPointerUp);
      stage.removeEventListener('pointercancel', onPointerUp);
      stage.removeEventListener('keydown', onKeyDown);
    }
  };
}
