import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

let openDialogs = 0;
let savedBodyOverflow = '';
let savedRootInert = false;
let savedRootAriaHidden = null;

function getRoot() {
  return typeof document === 'undefined'
    ? null
    : document.getElementById('root');
}

function restoreBackground() {
  if (typeof document === 'undefined') return;
  document.body.style.overflow = savedBodyOverflow;
  const root = getRoot();
  if (root) {
    root.inert = savedRootInert;
    if (savedRootAriaHidden === null) {
      root.removeAttribute('aria-hidden');
    } else {
      root.setAttribute('aria-hidden', savedRootAriaHidden);
    }
  }
}

function isolateBackground() {
  if (typeof document === 'undefined') return;
  savedBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';

  const root = getRoot();
  if (root) {
    savedRootInert = Boolean(root.inert);
    savedRootAriaHidden = root.getAttribute('aria-hidden');
    root.inert = true;
    root.setAttribute('aria-hidden', 'true');
  }
}

function focusableNodes(container) {
  if (!container) return [];
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (element) => element.tabIndex >= 0 && element.getClientRects().length > 0
  );
}

/**
 * Accessibility wiring shared by the enquiry modal and cookie preferences:
 *
 * - Escape closes the dialog.
 * - Tab and Shift+Tab cycle inside the dialog.
 * - Focus moves into the dialog and returns to the trigger on close.
 * - Background scroll is locked and `#root` is inert while a dialog is open.
 *
 * @param {boolean} open
 * @param {() => void} onClose
 * @param {{ initialFocusSelector?: string }} [options]
 * @returns {import('react').MutableRefObject<HTMLElement | null>}
 */
export function useModalA11y(open, onClose, { initialFocusSelector } = {}) {
  const panelRef = useRef(null);
  const previouslyFocused = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open || typeof document === 'undefined') return undefined;

    const panel = panelRef.current;
    previouslyFocused.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    if (openDialogs === 0) {
      isolateBackground();
    }
    openDialogs += 1;

    const focusTimer = window.setTimeout(() => {
      const target = initialFocusSelector
        ? panel?.querySelector(initialFocusSelector)
        : focusableNodes(panel)[0];
      (target || panel)?.focus();
    }, 30);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current?.();
        return;
      }

      if (event.key !== 'Tab' || !panel) return;

      const nodes = focusableNodes(panel);
      if (nodes.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      const inside = panel.contains(active);

      if (event.shiftKey && (!inside || active === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (!inside || active === last)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);

      openDialogs = Math.max(0, openDialogs - 1);
      if (openDialogs === 0) {
        restoreBackground();
      }

      const previous = previouslyFocused.current;
      if (previous instanceof HTMLElement && previous.isConnected) {
        previous.focus();
      }
    };
  }, [open, initialFocusSelector]);

  return panelRef;
}
