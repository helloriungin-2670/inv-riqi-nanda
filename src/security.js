/**
 * Clone-Safe Anti-Inspect & Anti-Copy Protection
 *
 * Designed for wedding invitation websites (Vite SPA).
 * Default: active (isSecured = true)
 * Override: set VITE_IS_SECURED=false to disable for frontend debugging.
 *
 * Principle: Zero performance & UX impact.
 */

// Helper: check if running in a local development environment
export function isLocalEnv() {
  if (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.DEV) {
    return true;
  }
  if (typeof window === "undefined" || !window.location) return false;
  const host = (window.location.hostname || "").toLowerCase();
  const protocol = window.location.protocol || "";
  return (
    protocol === "file:" ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "::1" ||
    host === "[::1]" ||
    host === "0.0.0.0" ||
    host.endsWith(".local")
  );
}

// 1. Centralized isSecured flag
// Semantics:
// - Local environment (localhost / 127.0.0.1 / ::1 / *.local / file: / DEV): false
// - Not set / undefined (production): true
// - "false" (exact string): false
// - Any other value / empty (production): true
const rawEnv =
  typeof import.meta !== "undefined" && import.meta.env
    ? import.meta.env.VITE_IS_SECURED
    : undefined;

export const isSecured = !isLocalEnv() && rawEnv !== "false";

// Helper: safe check for browser environment
export function isClientEnv() {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

// Helper: check if running inside an iframe (e.g. riungin.id catalog preview)
export function isInIframe() {
  if (!isClientEnv()) return false;
  try {
    return window.self !== window.top;
  } catch (e) {
    return true;
  }
}

// Helper: check if device is mobile or touch device
export function isMobileDevice() {
  if (!isClientEnv()) return false;
  const ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  const isTouch = typeof navigator !== "undefined" && typeof navigator.maxTouchPoints === "number" && navigator.maxTouchPoints > 1;
  return isMobileUA || (isTouch && window.innerWidth <= 1024);
}

// Helper: check if target element is editable (input, textarea, select, contenteditable)
export function isEditableElement(target) {
  if (!target || !(target instanceof Element)) return false;
  const tag = target.tagName.toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return true;
  if (target.isContentEditable) return true;
  let curr = target.parentElement;
  while (curr) {
    const pTag = curr.tagName.toLowerCase();
    if (pTag === "input" || pTag === "textarea" || pTag === "select") return true;
    if (curr.isContentEditable) return true;
    if (curr.getAttribute("contenteditable") === "true") return true;
    curr = curr.parentElement;
  }
  return false;
}

// Helper: check if element is explicitly permitted for contextmenu
// (e.g. forms, links, buttons, bank accounts, copyable addresses, interactive maps)
export function isPermittedForContextMenu(target) {
  if (!target || !(target instanceof Element)) return false;
  if (isEditableElement(target)) return true;
  return (
    target.closest(
      "a, button, form, [data-copyable], .copyable, [data-allow-context='true'], .leaflet-container, .gm-style, iframe"
    ) !== null
  );
}

// Action taken when inspection is detected
export function handleInspectionDetected() {
  try {
    document.documentElement.innerHTML = "";
  } catch (e) {
    // ignore
  }
  try {
    window.location.replace("about:blank");
  } catch (e) {
    window.location.href = "about:blank";
  }
}

// Layer 1: Desktop Top-Level Dimension Heuristic (!isInIframe() && !isMobileDevice())
export function checkDesktopDimensionHeuristic() {
  if (!isClientEnv()) return false;
  if (isInIframe() || isMobileDevice()) return false;

  const diffW = window.outerWidth - window.innerWidth;
  const diffH = window.outerHeight - window.innerHeight;

  // Exclude browser zoom where both width and height diffs exceed threshold simultaneously
  const isZoom = diffW > 160 && diffH > 240;
  if (isZoom) return false;

  return diffW > 160 || diffH > 240;
}

// Layer 2: Dynamic Debugger Timing Delta
// Uses new Function("debugger")() to prevent minifiers from removing literal debugger
export function checkDebuggerTimingDelta() {
  if (!isClientEnv()) return false;
  try {
    const start = performance.now();
    const dbg = new Function("debugger");
    dbg();
    const delta = performance.now() - start;
    return delta > 100;
  } catch (e) {
    return false;
  }
}

// Combined active inspection check
export function checkInspection() {
  if (!isSecured || !isClientEnv()) return false;

  if (checkDesktopDimensionHeuristic()) {
    handleInspectionDetected();
    return true;
  }

  if (checkDebuggerTimingDelta()) {
    handleInspectionDetected();
    return true;
  }

  return false;
}

// Keyboard shortcuts interception handler
export function handleKeyDown(event) {
  if (!isSecured) return;

  // Never block shortcuts on input/editable elements
  if (isEditableElement(event.target)) {
    return;
  }

  const key = event.key;
  const keyCode = event.keyCode || event.which;
  const isShift = event.shiftKey;
  const isAltOrOption = event.altKey;

  // 1. F12 (keyCode 123)
  if (key === "F12" || keyCode === 123) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }

  // 2. Windows/Linux: Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C
  //    macOS: Cmd+Option+I, Cmd+Option+J, Cmd+Option+C
  const isInspectKey =
    key === "I" || key === "i" || key === "J" || key === "j" || key === "C" || key === "c";
  if (isInspectKey) {
    if (event.ctrlKey && isShift) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (event.metaKey && isAltOrOption) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
  }

  // 3. Ctrl+U / Cmd+Option+U (View Source)
  if (key === "U" || key === "u") {
    if ((event.ctrlKey && !isShift && !isAltOrOption) || (event.metaKey && isAltOrOption)) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
  }
}

