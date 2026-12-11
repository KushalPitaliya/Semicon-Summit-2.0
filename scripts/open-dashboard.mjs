/**
 * npm run dash:<who> — opens a dashboard of the LOCAL test site, already signed in.
 * Needs `npm run test-env` running in another terminal. See TESTING.md.
 *
 *   npm run dash:male         participant, male avatar
 *   npm run dash:female       participant, female avatar
 *   npm run dash:faculty      faculty, Dr. Upesh Patel
 *   npm run dash:faculty2     faculty, Dr. Arpita Patel
 *   npm run dash:coordinator  coordinator
 */
import { openInBrowser } from './open-url.mjs';

const ACCOUNTS = ['male', 'female', 'faculty', 'faculty2', 'coordinator'];
const who = process.argv[2];

if (!ACCOUNTS.includes(who)) {
    console.error(`Choose one of: ${ACCOUNTS.join(', ')}  (e.g. npm run dash:male)`);
    process.exit(1);
}

// Make sure the test environment is running before opening the browser
try {
    await fetch('http://localhost:3002/login-as/__ping', { signal: AbortSignal.timeout(2000) });
} catch {
    console.error('The test environment is not running. Start it first with:  npm run test-env');
    process.exit(1);
}

const url = `http://localhost:5173/__test/login-as/${who}`;
openInBrowser(url);
console.log(`Opening the ${who} dashboard: ${url}`);
