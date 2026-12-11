import { Link } from 'react-router-dom'
import {
    Cpu, Calendar, MapPin, ArrowRight, Sparkles, CircuitBoard,
    BookOpen, Mic2, Trophy, Handshake, Info, Plane
} from 'lucide-react'
import Footer from '../../components/Footer'
import ParticleField from '../../components/ParticleField'
import SummitLogo from '../../components/SummitLogo'
import useScrollReveal from '../../hooks/useScrollReveal'
import { EDITIONS } from '../../lib/edition'

import '../Landing.css'
import './summit3.css'

const EDITION = EDITIONS['3.0']

// What the summit is built around. Specific events are announced later.
const FORMATS = [
    { icon: BookOpen, title: 'Hands-on Workshops', description: 'Practical sessions on chip design and verification, led by industry experts.' },
    { icon: Mic2, title: 'Talks & Panels', description: 'Conversations with people building India’s semiconductor ecosystem.' },
    { icon: Trophy, title: 'Technical Competitions', description: 'Challenges for students to test and showcase their skills.' },
    { icon: Handshake, title: 'Networking', description: 'Time with industry experts, peers and potential employers.' },
]

const VENUE = {
    name: 'Electronics and Communication Department (A6 Building), CHARUSAT',
    address: 'Department of EC Engineering - CSPIT, Electronics and Communication Department (A6 Building), CHARUSAT, Changa, Gujarat - 388421',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3682.8!2d72.8168!3d22.5988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e4e7439a2e021%3A0x9f4c4b1dfb8a586a!2sCHARUSAT!5e0!3m2!1sen!2sin!4v1700000000000',
}

/** Semiconductor Summit 3.0 home: a template until the programme is announced. */
const Landing3 = () => {
    useScrollReveal()

    return (
        <div className="landing-page">
            <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
                <ParticleField count={50} />
            </div>

            {/* ====== HERO ====== */}
            <section id="home" className="hero-section">
                <div className="hero-bg">
                    <div className="hero-grid" />
                    <div className="hero-glow hero-glow-1" />
                    <div className="hero-glow hero-glow-2" />
                    <div className="hero-circuit-lines">
                        <div className="circuit-line circuit-line-1" />
                        <div className="circuit-line circuit-line-2" />
                        <div className="circuit-line circuit-line-3" />
                    </div>
                </div>

                <div className="container hero-content">
                    <div className="hero-university-logo hero-animate hero-animate-delay-0" style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', marginTop: '1rem' }}>
                        <img
                            src="/images/Logo/charusat-banner-2026.png"
                            alt="CHARUSAT, CSPIT and V.T. Patel Department of EC"
                            style={{ height: '80px', width: 'auto', objectFit: 'contain' }}
                        />
                    </div>

                    <div className="hero-title-wrapper hero-animate hero-animate-delay-1" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '0.5rem' }}>
                        <SummitLogo edition="3.0" variant="hero" tagline as="h1" />
                    </div>

                    <div className="hero-info hero-animate hero-animate-delay-3">
                        <div className="hero-info-item">
                            <Calendar size={20} />
                            <span>{EDITION.dates}</span>
                        </div>
                        <div className="hero-info-divider" />
                        <div className="hero-info-item">
                            <MapPin size={20} />
                            <span>{VENUE.name}</span>
                        </div>
                    </div>

                    <div className="hero-cta-inline hero-animate hero-animate-delay-4">
                        <Link to="/summit-3/about" className="btn btn-primary btn-lg hero-register-btn">
                            <Info size={20} /> About Summit 3.0
                        </Link>
                        <Link to="/summit-3/travel" className="btn btn-secondary hero-events-btn">
                            <Plane size={18} /> Plan Your Visit
                        </Link>
                    </div>
                </div>

                <div className="hero-floating">
                    <div className="floating-chip floating-chip-1"><Cpu size={32} /></div>
                    <div className="floating-chip floating-chip-2"><CircuitBoard size={28} /></div>
                    <div className="floating-chip floating-chip-3"><Sparkles size={24} /></div>
                </div>
            </section>

            {/* ====== SAVE THE DATE ====== */}
            <section className="registration-cta-section reveal">
                <div className="section-bg">
                    <div className="section-grid" />
                    <div className="section-glow section-glow-left" />
                </div>
                <div className="container">
                    <div className="hero-cta-card" style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <div className="cta-card-inner">
                            <span className="s3-eyebrow">Save the date</span>
                            <h3>Coming <span className="text-gradient">{EDITION.datesLong}</span></h3>
                            <p>Events, speakers, the schedule and registration for Semiconductor Summit 3.0 will be announced here. Until then, take a look back at Summit 2.0.</p>

                            <div className="cta-buttons">
                                <Link to="/summit-3/contact" className="btn btn-primary cta-events-btn">
                                    Contact Us <ArrowRight size={18} />
                                </Link>
                                <Link to="/" className="btn btn-secondary cta-events-btn">
                                    Explore Summit 2.0
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ====== ABOUT ====== */}
            <section id="about-summit" className="about-summit-section reveal">
                <div className="section-bg">
                    <div className="section-grid" />
                    <div className="section-glow section-glow-center" />
                </div>
                <div className="container">
                    <div className="section-header section-header-center">
                        <span className="section-tag">About The Summit</span>
                        <h2>Semiconductor <span className="text-gradient">Summit 3.0</span></h2>
                    </div>

                    <div className="about-summit-content">
                        <div className="about-summit-text" style={{ textAlign: 'justify' }}>
                            <p className="about-lead" style={{ textAlign: 'justify' }}>
                                Semiconductor Summit 3.0 brings academia and the semiconductor industry together again at CHARUSAT.
                            </p>
                            <p style={{ textAlign: 'justify' }}>
                                Over three days, industry leaders, technical experts, researchers and students will explore chip design, manufacturing, verification and emerging semiconductor technologies.
                            </p>
                        </div>

                        <div className="about-features-grid">
                            {FORMATS.map((item, i) => (
                                <div key={item.title} className="about-feature-card" style={{ animationDelay: `${i * 0.1}s` }}>
                                    <div className="about-feature-icon">
                                        <item.icon size={22} />
                                    </div>
                                    <div>
                                        <h4>{item.title}</h4>
                                        <p>{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ====== VENUE ====== */}
            <section id="location" className="location-section reveal">
                <div className="section-bg">
                    <div className="section-grid" />
                    <div className="section-glow section-glow-left" />
                </div>
                <div className="container">
                    <div className="section-header section-header-center">
                        <span className="section-tag">Event Venue</span>
                        <h2>The <span className="text-gradient">Venue</span></h2>
                        <p>Where the summit will be held.</p>
                    </div>

                    <div className="location-content">
                        <div className="location-info">
                            <div className="location-icon"><MapPin size={28} /></div>
                            <h3>{VENUE.name}</h3>
                            <p>{VENUE.address}</p>
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(VENUE.address)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary"
                            >
                                Get Directions <ArrowRight size={16} />
                            </a>
                        </div>
                        <div className="location-map">
                            <iframe
                                src={VENUE.mapEmbedUrl}
                                width="100%"
                                height="350"
                                style={{ border: 0, borderRadius: '12px' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Event Location"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default Landing3
