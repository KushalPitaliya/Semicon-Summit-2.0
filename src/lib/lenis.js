import Lenis from 'lenis';

let lenis = null;

/**
 * Starts Lenis smooth scrolling once for the whole app.
 * Skipped when the user prefers reduced motion; native scrolling is used instead.
 */
export function initLenis() {
    if (lenis || typeof window === 'undefined') return lenis;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

    lenis = new Lenis({
        duration: 1.1,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,
        anchors: { offset: -100 },
        // Popups (event details, lightboxes, dashboard modals) scroll on their own.
        // Lenis pauses while a popup is open and would otherwise swallow the wheel,
        // leaving long details cut off with no way to scroll.
        prevent: (node) => !!node.closest?.(
            '[role="dialog"], [aria-modal="true"], .ev-modal-overlay, .modal-overlay, '
            + '.image-viewer-overlay, .lightbox-overlay, .gallery-lightbox',
        ),
    });

    const raf = (time) => {
        lenis?.raf(time);
        requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    // Pages lock scrolling for menus and modals by setting body overflow to hidden.
    // Pause Lenis at the same time so the page underneath stays still.
    const syncWithBodyLock = () => {
        if (!lenis) return;
        if (document.body.style.overflow === 'hidden') lenis.stop();
        else lenis.start();
    };
    new MutationObserver(syncWithBodyLock).observe(document.body, {
        attributes: true,
        attributeFilter: ['style'],
    });

    // Routes are lazy-loaded, so the page grows after Lenis first measures it.
    // Re-measure whenever the page height changes, or scrolling gets clamped.
    new ResizeObserver(() => lenis?.resize()).observe(document.body);

    return lenis;
}

export function getLenis() {
    return lenis;
}

/** Scrolls to a y position or element, using Lenis when it is running. */
export function scrollToTarget(target, { offset = 0, immediate = false } = {}) {
    if (lenis) {
        lenis.scrollTo(target, { offset, immediate });
        return;
    }
    const top = typeof target === 'number'
        ? target
        : target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
}
