import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import './CircuitTraces.css';

/*
 * PCB-style wiring behind every page: buses of parallel traces run in from
 * the screen edges, take a 45° bend and end in via pads, with small pulses
 * of "current" flowing along them. Drawn from the real viewport size so the
 * bends stay true on any screen, and kept near the edges so text stays clear.
 */

// side: which edge the bus enters from. at: position along that edge (0–1).
// n: traces in the bus. run: straight run before the bend (fraction of the
// screen depth). bend: +1/-1 which way it turns. diag: bend length (px).
// ends: how far each trace continues after the bend (px).
const BUSES = [
    { side: 'left', at: 0.14, n: 5, run: 0.05, bend: 1, diag: 60, ends: [220, 170, 260, 130, 200] },
    { side: 'left', at: 0.56, n: 4, run: 0.09, bend: -1, diag: 80, ends: [150, 230, 110, 190] },
    { side: 'left', at: 0.86, n: 3, run: 0.03, bend: 1, diag: 50, ends: [290, 240, 320] },
    { side: 'right', at: 0.2, n: 4, run: 0.07, bend: 1, diag: 70, ends: [200, 140, 250, 170] },
    { side: 'right', at: 0.64, n: 5, run: 0.04, bend: -1, diag: 90, ends: [170, 250, 130, 210, 150] },
    { side: 'top', at: 0.3, n: 3, run: 0.05, bend: -1, diag: 60, ends: [120, 170, 100] },
    { side: 'top', at: 0.8, n: 4, run: 0.04, bend: 1, diag: 70, ends: [140, 100, 180, 120] },
    { side: 'bottom', at: 0.2, n: 4, run: 0.06, bend: 1, diag: 60, ends: [160, 120, 200, 140] },
    { side: 'bottom', at: 0.72, n: 3, run: 0.08, bend: -1, diag: 80, ends: [140, 180, 110] },
];

// Cream, beige and champagne-gold traces, mixed within each bus
const TRACE_COLORS = ['#F4EFE4', '#E2CEAA', '#D8B774', '#C9A24E'];

// Small seeded random generator so the layout is identical on every visit
const seeded = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const buildTraces = (W, H) => {
    const random = seeded(2026);
    const scale = Math.min(Math.max(Math.min(W, H) / 900, 0.55), 1.15);
    const gap = 13 * scale;
    const offset = gap * Math.tan(Math.PI / 8); // keeps parallel traces evenly spaced through a 45° bend
    const traces = [];

    BUSES.forEach((bus, b) => {
        const horizontal = bus.side === 'left' || bus.side === 'right';
        const depth = horizontal ? W : H;
        const span = horizontal ? H : W;
        // Local frame: u runs inward from the edge, v runs along the edge
        const toXY = (u, v) => {
            switch (bus.side) {
                case 'left': return [u, v];
                case 'right': return [W - u, v];
                case 'top': return [v, u];
                default: return [v, H - u];
            }
        };
        const v0 = bus.at * span - ((bus.n - 1) * gap) / 2;
        const run = bus.run * depth;
        const diag = bus.diag * scale;

        for (let i = 0; i < bus.n; i++) {
            const shiftU = -bus.bend * i * offset;
            const v = v0 + i * gap;
            const vAfter = v + bus.bend * diag;
            const end = run + diag + bus.ends[i] * scale;
            const points = [
                toXY(-12, v),
                toXY(run + shiftU, v),
                toXY(run + diag + shiftU, vAfter),
                toXY(end + shiftU, vAfter),
            ];
            const d = points.map(([x, y], k) => `${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
            let length = 0;
            for (let k = 1; k < points.length; k++) {
                length += Math.hypot(points[k][0] - points[k - 1][0], points[k][1] - points[k - 1][1]);
            }
            const color = TRACE_COLORS[(b + i) % TRACE_COLORS.length];
            // About half the traces carry a pulse, at varied speeds
            const pulse = (b + i) % 2 === 0;
            const duration = (length / (70 + random() * 50)) / 0.72;
            traces.push({
                key: `${b}-${i}`,
                d,
                color,
                via: points[points.length - 1],
                length,
                pulse,
                duration,
                delay: -random() * duration,
            });
        }
    });
    return traces;
};

const useViewport = () => {
    const [size, setSize] = useState(() => ({ W: window.innerWidth, H: window.innerHeight }));
    useEffect(() => {
        let frame;
        const onResize = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                // Ignore small height changes from mobile toolbars showing and hiding
                setSize((prev) => (prev.W === window.innerWidth && Math.abs(prev.H - window.innerHeight) < 120
                    ? prev
                    : { W: window.innerWidth, H: window.innerHeight }));
            });
        };
        window.addEventListener('resize', onResize, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('resize', onResize);
        };
    }, []);
    return size;
};

const CircuitTraces = () => {
    const { W, H } = useViewport();
    const traces = useMemo(() => buildTraces(W, H), [W, H]);
    const pulseLength = 34;

    return createPortal(
        <div className="circuit-traces" aria-hidden="true">
            <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
                <g className="circuit-traces-lines">
                    {traces.map((t) => (
                        <path key={t.key} d={t.d} stroke={t.color} />
                    ))}
                </g>
                <g className="circuit-traces-vias">
                    {traces.map((t) => (
                        <circle
                            key={t.key}
                            cx={t.via[0]}
                            cy={t.via[1]}
                            r="3"
                            stroke={t.color}
                            className={t.pulse ? 'is-live' : undefined}
                            style={t.pulse ? { animationDuration: `${t.duration}s`, animationDelay: `${t.delay}s` } : undefined}
                        />
                    ))}
                </g>
                <g className="circuit-traces-pulses">
                    {traces.filter((t) => t.pulse).map((t) => {
                        const style = {
                            strokeDasharray: `${pulseLength} ${t.length + pulseLength}`,
                            '--from': `${pulseLength}px`,
                            '--to': `${-t.length}px`,
                            animationDuration: `${t.duration}s`,
                            animationDelay: `${t.delay}s`,
                        };
                        return (
                            <g key={t.key}>
                                <path d={t.d} className="circuit-pulse-glow" style={style} />
                                <path d={t.d} className="circuit-pulse" style={style} />
                            </g>
                        );
                    })}
                </g>
            </svg>
        </div>,
        document.body,
    );
};

export default CircuitTraces;
