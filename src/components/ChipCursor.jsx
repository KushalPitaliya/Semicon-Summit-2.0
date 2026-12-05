import { useEffect, useRef } from 'react';
import './ChipCursor.css';

// Pins per side: [position along the edge, length]. Outer pins are short,
// inner pins long, each ending in a round pad — like a classic IC icon.
const PINS = [[14.4, 4.2], [18.1, 7.2], [21.9, 7.2], [25.6, 4.2]];

const ChipShape = () => (
    <svg className="chip-cursor-svg" viewBox="0 0 40 40" aria-hidden="true">
        <defs>
            <linearGradient id="chip-cursor-gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="40" y2="40">
                <stop offset="0" stopColor="#F6E6BC" />
                <stop offset="0.5" stopColor="#DFC285" />
                <stop offset="1" stopColor="#B8955A" />
            </linearGradient>
        </defs>
        <g fill="url(#chip-cursor-gold)" stroke="url(#chip-cursor-gold)">
            {[0, 90, 180, 270].map((angle) => (
                <g key={angle} transform={`rotate(${angle} 20 20)`}>
                    {PINS.map(([x, len]) => (
                        <g key={x}>
                            <line x1={x} y1="11" x2={x} y2={11 - len} strokeWidth="1.3" strokeLinecap="round" />
                            <circle cx={x} cy={11 - len} r="1.35" stroke="none" />
                        </g>
                    ))}
                </g>
            ))}
            <rect x="11" y="11" width="18" height="18" rx="4.5" stroke="none" />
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

    return (
        <div ref={rootRef} className="chip-cursor" aria-hidden="true">
            <div className="chip-cursor-inner">
                <div className="chip-cursor-glow" />
                <ChipShape />
            </div>
        </div>
    );
};

export default ChipCursor;