// Context menu protection handler
export function handleContextMenu(event) {
  if (!isSecured) return;

  // Allow context menu on interactive and copyable elements
  if (isPermittedForContextMenu(event.target)) {
    return;
  }

  // Prevent right-click on decorative presentation and images
  event.preventDefault();
}

// Drag start protection handler (prevent image dragging)
export function handleDragStart(event) {
  if (!isSecured) return;

  const target = event.target;
  if (
    target instanceof HTMLImageElement ||
    (target instanceof Element && target.tagName.toLowerCase() === "img")
  ) {
    if (!isPermittedForContextMenu(target)) {
      event.preventDefault();
    }
  }
}

// Early evaluation execution (runs as soon as client script is loaded, before render)
if (isClientEnv() && isSecured) {
  checkInspection();
}

/**
 * Initialize protection event listeners and intervals.
 * Safe for React StrictMode, route changes, SSR.
 * Returns cleanup function.
 */
export function initSecurity() {
  if (!isClientEnv() || !isSecured) {
    return () => {};
  }

  // Check immediately on mount
  checkInspection();

  // Attach event listeners
  window.addEventListener("keydown", handleKeyDown, true);
  document.addEventListener("contextmenu", handleContextMenu, true);
  document.addEventListener("dragstart", handleDragStart, true);

  // Resize listener for desktop dimension heuristic
  const handleResize = () => {
    checkInspection();
  };
  window.addEventListener("resize", handleResize, { passive: true });

  // Relaxed interval (1.5s) - 0% CPU consumption, 60fps animations unharmed
  const intervalId = window.setInterval(() => {
    checkInspection();
  }, 1500);

  // Return cleanup function
  return () => {
    window.removeEventListener("keydown", handleKeyDown, true);
    document.removeEventListener("contextmenu", handleContextMenu, true);
    document.removeEventListener("dragstart", handleDragStart, true);
    window.removeEventListener("resize", handleResize);
    window.clearInterval(intervalId);
  };
}

// Auto-initialize when imported
if (isClientEnv() && isSecured) {
  initSecurity();
}
