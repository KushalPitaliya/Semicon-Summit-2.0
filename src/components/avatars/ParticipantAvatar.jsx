import { useId } from 'react';

/*
 * The participant avatar: a cool, suited-up figure in reflective sunglasses
 * on a dreamy neon background. One look per variant:
 *   male    — swept hair, suit, white shirt and tie
 *   female  — long hair, blazer, gold necklace and hoops
 *   neutral — short hair, suit with an open collar (for "Prefer not to say")
 */

const SKIN = '#F3C2A2';
const SKIN_SHADE = '#DFA383';
const INK = '#14121C';

const Backdrop = ({ ids }) => (
    <>
        <circle cx="60" cy="60" r="60" fill={`url(#${ids.bg})`} />
        <g filter={`url(#${ids.blur})`}>
            <ellipse cx="24" cy="30" rx="30" ry="15" fill="#5EEAD4" opacity="0.85" />
            <ellipse cx="96" cy="20" rx="26" ry="13" fill="#FFD166" opacity="0.75" />
            <ellipse cx="102" cy="74" rx="22" ry="20" fill="#22D3EE" opacity="0.55" />
            <ellipse cx="16" cy="84" rx="22" ry="18" fill="#F472B6" opacity="0.75" />
            <ellipse cx="62" cy="6" rx="30" ry="9" fill="#A78BFA" opacity="0.9" />
        </g>
        <g fill="none" stroke="#FFFFFF" strokeLinecap="round" opacity="0.28">
            <path d="M6 44 C18 36 28 50 40 42" strokeWidth="2" />
            <path d="M84 40 C94 32 104 44 116 36" strokeWidth="2" />
            <path d="M88 96 C96 90 104 98 112 92" strokeWidth="1.6" />
        </g>
    </>
);

const SuitBody = ({ tie, blazer = '#1F2544', lapel = '#2E3766', top = '#F7F5F2' }) => (
    <>
        <path d="M8 126 C10 97 33 84 60 84 C87 84 110 97 112 126Z" fill={blazer} />
        <path d="M48 84 L60 106 L72 84Z" fill={top} />
        <path d="M48 84 L60 106 L52 114 L37 93Z" fill={lapel} />
        <path d="M72 84 L60 106 L68 114 L83 93Z" fill={lapel} />
        {tie ? (
            <>
                <path d="M48.5 84 L56 89.5 L52 94Z" fill="#FFFFFF" />
                <path d="M71.5 84 L64 89.5 L68 94Z" fill="#FFFFFF" />
                <path d="M57 87 L63 87 L62 92 L58 92Z" fill={INK} />
                <path d="M58 92 L62 92 L64.5 112 L60 118 L55.5 112Z" fill={INK} />
            </>
        ) : null}
    </>
);

const Head = () => (
    <>
        <rect x="53" y="64" width="14" height="24" rx="6" fill={SKIN_SHADE} />
        <circle cx="39" cy="53" r="4.6" fill={SKIN_SHADE} />
        <circle cx="81" cy="53" r="4.6" fill={SKIN_SHADE} />
        <ellipse cx="60" cy="50" rx="21" ry="22.5" fill={SKIN} />
        <path d="M60.5 55.5 Q58.4 59.8 61.4 60.4" stroke={SKIN_SHADE} strokeWidth="1.7" fill="none" strokeLinecap="round" />
    </>
);

const Shades = ({ lens }) => (
    <g>
        <path d="M41.5 48 L37.5 50.5 M78.5 48 L82.5 50.5" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <rect x="41.5" y="44.5" width="16.5" height="11.5" rx="3.6" fill={`url(#${lens})`} stroke={INK} strokeWidth="2.4" />
        <rect x="62" y="44.5" width="16.5" height="11.5" rx="3.6" fill={`url(#${lens})`} stroke={INK} strokeWidth="2.4" />
        <path d="M58 48.5 Q60 47 62 48.5" stroke={INK} strokeWidth="2.2" fill="none" />
        <path d="M44.5 47.5 L49.5 47.5 M65 47.5 L70 47.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.75" />
    </g>
);

