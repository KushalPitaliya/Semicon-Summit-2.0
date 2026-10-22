import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Camera, Calendar, ChevronLeft, ChevronRight, X, Images, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ParticleField from '../components/ParticleField';
import { scrollToTarget } from '../lib/lenis';
import './Gallery.css';

// ── Data ─────────────────────────────────────────────────────────────────────
// size: 'feature' (2×2), 'wide' (2×1), 'tall' (1×2, portrait shots); default 1×1

const GALLERY_DAYS = [
    {
        id: 'day-1',
        label: 'Day 1',
        date: 'Tuesday, March 17, 2026',
        color: '#3b82f6',
        title: 'Panel discussion and workshops',
        description: 'Day 1 opened with the lamp lighting and an industry panel on fabless semiconductor innovation, from RTL to ASIC and SoC implementation. In the afternoon, two hands-on workshops ran in parallel: industry-ready RTL with self-checking testbenches, and getting started with Verilog and FPGA.',
        events: ['Industry Panel Discussion', 'RTL & Testbench Workshop', 'Verilog & FPGA Workshop'],
        photos: [
            { src: '01-inauguration-lamp-lighting.jpg', title: 'Lamp lighting with the industry panelists', event: 'Inauguration', size: 'feature' },
            { src: '02-industry-panel-discussion.jpg', title: 'The industry panel in session', event: 'Panel Discussion' },
            { src: '03-packed-seminar-hall.jpg', title: 'Guests and students in the seminar hall', event: 'Panel Discussion' },
            { src: '04-panelist-felicitation.jpg', title: 'Felicitation of a panelist', event: 'Panel Discussion' },
            { src: '05-guests-with-team.jpg', title: 'Panelists with the organizing team', event: 'Panel Discussion', size: 'wide' },
            { src: '06-rtl-workshop-lab.jpg', title: 'Participants at work in the lab', event: 'RTL & Testbench Workshop' },
            { src: '07-rtl-workshop-hands-on.jpg', title: 'Hands-on session at the workstations', event: 'RTL & Testbench Workshop' },
            { src: '08-verilog-fpga-workshop.jpg', title: 'Getting Started with Verilog and FPGA', event: 'Verilog & FPGA Workshop' },
            { src: '09-silicon-gallery-entrance.jpg', title: 'Students at the Silicon Gallery entrance', event: 'Silent Silicon Gallery' },
            { src: '10-semiconductor-mission-display.jpg', title: 'I Support India’s Semiconductor Mission', event: 'Campus Display' },
            { src: '11-vlsi-art-wall.jpg', title: 'Let’s make VLSI', event: 'Campus Display' },
        ],
    },
    {
        id: 'day-2',
        label: 'Day 2',
        date: 'Wednesday, March 18, 2026',
        color: '#8b5cf6',
        title: 'Career talk, pitching and live demos',
        description: 'Day 2 began with an insight session on Embedded Systems vs VLSI. Students then pitched their ideas to industry at Silicon Shark Tank, saw how sand becomes a chip at the Monk9 stall, and presented posters and projects at the Silent Silicon Gallery.',
        events: ['Embedded vs VLSI', 'Silicon Shark Tank', 'Wafer to Chip by Monk9', 'Silent Silicon Gallery'],
        photos: [
            { src: '01-embedded-vs-vlsi-talk.jpg', title: 'Embedded vs VLSI: career choices', event: 'Insight Session', size: 'feature' },
            { src: '02-embedded-vs-vlsi-advice.jpg', title: 'Advice for students starting out', event: 'Insight Session' },
            { src: '03-expert-felicitation.jpg', title: 'Felicitation of the speaker', event: 'Insight Session' },
            { src: '04-silicon-shark-tank.jpg', title: 'At the Silicon Shark Tank venue', event: 'Silicon Shark Tank' },
            { src: '05-shark-tank-felicitation.jpg', title: 'Memento presentation', event: 'Silicon Shark Tank' },
            { src: '06-shark-tank-team.jpg', title: 'Group photo after the pitches', event: 'Silicon Shark Tank' },
            { src: '07-wafer-to-chip-stall.jpg', title: 'Students at the Monk9 stall', event: 'Wafer to Chip by Monk9' },
            { src: '08-silicon-wafer-closeup.jpg', title: 'A silicon wafer up close', event: 'Wafer to Chip by Monk9', size: 'tall' },
            { src: '09-certificate-distribution.jpg', title: 'Certificate presentation', event: 'Recognition' },
            { src: '10-participant-recognition.jpg', title: 'Certificates for participants', event: 'Recognition' },
            { src: '11-silicon-gallery-winners.jpg', title: 'Prize winners at the Silicon Gallery', event: 'Silent Silicon Gallery' },
        ],
    },
    {
        id: 'day-3',
        label: 'Day 3',
        date: 'Thursday, March 19, 2026',
        color: '#ec4899',
        title: 'AI in VLSI and the competitions',
        description: 'Day 3 started with a deep-dive session on AI-powered VLSI and the next generation of design verification engineers. The afternoon belonged to The Silicon Jackpot treasure hunt, ending in its FPGA round, Kaun Banega Summit Samrat, alongside the Silicon PlayZone games.',
        events: ['AI-Powered VLSI', 'The Silicon Jackpot', 'Silicon PlayZone'],
        photos: [
            { src: '01-ai-powered-vlsi-talk.jpg', title: 'AI-Powered VLSI: what will change and what will not', event: 'Expert Insight', size: 'feature' },
            { src: '02-expert-felicitation.jpg', title: 'Felicitation of the speaker', event: 'Expert Insight', size: 'tall' },
            { src: '03-silicon-jackpot-clue-hunt.jpg', title: 'Teams solving clues', event: 'Competitions' },
            { src: '04-silicon-jackpot-teams.jpg', title: 'Teams at work on the puzzles', event: 'Competitions', size: 'wide' },
            { src: '05-fpga-buzzer-round.jpg', title: 'Press and play on the FPGA', event: 'Kaun Banega Summit Samrat' },
            { src: '06-kbss-quiz-arena.jpg', title: 'The FPGA round in the VLSI lab', event: 'Kaun Banega Summit Samrat' },
            { src: '07-kbss-host-on-stage.jpg', title: 'The host runs the round', event: 'Kaun Banega Summit Samrat' },
            { src: '08-kbss-live-round.jpg', title: 'A question goes live', event: 'Kaun Banega Summit Samrat' },
            { src: '09-kbss-finalists.jpg', title: 'Participants with the guest', event: 'Kaun Banega Summit Samrat' },
            { src: '10-kbss-final-lineup.jpg', title: 'Participants on stage', event: 'Kaun Banega Summit Samrat', size: 'tall' },
            { src: '11-silicon-jackpot-group-photo.jpg', title: 'Group photo with the organizers', event: 'The Silicon Jackpot', size: 'wide' },
        ],
    },
];

