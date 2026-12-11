import { Link } from 'react-router-dom'
import { CalendarClock, Sparkles, Images, ArrowRight, ArrowUpRight } from 'lucide-react'
import Footer from '../../components/Footer'
import ParticleField from '../../components/ParticleField'
import { EDITIONS } from '../../lib/edition'
import './summit3.css'

const EDITION = EDITIONS['3.0']

// Pages that have no content for 3.0 yet
const PAGES = {
    events: {
        icon: Sparkles,
        tag: 'Events',
        title: ['Explore', 'Events'],
        message: 'Workshops, talks and competitions for Semiconductor Summit 3.0 are being planned. They will be listed here once confirmed.',
        back: { to: '/events', label: 'See Summit 2.0 events' },
    },
    schedule: {
        icon: CalendarClock,
        tag: 'Schedule',
        title: ['Event', 'Schedule'],
        message: `The day-by-day schedule for ${EDITION.datesLong} will be published here once the events are confirmed.`,
        back: { to: '/schedule', label: 'See the Summit 2.0 schedule' },
    },
    gallery: {
        icon: Images,
        tag: 'Gallery',
        title: ['Summit', 'Gallery'],
        message: 'Photos from Semiconductor Summit 3.0 will appear here after the summit.',
        back: { to: '/gallery', label: 'See Summit 2.0 photos' },
    },
}

/** Summit 3.0 page that is a template until its content is announced. */
const ComingSoon3 = ({ kind = 'events' }) => {
    const page = PAGES[kind] ?? PAGES.events
    const Icon = page.icon

    return (
        <div className="s3-page">
            <div className="hero-bg">
                <div className="hero-grid" />
                <div className="hero-glow hero-glow-1" />
                <div className="hero-glow hero-glow-2" />
                <ParticleField count={30} />
            </div>

            <section className="s3-hero">
                <span className="s3-eyebrow">Semiconductor Summit 3.0 · {page.tag}</span>
                <h1>{page.title[0]} <span className="text-gradient">{page.title[1]}</span></h1>
                <p>{EDITION.dates} · CHARUSAT</p>
            </section>

            <section className="s3-empty" aria-live="polite">
                <div className="s3-empty-icon"><Icon size={26} /></div>
                <h2>Coming soon</h2>
                <p>{page.message}</p>
                <div className="s3-empty-actions">
                    <Link to="/summit-3/contact" className="btn btn-primary">
                        Contact Us <ArrowRight size={16} />
                    </Link>
                    <Link to={page.back.to} className="btn btn-secondary">
                        {page.back.label} <ArrowUpRight size={16} />
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default ComingSoon3