const ParticipantAvatar = ({ variant = 'neutral', size = 96, label, className = '' }) => {
    const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
    const ids = { clip: `pa-clip-${uid}`, bg: `pa-bg-${uid}`, blur: `pa-blur-${uid}`, lens: `pa-lens-${uid}` };
    const female = variant === 'female';
    const male = variant === 'male';

    return (
        <svg
            className={`participant-avatar ${className}`}
            width={size}
            height={size}
            viewBox="0 0 120 120"
            role={label ? 'img' : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
        >
            <defs>
                <clipPath id={ids.clip}><circle cx="60" cy="60" r="60" /></clipPath>
                <radialGradient id={ids.bg} cx="35%" cy="30%" r="80%">
                    <stop offset="0" stopColor="#FF8AD0" />
                    <stop offset="0.5" stopColor="#9B5DE5" />
                    <stop offset="1" stopColor="#3A1C71" />
                </radialGradient>
                <filter id={ids.blur} x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3.2" />
                </filter>
                <linearGradient id={ids.lens} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#FF5FA2" />
                    <stop offset="0.35" stopColor="#FFD166" />
                    <stop offset="0.65" stopColor="#5EEAD4" />
                    <stop offset="1" stopColor="#7C3AED" />
                </linearGradient>
            </defs>

            <g clipPath={`url(#${ids.clip})`}>
                <Backdrop ids={ids} />

                {/* Long hair sits behind the shoulders */}
                {female && <path d="M36 54 C33 32 46 22 60 22 C76 22 87 32 84 54 L88 98 C80 102 72 97 70 92 L50 92 C48 97 40 102 32 98Z" fill="#2B1810" />}

                {female
                    ? <SuitBody blazer="#2A1F4A" lapel="#3B2C68" />
                    : <SuitBody tie={male} />}

                {female && <>
                    <path d="M52 88 Q60 96.5 68 88" stroke="#F6CF4E" strokeWidth="1.4" fill="none" />
                    <circle cx="60" cy="95.2" r="2" fill="#F6CF4E" />
                </>}
                {variant === 'neutral' && <path d="M53 86 L60 98 L67 86" stroke="#D8D4CE" strokeWidth="1.4" fill="none" />}

                <Head />

                {/* Brows: a cool, slightly serious look */}
                {female ? <>
                    <path d="M45 41 Q50 38.6 55 41.2" stroke="#2B1810" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                    <path d="M65 41.2 Q70 38.6 75 41" stroke="#2B1810" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                </> : <>
                    <path d="M45 40 L55 43" stroke="#3B2416" strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M75 40 L65 43" stroke="#3B2416" strokeWidth="2.4" strokeLinecap="round" />
                </>}

                {/* Mouth */}
                {female
                    ? <path d="M55.5 64.8 Q60 67.2 64.5 64.8" stroke="#C2415D" strokeWidth="2.3" fill="none" strokeLinecap="round" />
                    : <path d="M55 65.2 Q60 63.4 65 65.2" stroke="#7A2E22" strokeWidth="2" fill="none" strokeLinecap="round" />}

                {/* Hair */}
                {male && <>
                    <path d="M38 50 C36 32 48 24 62 24 C76 24 85 33 83 48 C80 40 74 36 66 35 C60 39 50 40 42 44 C40 46 39 48 38 50Z" fill="#5A3A22" />
                    <path d="M49 32 C55 23 71 22 77 30 C69 29 61 31 55 37Z" fill="#6B472B" />
                </>}
                {female && <path d="M39 50 C38 33 49 26 61 26 C73 26 82 34 81 50 C78 41 71 35 62 34 C57 40 48 45 39 50Z" fill="#2B1810" />}
                {variant === 'neutral' && <path d="M39 48 C38 31 49 25 60 25 C72 25 82 31 81 48 C77 42 73 39 68 40 C65 36 60 38 57 36 C53 39 48 37 45 41 C42 42 40 45 39 48Z" fill="#3E2A1E" />}

                {female && <>
                    <circle cx="39" cy="60.5" r="2.8" stroke="#F6CF4E" strokeWidth="1.4" fill="none" />
                    <circle cx="81" cy="60.5" r="2.8" stroke="#F6CF4E" strokeWidth="1.4" fill="none" />
                </>}

                <Shades lens={ids.lens} />
            </g>
        </svg>
    );
};

export default ParticipantAvatar;
