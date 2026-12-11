import SummitWordmark from './SummitWordmark';
import './SummitLogo.css';

/**
 * The summit logo for the current edition.
 * 2.0 keeps last year's original logo image (with its own tagline);
 * 3.0 uses the live-text Audiowide wordmark.
 *
 * variant: 'hero' | 'navbar' | 'footer' | 'login'
 */
const SummitLogo = ({ edition = '2.0', variant = 'navbar', tagline = false, as, className = '' }) => {
    if (edition === '3.0') {
        return <SummitWordmark variant={variant} tagline={tagline} as={as} className={className} />;
    }
    const img = (
        <img
            src="/images/Logo/Logo of SS.png"
            alt="Semiconductor Summit 2.0"
            className={`summit-logo-img summit-logo-img--${variant} ${className}`.trim()}
            draggable={false}
        />
    );
    // The hero logo is the page's main heading
    return as === 'h1' ? <h1 className="summit-logo-h1">{img}</h1> : img;
};

export default SummitLogo;
