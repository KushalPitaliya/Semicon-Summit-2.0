import { Mic, Cpu, CircuitBoard, Lightbulb, Rocket, Bot, Trophy, Frame } from 'lucide-react';

export const WHATSAPP_LINK = 'https://chat.whatsapp.com/EoU5wuK8RZi2TFSgJLnBcD';

/** Everything the dashboard knows about each session a participant can join. */
export const EVENTS = {
    panelDiscussion: {
        name: 'Inaugural Talk & Panel Discussion', short: 'Panel Discussion', day: 1, icon: Mic,
        time: '10:00 AM – 11:30 AM', venue: 'Main Auditorium, CHARUSAT',
        description: 'Kick off the summit with an inspiring inaugural ceremony followed by a thought-provoking panel discussion bringing together industry leaders and academic experts in semiconductor technology.',
        highlights: ['Keynote address by industry leaders', 'Multi-speaker panel on semiconductor trends', 'Live Q&A session with experts'],
        whatToBring: 'College ID, Registration ID',
    },
    'rtl-gds': {
        name: 'RTL & Self-Checking Testbench Workshop', short: 'RTL Workshop', day: 1, icon: Cpu,
        time: '1:30 PM – 4:30 PM', venue: 'Computer Lab — Block A, CHARUSAT',
        description: 'A hands-on workshop covering RTL design fundamentals through to GDSII sign-off, with self-checking testbench development using industry-standard EDA tools.',
        highlights: ['RTL design & synthesis flow', 'Self-checking testbench creation', 'GDSII sign-off concepts'],
        whatToBring: 'Laptop (recommended), Notebook & pen',
    },
    fpga: {
        name: 'FPGA Interfacing Workshop', short: 'FPGA Workshop', day: 1, icon: CircuitBoard,
        time: '1:30 PM – 4:30 PM', venue: 'VLSI Lab, CHARUSAT',
        description: 'Get hands-on with FPGA interfacing techniques, learning peripheral integration and real-time hardware programming on industry-used FPGA development boards.',
        highlights: ['FPGA peripheral interfacing', 'Real-time hardware programming', 'Hands-on lab sessions with boards'],
        whatToBring: 'Laptop (recommended), Notebook & pen',
    },
    expertInsights: {
        name: 'Expert Insights: VLSI vs Embedded', short: 'Expert Insights', day: 2, icon: Lightbulb,
        time: '9:30 AM – 11:30 AM', venue: 'Seminar Hall, CHARUSAT',
        description: 'An expert-led technical session exploring the differences, opportunities, and career paths in VLSI design vs Embedded Systems, helping you chart your specialisation.',
        highlights: ['Industry speaker panel', 'VLSI vs Embedded career comparison', 'Live Q&A with domain experts'],
        whatToBring: 'College ID, Questions for the speaker',
    },
    sharkTank: {
        name: 'Silicon Shark Tank', short: 'Shark Tank', day: 2, icon: Rocket,
        time: '12:30 PM – 4:30 PM', venue: 'Seminar Hall, CHARUSAT',
        description: 'Pitch your semiconductor startup idea to a panel of industry investors and mentors. Top teams win prizes and mentorship opportunities in this high-energy business competition.',
        highlights: ['Multiple pitch rounds', 'Panel of investor judges', 'Cash prizes & mentorship for top teams'],
        whatToBring: 'Pitch deck / presentation, Laptop',
    },
    aiInVlsi: {
        name: 'AI-Powered VLSI: Next-Gen Design Verification', short: 'AI in VLSI', day: 3, icon: Bot,
        time: '9:30 AM – 11:00 AM', venue: 'Main Auditorium, CHARUSAT',
        description: 'Explore how Artificial Intelligence is transforming VLSI design and verification, covering AI-driven EDA tools, ML-based testing, and the future of next-gen chip design.',
        highlights: ['AI-driven EDA & automation tools', 'ML-based design verification', 'Future of next-gen chip design'],
        whatToBring: 'College ID, Notebook & pen',
    },
    treasureHunt: {
        name: 'Silicon Jackpot (Treasure Hunt)', short: 'Treasure Hunt', day: 3, icon: Trophy,
        time: 'Timing announced on Day 3 morning', venue: 'Campus-wide, CHARUSAT',
        description: 'An exciting team-based treasure hunt with semiconductor-themed puzzles hidden across campus. Test your knowledge, speed, and teamwork!',
        highlights: ['Team-based puzzle solving', 'Campus-wide clue hunt', 'Prizes for top 3 teams'],
        whatToBring: 'Team of 3–4 members, College ID',
    },
    silentGallery: {
        name: 'Silicon Silent Gallery', short: 'Silent Gallery', day: 3, icon: Frame,
        time: 'Timing announced on Day 3 morning', venue: 'Exhibition Hall, CHARUSAT',
        description: 'A curated silent poster presentation where participants showcase their research and project work in semiconductor, VLSI, or embedded domains. Judges evaluate and award top posters.',
        highlights: ['Poster presentation format', 'Expert judges panel', 'Awards for top 3 entries'],
        whatToBring: 'A1/A0 printed poster, Registration ID',
    },
};

export const DAYS = [
    { day: 1, label: 'Day 1', date: 'Tue, 17 March' },
    { day: 2, label: 'Day 2', date: 'Wed, 18 March' },
    { day: 3, label: 'Day 3', date: 'Thu, 19 March' },
];

/** Event keys the participant is enrolled in, in schedule order. */
export const enrolledKeys = (user) => {
    const ec = user?.eventChoices || {};
    return [
        ec.panelDiscussion && 'panelDiscussion',
        ec.day1Workshop === 'rtl-gds' && 'rtl-gds',
        ec.day1Workshop === 'fpga' && 'fpga',
        ec.expertInsights && 'expertInsights',
        ec.sharkTank && 'sharkTank',
        ec.aiInVlsi && 'aiInVlsi',
        ec.treasureHunt && 'treasureHunt',
        ec.silentGallery && 'silentGallery',
    ].filter(Boolean);
};

/** Announcements meant for everyone or for one of the participant's events. */
export const visibleAnnouncements = (announcements, user) => {
    const keys = new Set(enrolledKeys(user));
    return announcements.filter(a => !a.targetEvent || keys.has(a.targetEvent));
};

export const formatDate = (raw) => {
    if (!raw) return '';
    const d = new Date(raw);
    return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};
