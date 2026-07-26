/* ============================================================
   TOAST NOTIFICATION SYSTEM
   Info/Success/Warning/Error with enter/exit animations
   ============================================================ */

export function showToast(type, title, message, duration = 5000) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = {
    info:    'ℹ️',
    success: '✅',
    warning: '⚠️',
    error:   '🚨',
  };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', 'status');
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
    <button class="toast-close" aria-label="Dismiss notification">✕</button>
  `;

  container.appendChild(toast);

  // Close button
  toast.querySelector('.toast-close').addEventListener('click', () => dismissToast(toast));

  // Auto-dismiss
  setTimeout(() => dismissToast(toast), duration);
}

function dismissToast(toast) {
  if (!toast || toast.classList.contains('toast-exiting')) return;
  toast.classList.add('toast-exiting');
  setTimeout(() => toast.remove(), 300);
}

/* ============================================================
   MODAL SYSTEM
   ============================================================ */
export function showModal(content) {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;

  overlay.innerHTML = '';
  if (typeof content === 'string') {
    overlay.innerHTML = content;
  } else {
    overlay.appendChild(content);
  }

  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');

  // Close on backdrop click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  // Focus first interactive element
  requestAnimationFrame(() => {
    const focusable = overlay.querySelector('button, [href], input, select, textarea');
    if (focusable) focusable.focus();
  });
}

export function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  setTimeout(() => { overlay.innerHTML = ''; }, 300);
}
