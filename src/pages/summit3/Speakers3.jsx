import { Target, Mic, GraduationCap, Zap, Sparkles } from 'lucide-react'
import Footer from '../../components/Footer'
import ParticleField from '../../components/ParticleField'
import SpeakerCard from '../../components/SpeakerCard'
import '../Speakers.css'
import './summit3.css'

/*
 * Semiconductor Summit 3.0 speakers. Nothing is confirmed yet, so every list
 * is empty and shows "to be announced". To publish people, add entries like
 *   { name: 'Mr. Jane Doe', role: 'CTO, Example Semi', photo: '/images/panelists/jane_doe.jpg' }
 * and they appear as profile cards automatically.
 */
const SECTIONS = [
    {
        id: 'sharks',
        icon: Target,
        tone: 'amber',
        title: ['Industry', 'Sharks'],
        subtitle: 'Silicon Shark Tank evaluators',
        people: [],
    },
    {
        id: 'panel',
        icon: Mic,
        tone: 'green',
        title: ['Panel', 'Discussion'],
        subtitle: 'Panelists from the semiconductor industry',
        people: [],
    },
    {
        id: 'expert',
        icon: GraduationCap,
        tone: 'amber',
        title: ['Expert', 'Insights'],
        subtitle: 'Keynote and expert talks',
        people: [],
    },
    {
        id: 'workshops',
        icon: Zap,
        tone: 'green',
        title: ['Workshop', 'Leaders'],
        subtitle: 'Hands-on technical sessions by industry practitioners',
        people: [],
    },
]

const ICON_STYLE = {
    amber: { background: 'rgba(216, 183, 116, 0.1)', borderColor: 'rgba(216, 183, 116, 0.25)', color: '#D8B774' },
    green: { background: 'rgba(58, 161, 118, 0.12)', borderColor: 'rgba(109, 196, 158, 0.25)', color: '#6DC49E' },
}

const Speakers3 = () => (
    <div className="speakers-page">
        <section className="speakers-hero">
            <div className="hero-bg">
                <div className="hero-grid" />
                <ParticleField count={35} />
            </div>
            <div className="speakers-hero-content">
                <div className="speakers-hero-badge">
                    <Sparkles size={16} />
                    <span>Speaker Lineup</span>
                </div>
                <h1>Meet Our <span className="text-gradient">Speakers</span></h1>
                <p>Industry leaders, jury members and workshop experts for Semiconductor Summit 3.0 will be announced here.</p>
            </div>
        </section>

        <div style={{ position: 'relative', overflow: 'hidden' }}>
            <div className="hero-bg" style={{ opacity: 0.4 }}>
                <div className="hero-grid" />
                <ParticleField count={20} />
            </div>
            <div className="speakers-container">
                {SECTIONS.map((section) => {
                    const { id, tone, title, subtitle, people } = section
                    const Icon = section.icon
                    return (
                    <section key={id} className="speaker-reveal-section">
                        <div className="reveal-header">
                            <div className="reveal-icon-wrap" style={ICON_STYLE[tone]}>
                                <Icon size={28} />
                            </div>
                            <div>
                                <h2>{title[0]} <span className={tone === 'amber' ? 'text-gradient-amber' : 'text-gradient'}>{title[1]}</span></h2>
                                <p className="reveal-subtitle">{subtitle}</p>
                            </div>
                        </div>

                        <div className="reveal-card">
                            <div className="reveal-card-glow" />
                            <div className="speaker-profile-grid" style={{ justifyContent: 'center' }}>
                                {people.length > 0 ? (
                                    people.map((person) => (
                                        <SpeakerCard key={person.name} name={person.name} role={person.role} photo={person.photo} />
                                    ))
                                ) : (
                                    <div className="s3-tba-slot">To be announced</div>
                                )}
                            </div>
                        </div>
                    </section>
                    )
                })}
            </div>
        </div>

        <Footer />
    </div>
)

export default Speakers3
