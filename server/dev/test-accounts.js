/**
 * Test data for the LOCAL test environment only (npm run test-env).
 * These accounts exist only in a temporary in-memory database that is
 * created fresh every time the test environment starts. They never touch
 * the live database, and these passwords work nowhere else.
 */

const TEST_PASSWORDS = {
    faculty: 'Faculty#Test2026',
    coordinator: 'Coord#Test2026',
    participant: 'Particip#Test2026',
};

const users = [
    // Faculty are named after Organizing Committee members so the dashboard
    // shows their committee photo (local test data only)
    {
        name: 'Dr. Upesh Patel',
        email: 'faculty@test.local',
        password: TEST_PASSWORDS.faculty,
        role: 'faculty',
        gender: 'male',
        phone: '9000000001',
        college: 'CHARUSAT',
        department: 'Electronics & Communication',
        verificationStatus: 'approved',
        paymentStatus: 'completed',
    },
    {
        name: 'Dr. Arpita Patel',
        email: 'faculty2@test.local',
        password: TEST_PASSWORDS.faculty,
        role: 'faculty',
        gender: 'female',
        phone: '9000000005',
        college: 'CHARUSAT',
        department: 'Electronics & Communication',
        verificationStatus: 'approved',
        paymentStatus: 'completed',
    },
    {
        name: 'Test Coordinator',
        email: 'coordinator@test.local',
        password: TEST_PASSWORDS.coordinator,
        role: 'coordinator',
        phone: '9000000002',
        college: 'CHARUSAT',
        department: 'Electronics & Communication',
        verificationStatus: 'approved',
        paymentStatus: 'completed',
    },
    {
        name: 'Test Participant',
        email: 'participant@test.local',
        password: TEST_PASSWORDS.participant,
        role: 'participant',
        phone: '9000000003',
        college: 'CHARUSAT',
        department: 'Electronics & Communication',
        yearOfStudy: '3rd Year',
        gender: 'male',
        eventChoices: {
            day1Workshop: 'rtl-gds',
            panelDiscussion: true,
            expertInsights: true,
            aiInVlsi: true,
            sharkTank: false,
            treasureHunt: true,
            silentGallery: false,
        },
        verificationStatus: 'approved',
        paymentStatus: 'completed',
        paymentAmount: 299,
        razorpayPaymentId: 'pay_TESTSEED0001',
        registrationId: 'SS26-001',
        verifiedAt: new Date(),
    },
    {
        name: 'Test Participant Two',
        email: 'participant2@test.local',
        password: TEST_PASSWORDS.participant,
        role: 'participant',
        phone: '9000000004',
        college: 'CHARUSAT',
        department: 'Electronics & Communication',
        yearOfStudy: '2nd Year',
        gender: 'female',
        eventChoices: {
            day1Workshop: 'fpga',
            panelDiscussion: false,
            expertInsights: true,
            aiInVlsi: false,
            sharkTank: true,
            treasureHunt: true,
            silentGallery: true,
        },
        verificationStatus: 'approved',
        paymentStatus: 'completed',
        paymentAmount: 299,
        razorpayPaymentId: 'pay_TESTSEED0002',
        registrationId: 'SS26-002',
        verifiedAt: new Date(),
    },
];

const announcements = [
    {
        title: 'Welcome to the test environment',
        content: 'This announcement exists only in the local test database. Post your own from the faculty or coordinator dashboard to see how participants receive them.',
        role: 'faculty',
    },
    {
        title: 'Workshop lab assignments',
        content: 'RTL & Testbench participants report to Lab 1, Verilog & FPGA participants to Lab 2. (Sample announcement.)',
        role: 'coordinator',
    },
];

module.exports = { TEST_PASSWORDS, users, announcements };
