import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'motion/react';
import ParticipantAvatar from './ParticipantAvatar';
import './AvatarGreeting.css';

const timeGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
};

const greetingsFor = (firstName) => [
    'Hi buddy! 👋',
    `${timeGreeting()}, ${firstName}!`,
    'Welcome back! ✨',
    'Ready to talk chips? 🔌',
    `Hey ${firstName}, good to see you!`,
    'Your summit, your way 🚀',
];

/**
 * The participant's avatar with a speech bubble above it that pops in and
 * cycles through friendly greetings. Tap the avatar for the next one.
 */
const AvatarGreeting = ({ variant, name = '', size = 112 }) => {
    const reduce = useReducedMotion();
    const firstName = (name.trim().split(/\s+/)[0] || 'there');
    const greetings = useMemo(() => greetingsFor(firstName), [firstName]);
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (reduce) return undefined;
        const timer = setInterval(() => setIndex(i => (i + 1) % greetings.length), 4800);
        return () => clearInterval(timer);
    }, [greetings.length, reduce]);

    return (
        <div className="avatar-greeting" style={{ '--ag-size': `${size}px` }}>
            <div className="avatar-greeting-bubble-slot" aria-live="polite">
                <AnimatePresence mode="wait" initial={!reduce}>
                    <Motion.p
                        key={index}
                        className="avatar-greeting-bubble"
                        initial={reduce ? false : { opacity: 0, scale: 0.6, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.85, y: -4 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 24, opacity: { duration: 0.15 } }}
                    >
                        {greetings[index]}
                    </Motion.p>
                </AnimatePresence>
            </div>
            <button
                type="button"
                className="avatar-greeting-face"
                onClick={() => setIndex(i => (i + 1) % greetings.length)}
                aria-label="Say hi again"
            >
                <ParticipantAvatar variant={variant} size={size} />
            </button>
        </div>
    );
};

export default AvatarGreeting;
