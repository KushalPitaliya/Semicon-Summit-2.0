import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { AnimatePresence, motion as Motion, useReducedMotion } from 'motion/react'
import {
    LayoutDashboard, CalendarDays, Bell, Images, UserRound, LogOut, MessageCircle,
    Copy, Check, X, Plus, MapPin, Clock3, Info, ArrowUpRight, ChevronRight, BadgeCheck, Megaphone, Sparkles,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import SummitLogo from '../components/SummitLogo'
import GooeyTabs from '../components/GooeyTabs'
import AvatarGreeting from '../components/avatars/AvatarGreeting'
import { avatarVariantFor } from '../components/avatars/avatarSet'
import { EVENTS, DAYS, WHATSAPP_LINK, enrolledKeys, visibleAnnouncements, formatDate } from './participant/dashboardData'
import api from '../services/api'
import './participant/ParticipantDashboard.css'

const VIEWS = [
    { id: 'overview', label: 'Overview', short: 'Home', icon: LayoutDashboard, description: 'Everything about your summit, in one place.' },
    { id: 'events', label: 'My Events', short: 'Events', icon: CalendarDays, description: 'Your sessions, day by day. Open one for time, venue and what to bring.' },
    { id: 'updates', label: 'Announcements', short: 'Updates', icon: Bell, description: 'News and reminders from the organising team.' },
    { id: 'gallery', label: 'Gallery', short: 'Photos', icon: Images, description: 'Moments from the summit.' },
    { id: 'profile', label: 'Profile', short: 'Profile', icon: UserRound, description: 'Your registration details.' },
]
const VIEW_IDS = VIEWS.map(v => v.id)
const viewFromHash = () => {
    const id = typeof window === 'undefined' ? '' : window.location.hash.slice(1)
    return VIEW_IDS.includes(id) ? id : 'overview'
}

const ENTER = {
    hidden: { opacity: 0, y: 16 },
    show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.23, 1, 0.32, 1], delay: 0.04 + i * 0.045 } }),
}

/* ── Small building blocks ─────────────────────────────── */

/** Counts up to `value` once, quickly. */
const CountUp = ({ value }) => {
    const reduce = useReducedMotion()
    const [shown, setShown] = useState(reduce ? value : 0)
    useEffect(() => {
        if (reduce) return undefined
        let frame
        const start = performance.now()
        const tick = (now) => {
            const t = Math.min(1, (now - start) / 700)
            setShown(Math.round(value * (1 - Math.pow(1 - t, 3))))
            if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(frame)
    }, [value, reduce])
    return <>{reduce ? value : shown}</>
}

const Panel = ({ title, subtitle, action, className = '', index = 0, children }) => (
    <Motion.section className={`pd-panel ${className}`} variants={ENTER} custom={index} initial="hidden" animate="show">
        {(title || action) && (
            <header className="pd-panel-head">
                <div>
                    {title && <h2>{title}</h2>}
                    {subtitle && <p>{subtitle}</p>}
                </div>
                {action}
            </header>
        )}
        {children}
    </Motion.section>
)

const Metric = ({ title, icon, value, caption, tone, index }) => {
    const Icon = icon
    return (
    <Motion.article className="pd-metric" data-tone={tone} variants={ENTER} custom={index} initial="hidden" animate="show">
        <div className="pd-metric-head">
            <span>{title}</span>
            <span className="pd-metric-icon" aria-hidden="true"><Icon /></span>
        </div>
        <strong className="pd-metric-value">{typeof value === 'number' ? <CountUp value={value} /> : value}</strong>
        <span className="pd-metric-caption">{caption}</span>
    </Motion.article>
    )
}

/** A native modal dialog, closed with Escape, the X, or a click outside. */
const Dialog = ({ title, onClose, children, wide = false }) => {
    const ref = useRef(null)
    const labelId = useId()
    useEffect(() => {
        // No close() on cleanup: it fires onClose, which would unmount the dialog
        // (React runs effects twice in development). Removing it from the page closes it.
        const dialog = ref.current
        if (dialog && !dialog.open) dialog.showModal()
    }, [])
    return (
        <dialog
            ref={ref}
            className={`pd-dialog ${wide ? 'pd-dialog--wide' : ''}`}
            data-lenis-prevent
            aria-labelledby={labelId}
            onClose={onClose}
            onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}
        >
            <div className="pd-dialog-inner">
                <header>
                    <h2 id={labelId}>{title}</h2>
                    <button type="button" className="pd-icon-button" aria-label="Close" onClick={() => ref.current?.close()}><X /></button>
                </header>
                {children}
            </div>
        </dialog>
    )
}

