import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Youtube, Facebook } from 'lucide-react'
import './Footer.css'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Events', path: '/events' },
        { name: 'Schedule', path: '/schedule' },
        { name: 'Speakers', path: '/speakers' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Committee', path: '/committee' },
        { name: 'Contact', path: '/contact' },
    ]

    const socialLinks = [
        { icon: Youtube, href: 'https://www.youtube.com/@CHARUSATUniversityOfficial', label: 'YouTube' },
        { icon: Facebook, href: 'https://www.facebook.com/share/1DdEMg4fE4/?mibextid=wwXIfr', label: 'Facebook' },
        { icon: Twitter, href: 'https://x.com/thecharusat/', label: 'X (Twitter)' },
        { icon: Instagram, href: 'https://www.instagram.com/semisummit_charusat/?__pwa=1', label: 'Instagram' },
        { icon: Linkedin, href: 'https://linkedin.com/company/department-of-electronics-and-communication-charusat/', label: 'LinkedIn' },
    ]

    return (
        <footer className="footer">
            <div className="footer-glow"></div>
            <div className="container">
                <div className="footer-grid">
                    {/* Brand Column */}
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <img src="/images/Logo/Logo of SS.png" alt="Semiconductor Summit Logo" className="footer-logo-img" />
                            <img src="/images/Logo/Charusat logo.png" alt="CHARUSAT Logo" className="footer-logo-charusat" />
                        </Link>
                        <p className="footer-description">
                            A three-day semiconductor summit at CHARUSAT, March 17-19, 2026, with
                            workshops, a panel discussion, expert talks and technical competitions.
                        </p>
                        <div className="social-links">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-link"
                                    aria-label={social.label}
                                >
                                    <social.icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul className="footer-links">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    {link.path.startsWith('/#') ? (
                                        <a href={link.path}>{link.name}</a>
                                    ) : (
                                        <Link to={link.path}>{link.name}</Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="footer-section">
                        <h4 className="footer-heading">Contact Us</h4>
                        <ul className="footer-contact">
                            <li>
                                <Mail size={18} />
                                <a href="mailto:semisummit.ec@charusat.ac.in">semisummit.ec@charusat.ac.in</a>
                            </li>
                            <li>
                                <Phone size={18} />
                                <a href="tel:+916353933976">Dhruv Rupapara: +91 63539 33976</a>
                            </li>
                            <li>
                                <Phone size={18} />
                                <a href="tel:+918320166738">Man Bhimani: +91 83201 66738</a>
                            </li>
                            <li>
                                <MapPin size={18} />
                                <span>Dept. of EC Engineering, CSPIT, CHARUSAT Campus, Changa-388421</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} Semiconductor Summit 2.0. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