// Flat list for the lightbox so it can move across days
const ALL_PHOTOS = GALLERY_DAYS.flatMap((day) =>
    day.photos.map((photo) => ({
        ...photo,
        url: `/images/gallery/${day.id.replace('-', '')}/${photo.src}`,
        dayLabel: day.label,
        dayDate: day.date,
    }))
);

// Index of each day's first photo within ALL_PHOTOS
const DAY_OFFSETS = GALLERY_DAYS.map((_, i) =>
    GALLERY_DAYS.slice(0, i).reduce((n, d) => n + d.photos.length, 0)
);

const TOTAL_EVENTS = GALLERY_DAYS.reduce((n, d) => n + d.events.length, 0);

// ── Component ─────────────────────────────────────────────────────────────────

const Gallery = () => {
    const [activeDay, setActiveDay] = useState(GALLERY_DAYS[0].id);
    const [lightboxIndex, setLightboxIndex] = useState(null);
    const touchStartX = useRef(null);

    // Highlight the day whose section is on screen
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveDay(entry.target.id);
                });
            },
            { rootMargin: '-40% 0px -55% 0px' }
        );
        GALLERY_DAYS.forEach((day) => {
            const el = document.getElementById(day.id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);

    const scrollToDay = (id) => {
        const el = document.getElementById(id);
        if (el) scrollToTarget(el, { offset: -150 });
    };

    const closeLightbox = useCallback(() => setLightboxIndex(null), []);
    const showPrev = useCallback(() => {
        setLightboxIndex((i) => (i === null ? i : (i - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length));
    }, []);
    const showNext = useCallback(() => {
        setLightboxIndex((i) => (i === null ? i : (i + 1) % ALL_PHOTOS.length));
    }, []);

    // Keyboard controls + scroll lock while the lightbox is open
    useEffect(() => {
        if (lightboxIndex === null) return;
        const onKey = (e) => {
            if (e.key === 'Escape') closeLightbox();
            else if (e.key === 'ArrowLeft') showPrev();
            else if (e.key === 'ArrowRight') showNext();
        };
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [lightboxIndex, closeLightbox, showPrev, showNext]);

    const onTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
    };
    const onTouchEnd = (e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? showPrev : showNext)();
        touchStartX.current = null;
    };

    const current = lightboxIndex !== null ? ALL_PHOTOS[lightboxIndex] : null;

    return (
        <div className="gallery-page">
            <Navbar />

            {/* ── HERO ── */}
            <section className="gallery-hero">
                <div className="hero-bg">
                    <div className="hero-grid" />
                    <div className="hero-glow hero-glow-1" />
                    <div className="hero-glow hero-glow-2" />
                    <ParticleField count={35} />
                </div>
                <div className="gallery-hero-content">
                    <div className="gallery-hero-badge">
                        <Camera size={16} />
                        <span>March 17–19, 2026</span>
                    </div>
                    <h1>Summit <span className="text-gradient">Gallery</span></h1>
                    <p>Photos from three days of panels, workshops, expert talks, pitching and competitions at Semiconductor Summit 2.0.</p>
                    <div className="gallery-hero-stats">
                        <div><strong>{GALLERY_DAYS.length}</strong><span>Days</span></div>
                        <div><strong>{TOTAL_EVENTS}</strong><span>Events</span></div>
                        <div><strong>{ALL_PHOTOS.length}</strong><span>Moments</span></div>
                    </div>
                </div>
            </section>

            {/* ── DAY SWITCHER ── */}
            <nav className="gallery-day-nav" aria-label="Jump to day">
                {GALLERY_DAYS.map((day) => (
                    <button
                        key={day.id}
                        type="button"
                        className={`gallery-day-pill ${activeDay === day.id ? 'active' : ''}`}
                        style={{ '--day-color': day.color }}
                        onClick={() => scrollToDay(day.id)}
                    >
                        {day.label}
                        <span>{day.date.split(', ')[1]}</span>
                    </button>
                ))}
            </nav>

            <div className="gallery-container">
                {GALLERY_DAYS.map((day, dayIdx) => (
                    <section key={day.id} id={day.id} className="gallery-day" style={{ '--day-color': day.color }}>
                        <header className="gallery-day-header">
                            <div className="gallery-day-meta">
                                <span className="gallery-day-label">{day.label}</span>
                                <span className="gallery-day-date">
                                    <Calendar size={14} />
                                    {day.date}
                                </span>
                            </div>
                            <h2>{day.title}</h2>
                            <p>{day.description}</p>
                            <div className="gallery-day-events">
                                {day.events.map((ev) => (
                                    <span key={ev} className="gallery-event-chip">
                                        <Sparkles size={12} />
                                        {ev}
                                    </span>
                                ))}
                            </div>
                        </header>

                        <div className="gallery-grid">
                            {day.photos.map((photo, photoIdx) => {
                                const index = DAY_OFFSETS[dayIdx] + photoIdx;
                                const item = ALL_PHOTOS[index];
                                return (
                                    <button
                                        key={photo.src}
                                        type="button"
                                        className={`gallery-item ${photo.size ? `gallery-item--${photo.size}` : ''}`}
                                        onClick={() => setLightboxIndex(index)}
                                        aria-label={`Open photo: ${photo.title}`}
                                    >
                                        <img src={item.url} alt={photo.title} loading="lazy" decoding="async" />
                                        <div className="gallery-item-overlay">
                                            <span className="gallery-item-event">{photo.event}</span>
                                            <span className="gallery-item-title">{photo.title}</span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </section>
                ))}
            </div>

            {/* ── LIGHTBOX ── */}
            {current && (
                <div
                    className="gallery-lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label={current.title}
                    onClick={closeLightbox}
                    onTouchStart={onTouchStart}
                    onTouchEnd={onTouchEnd}
                >
                    <button type="button" className="glb-btn glb-close" onClick={closeLightbox} aria-label="Close">
                        <X size={22} />
                    </button>
                    <button
                        type="button"
                        className="glb-btn glb-prev"
                        onClick={(e) => { e.stopPropagation(); showPrev(); }}
                        aria-label="Previous photo"
                    >
                        <ChevronLeft size={26} />
                    </button>
                    <figure className="glb-figure" onClick={(e) => e.stopPropagation()}>
                        <img key={current.url} src={current.url} alt={current.title} />
                        <figcaption>
                            <span className="glb-day">{current.dayLabel} · {current.dayDate}</span>
                            <strong>{current.title}</strong>
                            <span className="glb-event">{current.event}</span>
                            <span className="glb-count">
                                <Images size={14} />
                                {lightboxIndex + 1} / {ALL_PHOTOS.length}
                            </span>
                        </figcaption>
                    </figure>
                    <button
                        type="button"
                        className="glb-btn glb-next"
                        onClick={(e) => { e.stopPropagation(); showNext(); }}
                        aria-label="Next photo"
                    >
                        <ChevronRight size={26} />
                    </button>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default Gallery;
