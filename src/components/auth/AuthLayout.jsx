import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SummitLogo from '../SummitLogo';
import { useEdition } from '../../lib/edition';
import AuthArt from './AuthArt';
import './Auth.css';

// Types the quote out once, then leaves a blinking caret
const useTypedText = (text, speed = 42) => {
    const [count, setCount] = useState(() =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 0
    );
    useEffect(() => {
        if (count >= text.length) return undefined;
        const id = setTimeout(() => setCount((c) => c + 1), count === 0 ? 500 : speed);
        return () => clearTimeout(id);
    }, [count, text, speed]);
    return text.slice(0, count);
};

/**
 * Split-screen sign-in / sign-up layout: the form on the left, an EC-themed
 * illustration with a typed quote on the right (hidden on small screens).
 */
const AuthLayout = ({ title, subtitle, quote, children }) => {
    const edition = useEdition();
    const typed = useTypedText(quote);

    return (
        <div className="auth-page">
            <div className="auth-form-side">
                <div className="auth-form-inner">
                    <Link to={edition.to('/')} className="auth-logo" aria-label={`${edition.name} home`}>
                        <SummitLogo edition={edition.id} variant="login" />
                    </Link>
                    <h1 className="auth-title">{title}</h1>
                    <p className="auth-subtitle">{subtitle}</p>
                    {children}
                </div>
            </div>

            <aside className="auth-art-side" aria-hidden="true">
                <AuthArt />
                <div className="auth-quote">
                    <p>
                        <span className="auth-quote-mark">&ldquo;</span>
                        {typed}
                        <span className="auth-caret" />
                        <span className="auth-quote-mark">&rdquo;</span>
                    </p>
                    <span className="auth-quote-by">— {edition.name}</span>
                </div>
            </aside>
        </div>
    );
};

export default AuthLayout;
