import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './ChipCursor.css';

// A QFP-style package: an outlined body with notched corners, a solid die
// inside, and six leads per side. Each lead has a wide shoulder at the body
// and a narrow tip. Coordinates are in a 40×40 box centred on 20,20.
const LEADS = [12, 15.2, 18.4, 21.6, 24.8, 28];
const BODY = 9; // body edge (from 9 to 31)
const NOTCH = 2.4; // radius of the concave corner notches
const B0 = BODY;
const B1 = 40 - BODY;

// Body outline with concave quarter-circle notches at each corner
const BODY_PATH = [
    `M ${B0 + NOTCH} ${B0}`,
    `H ${B1 - NOTCH} A ${NOTCH} ${NOTCH} 0 0 0 ${B1} ${B0 + NOTCH}`,
    `V ${B1 - NOTCH} A ${NOTCH} ${NOTCH} 0 0 0 ${B1 - NOTCH} ${B1}`,
    `H ${B0 + NOTCH} A ${NOTCH} ${NOTCH} 0 0 0 ${B0} ${B1 - NOTCH}`,
    `V ${B0 + NOTCH} A ${NOTCH} ${NOTCH} 0 0 0 ${B0 + NOTCH} ${B0} Z`,
].join(' ');

const ChipShape = () => (
    <svg className="chip-cursor-svg" viewBox="0 0 40 40" aria-hidden="true">
        <defs>
            <linearGradient id="chip-cursor-gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="40" y2="40">
                <stop offset="0" stopColor="#F6E6BC" />
                <stop offset="0.5" stopColor="#DFC285" />
                <stop offset="1" stopColor="#B8955A" />
            </linearGradient>
        </defs>
        <g fill="url(#chip-cursor-gold)">
            {[0, 90, 180, 270].map((angle) => (
                <g key={angle} transform={`rotate(${angle} 20 20)`}>
                    {LEADS.map((x) => (
                        <g key={x}>
                            {/* shoulder */}
                            <rect x={x - 0.8} y={BODY - 2.6} width="1.6" height="2.8" />
                            {/* tip */}
                            <rect x={x - 0.42} y={BODY - 5.6} width="0.84" height="3.2" />
                        </g>
                    ))}
                </g>
            ))}
            <path d={BODY_PATH} fill="none" stroke="url(#chip-cursor-gold)" strokeWidth="1.5" strokeLinejoin="round" />
            <rect x="13" y="13" width="14" height="14" rx="2" />
        </g>
    </svg>
);

/**
 * Champagne-gold chip cursor with a soft blink.
 * Only on devices with a real mouse; touch screens never see it.
 * Native cursors still show where they carry meaning (text fields, zoom, not-allowed).
 */
const ChipCursor = () => {
    const rootRef = useRef(null);

    useEffect(() => {
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
        if (!finePointer.matches) return;

        const root = rootRef.current;
        const html = document.documentElement;
        html.classList.add('chip-cursor-on');

        let lastTarget = null;

        const updateState = (target) => {
            if (!(target instanceof Element)) return;
            lastTarget = target;
            const cursor = getComputedStyle(target).cursor;
            // `none` = plain area, `url(...)` = clickable (see semiconductor-theme.css);
            // anything else is a meaningful native cursor, so step aside for it.
            const isChip = cursor === 'none' || cursor.startsWith('url');
            root.classList.toggle('is-hidden', !isChip);
            root.classList.toggle('is-hover', cursor.startsWith('url'));
        };

        const onMove = (e) => {
            root.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
            root.classList.add('is-visible');
            if (e.target !== lastTarget) updateState(e.target);
        };
        const onDown = () => root.classList.add('is-pressed');
        const onUp = () => root.classList.remove('is-pressed');
        const onLeave = (e) => {
            if (!e.relatedTarget) root.classList.remove('is-visible');
        };

        window.addEventListener('pointermove', onMove, { passive: true });
        window.addEventListener('pointerdown', onDown, { passive: true });
        window.addEventListener('pointerup', onUp, { passive: true });
        document.addEventListener('pointerout', onLeave, { passive: true });

        return () => {
            html.classList.remove('chip-cursor-on');
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerdown', onDown);
            window.removeEventListener('pointerup', onUp);
            document.removeEventListener('pointerout', onLeave);
        };
    }, []);

    // Rendered at the top of <body>, above every layer (menus, popups), so it
    // never disappears behind something that opens over the page
    return createPortal(
        <div ref={rootRef} className="chip-cursor" aria-hidden="true">
            <div className="chip-cursor-inner">
                <div className="chip-cursor-glow" />
                <ChipShape />
            </div>
        </div>,
        document.body,
    );
};

export default ChipCursor;
