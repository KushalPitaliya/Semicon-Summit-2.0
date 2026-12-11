import { useLayoutEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { editionFromPath, switchEditionPath } from '../lib/edition';
import './EditionToggle.css';

// Each page renders its own navbar, so remember the last edition shown and
// slide the pill from there instead of letting it jump on the new page.
let lastShown = null;

const OPTIONS = [
    { id: '2.0', label: '2.0', year: '26' },
    { id: '3.0', label: '3.0', year: '27' },
];

/**
 * Pill switch between the two summit editions. The cream pill slides to the
 * active side; each side is a real link to the same page in that edition.
 */
const EditionToggle = ({ onSwitch }) => {
    const { pathname } = useLocation();
    const active = editionFromPath(pathname);
    const pillRef = useRef(null);

    useLayoutEffect(() => {
        const previous = lastShown;
        lastShown = active;
        const pill = pillRef.current;
        if (!pill || !previous || previous === active) return;
        pill.style.transition = 'none';
        pill.style.transform = previous === '3.0' ? 'translateX(var(--et-w))' : 'translateX(0)';
        pill.getBoundingClientRect(); // commit the starting position
        pill.style.transition = '';
        pill.style.transform = '';
    }, [active]);

    return (
        <nav className="edition-toggle" data-active={active} aria-label="Summit edition">
            <span ref={pillRef} className="edition-toggle__pill" aria-hidden="true" />
            {OPTIONS.map((option) => {
                const isActive = option.id === active;
                return (
                    <Link
                        key={option.id}
                        to={switchEditionPath(pathname, option.id)}
                        className={`edition-toggle__option${isActive ? ' is-active' : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                        aria-label={`Semiconductor Summit ${option.label}`}
                        onClick={onSwitch}
                    >
                        <span className="edition-toggle__label">{option.label}</span>
                        <sup className="edition-toggle__year">&rsquo;{option.year}</sup>
                    </Link>
                );
            })}
        </nav>
    );
};

export default EditionToggle;
