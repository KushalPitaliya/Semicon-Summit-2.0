import './SummitWordmark.css';

/**
 * Semiconductor Summit 3.0 wordmark, set as live text in Audiowide:
 * SEMICONDUCTOR in Buttercream, SUMMIT 3.0 in Daffodil Gold.
 *
 * variant: 'hero' | 'navbar' | 'footer' | 'login' | 'loader' — sets the size so it
 * fills the same space the old logo image did. `tagline` adds the strapline.
 * `as` lets the hero render it as the page's <h1>.
 */
const SummitWordmark = ({ variant = 'navbar', tagline = false, as = 'span', className = '' }) => {
    const Tag = as;
    return (
    <Tag
        className={`summit-wordmark summit-wordmark--${variant} ${className}`.trim()}
        role="img"
        aria-label="Semiconductor Summit 3.0"
    >
        <span className="summit-wordmark-top" aria-hidden="true">SEMICONDUCTOR</span>
        <span className="summit-wordmark-bottom" aria-hidden="true">SUMMIT 3.0</span>
        {tagline && (
            <span className="summit-wordmark-tag" aria-hidden="true">Architecting the future of semiconductor</span>
        )}
    </Tag>
    );
};

export default SummitWordmark;
