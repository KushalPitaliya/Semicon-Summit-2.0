import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const location = useLocation()

    useEffect(() => {
        let rafId = null
        const handleScroll = () => {
            if (rafId) return
            rafId = requestAnimationFrame(() => {
                setIsScrolled(window.scrollY > 50)
                rafId = null
            })
        }
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => {
            window.removeEventListener('scroll', handleScroll)
            if (rafId) cancelAnimationFrame(rafId)
        }
    }, [])

    // Prevent body scroll while the mobile menu is open; Escape closes it
    useEffect(() => {
        if (!isMobileMenuOpen) return
        const onKey = (e) => { if (e.key === 'Escape') setIsMobileMenuOpen(false) }
        document.body.style.overflow = 'hidden'
        document.addEventListener('keydown', onKey)
        return () => {
            document.body.style.overflow = ''
            document.removeEventListener('keydown', onKey)
        }
    }, [isMobileMenuOpen])

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Events', path: '/events' },
        { name: 'Schedule', path: '/schedule' },
        { name: 'Speakers', path: '/speakers' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Travel & Stay', path: '/travel' },
        { name: 'Organizing Committee', path: '/committee' },
        { name: 'Contact', path: '/contact' },
    ]

    return (
        <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''} ${isMobileMenuOpen ? 'menu-open' : ''}`}>
            <div className="navbar-container">
                <Link to="/" className="navbar-logo" style={{ textDecoration: 'none' }}>
                    <img
                        src="/images/Logo/Logo of SS.png"
                        alt="Semiconductor Summit 2.0"
                        className="navbar-logo-img"
                    />
                </Link>

                <div id="primary-navigation" className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`} data-lenis-prevent>
                    {navLinks.map((link, i) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                            style={{ '--i': i }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            aria-current={location.pathname === link.path ? 'page' : undefined}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        to="/login"
                        className="btn btn-primary btn-sm nav-login-btn"
                        style={{ '--i': navLinks.length }}
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Login
                    </Link>
                </div>

                <button
                    type="button"
                    className="mobile-menu-btn"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="primary-navigation"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    )
}

export default Navbar
