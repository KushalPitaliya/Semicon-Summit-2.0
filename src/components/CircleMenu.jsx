/*
 * Circle menu — adapted from the 21st.dev "circle-menu" component (TypeScript +
 * Tailwind + framer-motion) to this site's plain React + CSS + motion setup.
 *
 * Opens as a full-screen layer with the site's pages arranged on a ring around
 * a centre close button. Items spring out from the centre one after another and
 * fold back in with a spin when the menu closes. Labels are always visible so
 * it works on touch screens, where there is no hover.
 */
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import './CircleMenu.css';

const OPEN_STAGGER = 0.025;
const CLOSE_STAGGER = 0.03;

// Item positions on the ring, starting at the top and going clockwise
const pointOnCircle = (i, n, r) => {
    const theta = (2 * Math.PI * i) / n - Math.PI / 2;
    return { x: r * Math.cos(theta), y: r * Math.sin(theta) };
};

const ringSize = () => Math.round(Math.min(320, window.innerWidth * 0.8, window.innerHeight * 0.62));

/**
 * phase: 'opening' (mounted, items still at the centre) | 'open' | 'closing'
 * items: [{ label, icon, to, active }]
 * closeMs: how long the fold-away animation runs
 */
const CircleMenu = ({ phase, items, onClose, onNavigate, closeMs = 520 }) => {
    const reduce = useReducedMotion();
    const [size] = useState(ringSize);
    const closeRef = useRef(null);
    const open = phase === 'open';
    const closing = phase === 'closing';
    const radius = size / 2;

    // Focus the close button when the menu appears; Escape closes it
    useEffect(() => {
        closeRef.current?.focus({ preventScroll: true });
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [onClose]);

    return createPortal(
        <div
            className={`circle-menu-layer${open ? ' is-open' : ''}${closing ? ' is-closing' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            data-lenis-prevent
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div className="circle-menu" style={{ width: size, height: size }}>
                {/* Ring of items: spins and blurs slightly while folding away */}
                <Motion.div
                    className="circle-menu-ring"
                    initial={false}
                    animate={closing && !reduce ? { rotate: -200, filter: 'blur(1px)' } : { rotate: 0, filter: 'blur(0px)' }}
                    transition={closing ? { duration: closeMs / 1000, ease: 'easeIn' } : { duration: 0 }}
                >
                    {items.map((item, index) => {
                        const { x, y } = pointOnCircle(index, items.length, radius);
                        return (
                            <Motion.div
                                key={item.label}
                                className="circle-menu-slot"
                                initial={{ x: 0, y: 0, opacity: 0, scale: 0.6 }}
                                animate={open ? { x, y, opacity: 1, scale: 1 } : { x: 0, y: 0, opacity: 0, scale: 0.6 }}
                                transition={reduce ? { duration: 0 } : {
                                    delay: open ? index * OPEN_STAGGER : index * CLOSE_STAGGER,
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 26,
                                }}
                            >
                                <Link
                                    to={item.to}
                                    className={`circle-menu-item${item.active ? ' is-active' : ''}`}
                                    aria-current={item.active ? 'page' : undefined}
                                    tabIndex={open ? 0 : -1}
                                    onClick={onNavigate}
                                >
                                    <span className="circle-menu-icon">{item.icon}</span>
                                    <span className="circle-menu-label">{item.label}</span>
                                </Link>
                            </Motion.div>
                        );
                    })}
                </Motion.div>

                {/* Centre button closes the menu */}
                <Motion.button
                    ref={closeRef}
                    type="button"
                    className="circle-menu-trigger"
                    aria-label="Close menu"
                    onClick={onClose}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={closing ? { scale: 0.7, opacity: 0 } : { scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 24, delay: closing ? 0.2 : 0 }}
                >
                    <AnimatePresence mode="popLayout">
                        <Motion.span
                            key="close"
                            initial={{ opacity: 0, filter: 'blur(8px)' }}
                            animate={{ opacity: 1, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, filter: 'blur(8px)' }}
                            transition={{ duration: 0.2 }}
                            className="circle-menu-trigger-icon"
                        >
                            <X size={22} />
                        </Motion.span>
                    </AnimatePresence>
                </Motion.button>
            </div>
        </div>,
        document.body,
    );
};

export default CircleMenu;
