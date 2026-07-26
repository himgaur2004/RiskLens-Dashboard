/* ============================================================
   LOTTIE ANIMATION LOADER
   Loading states, transitions, and empty states
   ============================================================ */

// Inline animation data (no external JSON needed)
const LOADING_ANIMATION_DATA = {
  v: "5.7.1", fr: 60, ip: 0, op: 120, w: 200, h: 200,
  layers: [{
    ty: 4, nm: "ring1", sr: 1, ks: {
      r: { a: 1, k: [{ t: 0, s: [0] }, { t: 120, s: [360] }] },
      p: { a: 0, k: [100, 100] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, o: { a: 0, k: [100] }
    },
    shapes: [{
      ty: "el", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [80, 80] }
    }, {
      ty: "st", c: { a: 0, k: [0.231, 0.510, 0.965, 1] }, o: { a: 0, k: [100] }, w: { a: 0, k: 4 },
      d: [{ n: "d", nm: "dash", v: { a: 0, k: [60] } }, { n: "g", nm: "gap", v: { a: 0, k: [140] } }, { n: "o", nm: "offset", v: { a: 1, k: [{ t: 0, s: [0] }, { t: 120, s: [200] }] } }]
    }],
    ip: 0, op: 120
  }, {
    ty: 4, nm: "ring2", sr: 1, ks: {
      r: { a: 1, k: [{ t: 0, s: [0] }, { t: 120, s: [-360] }] },
      p: { a: 0, k: [100, 100] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, o: { a: 0, k: [40] }
    },
    shapes: [{
      ty: "el", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [120, 120] }
    }, {
      ty: "st", c: { a: 0, k: [0.373, 0.647, 0.980, 1] }, o: { a: 0, k: [60] }, w: { a: 0, k: 2 },
      d: [{ n: "d", nm: "dash", v: { a: 0, k: [40] } }, { n: "g", nm: "gap", v: { a: 0, k: [100] } }, { n: "o", nm: "offset", v: { a: 1, k: [{ t: 0, s: [0] }, { t: 120, s: [-150] }] } }]
    }],
    ip: 0, op: 120
  }]
};

const PULSE_ANIMATION_DATA = {
  v: "5.7.1", fr: 30, ip: 0, op: 60, w: 100, h: 100,
  layers: [{
    ty: 4, nm: "pulse", sr: 1, ks: {
      p: { a: 0, k: [50, 50] }, a: { a: 0, k: [0, 0] },
      s: { a: 1, k: [{ t: 0, s: [40, 40] }, { t: 30, s: [100, 100] }, { t: 60, s: [40, 40] }] },
      o: { a: 1, k: [{ t: 0, s: [100] }, { t: 30, s: [30] }, { t: 60, s: [100] }] }
    },
    shapes: [{
      ty: "el", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [60, 60] }
    }, {
      ty: "fl", c: { a: 0, k: [0.231, 0.510, 0.965, 1] }, o: { a: 0, k: [50] }
    }],
    ip: 0, op: 60
  }]
};

let loadingInstance = null;

export function initLottieLoader() {
  if (typeof lottie === 'undefined') return;

  const container = document.getElementById('lottie-loader');
  if (!container) return;

  loadingInstance = lottie.loadAnimation({
    container,
    renderer: 'svg',
    loop: true,
    autoplay: false,
    animationData: LOADING_ANIMATION_DATA,
  });
}

export function showLoadingOverlay(text = 'Analyzing risk data...') {
  const overlay = document.getElementById('loading-overlay');
  const textEl = overlay?.querySelector('.loading-text');
  if (!overlay) return;

  if (textEl) textEl.textContent = text;
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
  loadingInstance?.play();
}

export function hideLoadingOverlay() {
  const overlay = document.getElementById('loading-overlay');
  if (!overlay) return;

  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  loadingInstance?.stop();
}

export function createInlineLoader(size = 48, text = '') {
  const wrapper = document.createElement('div');
  wrapper.className = 'inline-lottie-loader';
  wrapper.innerHTML = `
    <div class="inline-lottie-anim" style="width:${size}px;height:${size}px;"></div>
    ${text ? `<span class="inline-lottie-text">${text}</span>` : ''}
  `;

  if (typeof lottie !== 'undefined') {
    requestAnimationFrame(() => {
      const animContainer = wrapper.querySelector('.inline-lottie-anim');
      if (animContainer) {
        lottie.loadAnimation({
          container: animContainer,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          animationData: PULSE_ANIMATION_DATA,
        });
      }
    });
  }

  return wrapper;
}

export function createSkeletonWithLottie(rows = 4) {
  return `
    <div class="skeleton-lottie-container">
      ${Array.from({ length: rows }, (_, i) => `
        <div class="skeleton-row" style="animation-delay: ${i * 0.1}s">
          <div class="skeleton skeleton-text" style="width: ${60 + Math.random() * 30}%"></div>
          <div class="skeleton skeleton-text" style="width: ${40 + Math.random() * 20}%"></div>
        </div>
      `).join('')}
    </div>
  `;
}