/* ── Views ─────────────────────────────────────────────── */

const EventRow = ({ eventKey, onOpen }) => {
    const ev = EVENTS[eventKey]
    const Icon = ev.icon
    return (
        <button type="button" className="pd-event-row" onClick={() => onOpen(eventKey)}>
            <span className="pd-event-icon" aria-hidden="true"><Icon /></span>
            <span className="pd-event-text">
                <strong>{ev.short}</strong>
                <small>{ev.time}</small>
            </span>
            <ChevronRight className="pd-event-chevron" aria-hidden="true" />
        </button>
    )
}

const OverviewView = ({ user, avatar, events, updates, onOpenEvent, go }) => {
    const [copied, setCopied] = useState(false)
    const workshop = user?.eventChoices?.day1Workshop
    const copyId = async () => {
        try {
            await navigator.clipboard.writeText(user.registrationId)
            setCopied(true)
            setTimeout(() => setCopied(false), 1600)
        } catch {
            // Clipboard blocked: the ID is still visible to copy by hand
        }
    }
    const latest = updates[0]

    return (
        <div className="pd-overview">
            <Panel className="pd-hero" index={0}>
                <div className="pd-hero-avatar">
                    <AvatarGreeting variant={avatar} name={user?.name || ''} size={124} />
                </div>
                <div className="pd-hero-text">
                    <span className="pd-eyebrow"><BadgeCheck aria-hidden="true" />Registration confirmed</span>
                    <h2>{user?.name || 'Participant'}</h2>
                    <p>{[user?.college, user?.department, user?.yearOfStudy].filter(Boolean).join(' · ')}</p>
                    {user?.registrationId && (
                        <div className="pd-regid">
                            <span>Registration ID</span>
                            <strong>{user.registrationId}</strong>
                            <button type="button" className="pd-chip-button" onClick={copyId} aria-label="Copy registration ID">
                                {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    )}
                </div>
            </Panel>

            <div className="pd-metrics">
                <Metric index={1} title="Sessions joined" icon={CalendarDays} value={events.length} caption="across 3 days" tone="green" />
                <Metric index={2} title="Workshop" icon={Sparkles} value={workshop === 'rtl-gds' ? 'RTL' : workshop === 'fpga' ? 'FPGA' : '—'} caption={workshop ? 'Day 1 afternoon' : 'Not chosen'} />
                <Metric index={3} title="Announcements" icon={Megaphone} value={updates.length} caption="for you" />
                <Metric index={4} title="Summit" icon={Clock3} value="3 days" caption="17–19 March 2026" />
            </div>

            <Panel
                className="pd-schedule"
                index={5}
                title="Your schedule"
                subtitle="Tap a session for the details"
                action={<button type="button" className="pd-secondary" onClick={() => go('events')}>All events <ArrowUpRight aria-hidden="true" /></button>}
            >
                {events.length === 0 ? (
                    <p className="pd-empty">You haven&apos;t joined any sessions yet.</p>
                ) : (
                    <div className="pd-schedule-days">
                        {DAYS.map(d => {
                            const keys = events.filter(k => EVENTS[k].day === d.day)
                            return (
                                <div key={d.day} className="pd-schedule-day">
                                    <div className="pd-day-label"><span>{d.label}</span><small>{d.date}</small></div>
                                    {keys.length === 0
                                        ? <p className="pd-empty pd-empty--small">Free day</p>
                                        : keys.map(k => <EventRow key={k} eventKey={k} onOpen={onOpenEvent} />)}
                                </div>
                            )
                        })}
                    </div>
                )}
            </Panel>

            <div className="pd-side">
                <Panel
                    index={6}
                    title="Latest update"
                    action={updates.length > 0 && <button type="button" className="pd-icon-button" aria-label="Open announcements" onClick={() => go('updates')}><ArrowUpRight /></button>}
                >
                    {latest ? (
                        <div className="pd-latest">
                            <strong>{latest.title}</strong>
                            <p>{latest.content}</p>
                            <small>{formatDate(latest.date || latest.createdAt)}</small>
                        </div>
                    ) : <p className="pd-empty">Nothing new yet.</p>}
                </Panel>
                <Panel index={7} className="pd-community">
                    <div className="pd-community-row">
                        <span className="pd-list-icon" aria-hidden="true"><MessageCircle /></span>
                        <div>
                            <strong>WhatsApp community</strong>
                            <small>Real-time updates and fellow participants</small>
                        </div>
                        <a className="pd-primary" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">Join</a>
                    </div>
                </Panel>
            </div>
        </div>
    )
}

const EventsView = ({ events, onOpenEvent }) => (
    <div className="pd-lanes">
        {DAYS.map((d, i) => {
            const keys = events.filter(k => EVENTS[k].day === d.day)
            return (
                <Panel key={d.day} index={i} className="pd-lane" title={d.label} subtitle={d.date} action={<span className="pd-count">{keys.length}</span>}>
                    {keys.length === 0 ? <p className="pd-empty">No sessions this day.</p> : keys.map(k => {
                        const ev = EVENTS[k]
                        const Icon = ev.icon
                        return (
                            <button key={k} type="button" className="pd-work-item" onClick={() => onOpenEvent(k)}>
                                <span className="pd-work-title"><span className="pd-event-icon" aria-hidden="true"><Icon /></span><strong>{ev.name}</strong></span>
                                <span className="pd-work-meta"><span><Clock3 aria-hidden="true" />{ev.time}</span><span><MapPin aria-hidden="true" />{ev.venue}</span></span>
                            </button>
                        )
                    })}
                </Panel>
            )
        })}
    </div>
)

const UpdatesView = ({ updates }) => (
    updates.length === 0
        ? <Panel><div className="pd-empty-state"><Bell aria-hidden="true" /><p>No announcements yet. We&apos;ll post updates here.</p></div></Panel>
        : <div className="pd-updates">
            {updates.map((a, i) => (
                <Panel key={a._id || a.id || i} index={i} className="pd-update">
                    <div className="pd-update-row">
                        <span className="pd-list-icon" aria-hidden="true"><Megaphone /></span>
                        <div>
                            <div className="pd-update-head">
                                <h3>{a.title}</h3>
                                <small>{formatDate(a.date || a.createdAt)}</small>
                            </div>
                            <p>{a.content}</p>
                        </div>
                    </div>
                </Panel>
            ))}
        </div>
)

const GalleryView = ({ photos }) => (
    photos.length === 0
        ? <Panel>
            <div className="pd-empty-state">
                <Images aria-hidden="true" />
                <p>Photos from this year will appear here.</p>
                <Link to="/gallery" className="pd-secondary">See the Summit 2.0 gallery <ArrowUpRight aria-hidden="true" /></Link>
            </div>
        </Panel>
        : <div className="pd-photos">
            {photos.map((p, i) => (
                <Motion.figure key={p._id || p.id || i} className="pd-photo" variants={ENTER} custom={Math.min(i, 8)} initial="hidden" animate="show">
                    <img src={p.thumbnailUrl || p.url} alt={p.title || p.caption || 'Summit photo'} loading="lazy" decoding="async" />
                    {(p.title || p.description) && <figcaption>{p.title}</figcaption>}
                </Motion.figure>
            ))}
        </div>
)

const ProfileView = ({ user, avatar }) => {
    const rows = [
        ['Name', user?.name], ['Email', user?.email], ['Phone', user?.phone], ['College', user?.college],
        ['Department', user?.department], ['Year', user?.yearOfStudy], ['Student ID', user?.studentId],
        ['University email', user?.universityEmail], ['Registration ID', user?.registrationId],
    ].filter(([, v]) => v)
    return (
        <div className="pd-profile">
            <Panel index={0} className="pd-profile-card">
                <AvatarGreeting variant={avatar} name={user?.name || ''} size={140} />
                <h2>{user?.name}</h2>
                <p>{user?.email}</p>
            </Panel>
            <Panel index={1} title="Your details">
                <dl className="pd-details">
                    {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
            </Panel>
        </div>
    )
}

/* ── Add-events editor (add only; enrolled events can't be removed) ── */

const ADDABLE = [
    { key: 'panelDiscussion' }, { key: 'expertInsights' }, { key: 'aiInVlsi' },
    { key: 'sharkTank' }, { key: 'treasureHunt' }, { key: 'silentGallery' },
]

const EventEditor = ({ user, setUser, onClose }) => {
    const [draft, setDraft] = useState(() => ({ ...(user?.eventChoices || {}) }))
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState(null)
    const fourthYear = user?.yearOfStudy === '4th Year'
    const currentWorkshop = user?.eventChoices?.day1Workshop

    const save = async () => {
        setSaving(true)
        setMessage(null)
        try {
            const res = await api.patch('/participants/me/event-choices', { updates: draft })
            setUser?.(prev => ({ ...prev, eventChoices: res.data.eventChoices }))
            setMessage({ ok: true, text: res.data.warnings?.length ? `Saved. Note: ${res.data.warnings.join('; ')}` : 'Your events are updated.' })
            setTimeout(onClose, 1400)
        } catch (err) {
            setMessage({ ok: false, text: err.response?.data?.error || 'Could not save. Please try again.' })
        } finally {
            setSaving(false)
        }
    }

    return (
        <Dialog title="Add events" onClose={onClose} wide>
            <p className="pd-dialog-note">You can join more sessions. Sessions you&apos;ve already joined can&apos;t be removed.</p>
            <div className="pd-editor-list">
                {ADDABLE.map(({ key }) => {
                    const ev = EVENTS[key]
                    const enrolled = user?.eventChoices?.[key] === true
                    const restricted = key === 'treasureHunt' && fourthYear
                    const Icon = ev.icon
                    return (
                        <label key={key} className="pd-editor-item" data-state={enrolled ? 'enrolled' : restricted ? 'restricted' : 'open'}>
                            <input
                                type="checkbox"
                                checked={draft[key] === true}
                                disabled={enrolled || restricted}
                                onChange={(e) => setDraft(prev => ({ ...prev, [key]: e.target.checked }))}
                            />
                            <span className="pd-event-icon" aria-hidden="true"><Icon /></span>
                            <span className="pd-event-text">
                                <strong>{ev.name}</strong>
                                <small>Day {ev.day} · {ev.time}</small>
                            </span>
                            {enrolled && <span className="pd-tag">Joined</span>}
                            {restricted && !enrolled && <span className="pd-tag pd-tag--warn">Not for 4th year</span>}
                        </label>
                    )
                })}
            </div>
            <div className="pd-editor-workshop">
                <strong>Day 1 workshop</strong>
                {currentWorkshop && currentWorkshop !== 'none' ? (
                    <p className="pd-tag-line"><span className="pd-tag">Joined</span>{EVENTS[currentWorkshop]?.name}</p>
                ) : (
                    <div className="pd-radio-row">
                        {[['rtl-gds', 'RTL & Testbench'], ['fpga', 'FPGA Interfacing'], ['', 'No workshop']].map(([value, label]) => (
                            <label key={label} className="pd-radio" data-selected={(draft.day1Workshop || '') === value}>
                                <input type="radio" name="pd-workshop" value={value} checked={(draft.day1Workshop || '') === value}
                                    onChange={() => setDraft(prev => ({ ...prev, day1Workshop: value }))} />
                                {label}
                            </label>
                        ))}
                    </div>
                )}
            </div>
            {message && <p className={`pd-message ${message.ok ? 'is-ok' : 'is-error'}`} role="status">{message.text}</p>}
            <div className="pd-dialog-actions">
                <button type="button" className="pd-secondary" onClick={onClose}>Cancel</button>
                <button type="button" className="pd-primary" onClick={save} disabled={saving}>{saving ? 'Saving…' : <><Check aria-hidden="true" />Save changes</>}</button>
            </div>
        </Dialog>
    )
}

/* ── The dashboard ─────────────────────────────────────── */

const ParticipantDashboard = () => {
    const { user, setUser, logout } = useAuth()
    const navigate = useNavigate()
    const reduce = useReducedMotion()
    const [view, setView] = useState(viewFromHash)
    const [announcements, setAnnouncements] = useState([])
    const [photos, setPhotos] = useState([])
    const [loading, setLoading] = useState(true)
    const [openEvent, setOpenEvent] = useState(null)
    const [editing, setEditing] = useState(false)
    const seenKey = `summitSeenUpdates:${user?._id || user?.email || ''}`
    const [seenCount, setSeenCount] = useState(() => {
        try { return Number(localStorage.getItem(seenKey)) || 0 } catch { return 0 }
    })

    useEffect(() => {
        let alive = true
        Promise.allSettled([api.get('/announcements'), api.get('/gallery')]).then(([a, g]) => {
            if (!alive) return
            if (a.status === 'fulfilled') setAnnouncements(a.value.data.announcements ?? a.value.data ?? [])
            if (g.status === 'fulfilled') setPhotos(Array.isArray(g.value.data) ? g.value.data : [])
            setLoading(false)
        })
        return () => { alive = false }
    }, [])

    useEffect(() => {
        const sync = () => setView(viewFromHash())
        window.addEventListener('hashchange', sync)
        window.addEventListener('popstate', sync)
        return () => {
            window.removeEventListener('hashchange', sync)
            window.removeEventListener('popstate', sync)
        }
    }, [])

    const events = useMemo(() => enrolledKeys(user), [user])
    const updates = useMemo(() => visibleAnnouncements(announcements, user), [announcements, user])
    const avatar = avatarVariantFor(user?.gender)
    const unread = Math.max(0, updates.length - seenCount)
    const current = VIEWS.find(v => v.id === view)
    const firstName = (user?.name || '').trim().split(/\s+/)[0] || 'there'
    const nextKey = events[0]

    const go = (id) => {
        if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`)
        setView(id)
        if (id === 'updates') {
            setSeenCount(updates.length)
            try { localStorage.setItem(seenKey, String(updates.length)) } catch { /* not saved */ }
        }
        document.querySelector('.pd-stage-scroll')?.scrollTo({ top: 0 })
    }

    const handleLogout = () => {
        logout()
        navigate('/', { replace: true })
    }

    const title = view === 'overview' ? `Hi, ${firstName}` : current.label

    return (
        <div className="pd-app">
            <div className="pd-backdrop" aria-hidden="true" />
            <div className="pd-surround">
                <header className="pd-top">
                    <Link to="/" className="pd-brand" aria-label="Semiconductor Summit home">
                        <SummitLogo variant="navbar" />
                    </Link>
                    <button type="button" className="pd-ask" onClick={() => go('events')} aria-label="Open my events">
                        <span className="pd-orb" aria-hidden="true" />
                        <span className="pd-prompt" key={nextKey || 'none'}>
                            {nextKey ? <>Next up: <b>{EVENTS[nextKey].short}</b> · Day {EVENTS[nextKey].day}, {EVENTS[nextKey].time.split(' – ')[0]}</> : 'Join a session to see what’s next'}
                        </span>
                        <ChevronRight className="pd-ask-arrow" aria-hidden="true" />
                    </button>
                    <div className="pd-top-actions">
                        <a className="pd-icon-button" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp community" title="WhatsApp community"><MessageCircle /></a>
                        <button type="button" className="pd-icon-button pd-bell" aria-label={`Announcements${unread ? `, ${unread} new` : ''}`} title="Announcements" onClick={() => go('updates')}>
                            <Bell />{unread > 0 && <i aria-hidden="true" />}
                        </button>
                        <button type="button" className="pd-icon-button" aria-label="Log out" title="Log out" onClick={handleLogout}><LogOut /></button>
                    </div>
                </header>

                <div className="pd-stage-wrap">
                    <main className="pd-stage">
                        <div className="pd-stage-scroll" data-lenis-prevent>
                            <header className="pd-view-head">
                                <div>
                                    <h1>{title}</h1>
                                    <p>{current.description}</p>
                                </div>
                                {view === 'events' && (
                                    <button type="button" className="pd-primary" onClick={() => setEditing(true)}><Plus aria-hidden="true" />Add events</button>
                                )}
                            </header>

                            {loading ? (
                                <div className="pd-loading" role="status"><span className="pd-spinner" aria-hidden="true" />Loading your dashboard…</div>
                            ) : (
                                <AnimatePresence mode="wait" initial={false}>
                                    <Motion.div
                                        key={view}
                                        className="pd-content"
                                        initial={reduce ? false : { opacity: 0, filter: 'blur(6px)' }}
                                        animate={{ opacity: 1, filter: 'blur(0px)' }}
                                        exit={reduce ? { opacity: 0 } : { opacity: 0, filter: 'blur(6px)' }}
                                        transition={{ duration: 0.18 }}
                                    >
                                        {view === 'overview' && <OverviewView user={user} avatar={avatar} events={events} updates={updates} onOpenEvent={setOpenEvent} go={go} />}
                                        {view === 'events' && <EventsView events={events} onOpenEvent={setOpenEvent} />}
                                        {view === 'updates' && <UpdatesView updates={updates} />}
                                        {view === 'gallery' && <GalleryView photos={photos} />}
                                        {view === 'profile' && <ProfileView user={user} avatar={avatar} />}
                                    </Motion.div>
                                </AnimatePresence>
                            )}
                        </div>
                    </main>
                    {/* Same gooey nav as the rest of the site */}
                    <div className="pd-gooey-dock">
                        <GooeyTabs
                            items={VIEWS.map(v => {
                                const Icon = v.icon
                                return {
                                    icon: <Icon size={17} aria-hidden="true" />,
                                    label: <span className="pd-gn-label"><span className="pd-gn-full">{v.label}</span><span className="pd-gn-short">{v.short}</span></span>,
                                }
                            })}
                            activeIndex={VIEW_IDS.indexOf(view)}
                            onSelect={(i) => go(VIEW_IDS[i])}
                            ariaLabel="Dashboard sections"
                            size="sm"
                            className="pd-gooey"
                        />
                    </div>
                </div>
            </div>

            {openEvent && EVENTS[openEvent] && (() => {
                const ev = EVENTS[openEvent]
                const Icon = ev.icon
                return (
                    <Dialog title={ev.name} onClose={() => setOpenEvent(null)}>
                        <div className="pd-event-detail">
                            <span className="pd-event-icon pd-event-icon--lg" aria-hidden="true"><Icon /></span>
                            <p>{ev.description}</p>
                            <dl className="pd-facts">
                                <div><dt><CalendarDays aria-hidden="true" />Day</dt><dd>{DAYS[ev.day - 1].label} · {DAYS[ev.day - 1].date}</dd></div>
                                <div><dt><Clock3 aria-hidden="true" />Time</dt><dd>{ev.time}</dd></div>
                                <div><dt><MapPin aria-hidden="true" />Venue</dt><dd>{ev.venue}</dd></div>
                            </dl>
                            <h3>What to expect</h3>
                            <ul>{ev.highlights.map(h => <li key={h}>{h}</li>)}</ul>
                            <p className="pd-bring"><Info aria-hidden="true" /><span><strong>What to bring:</strong> {ev.whatToBring}</span></p>
                        </div>
                    </Dialog>
                )
            })()}
            {editing && <EventEditor user={user} setUser={setUser} onClose={() => setEditing(false)} />}
        </div>
    )
}

export default ParticipantDashboard
