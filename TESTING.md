# Local test environment

Try the full participant journey (registration, payment step, login, dashboards and
profile) on your own computer, without touching the live site or the live database.

## Start it

Works from any terminal: VS Code's terminal, Windows Terminal or PowerShell.
First go to the project folder, then start it:

```powershell
cd "G:\My Drive\SS_2026\Semicon-Summit-2.0"
npm run test-env
```

(In VS Code with the project open, the terminal already starts in the project folder,
so `npm run test-env` alone is enough.)

The first run takes a few minutes: it installs the packages and downloads the database
engine once. After that it starts in a few seconds. When it prints **Test environment
ready**, your browser opens **http://localhost:5173** by itself. Nothing else opens.
To start without opening the browser: `npm run test-env -- --no-open`.

Everything runs on this computer only (localhost). Other devices on your network
can't reach it.

Stop it with **Ctrl+C** in the same terminal. That also deletes the test database, so every
start begins with the same clean data: anything you registered or changed is gone, and only
the test accounts below exist again.

**To keep your test data between restarts** (accounts you registered, announcements you
posted), start it with this instead:

```powershell
npm run test-env:keep
```

It reuses the database from the last `test-env:keep` run. Plain `npm run test-env` always
starts clean (and doesn't touch the kept data).

Only what you create **while running `test-env:keep`** is kept. An account registered
during a plain `npm run test-env` run is gone when that run stops, so register it again
under `test-env:keep`. At startup the terminal says which mode it's in, and in keep mode
it lists the accounts it kept.

## The live site

None of this reaches the live site. `scripts/`, `server/dev/` and the one-click sign-in
page are left out of what Vercel and Render run: registration stays closed, emails are
sent normally, and there are no test accounts or test pages.

## Test accounts

These exist only in the temporary test database (see `server/dev/test-accounts.js`):

| Role        | Email                    | Password            |
|-------------|--------------------------|---------------------|
| Faculty (Dr. Upesh Patel)  | `faculty@test.local`  | `Faculty#Test2026`  |
| Faculty (Dr. Arpita Patel) | `faculty2@test.local` | `Faculty#Test2026`  |
| Coordinator | `coordinator@test.local` | `Coord#Test2026`    |
| Participant | `participant@test.local` | `Particip#Test2026` |
| Participant (2nd) | `participant2@test.local` | `Particip#Test2026` |

## Open a dashboard without signing in

Keep `npm run test-env` running. Open a **second** terminal in the project folder and
type the one you want. It opens your browser already signed in:

```powershell
npm run dash:male
npm run dash:female
npm run dash:faculty
npm run dash:faculty2
npm run dash:coordinator
```

| Command | Dashboard |
|---------|-----------|
| `npm run dash:male`        | Participant (male avatar) |
| `npm run dash:female`      | Participant (female avatar) |
| `npm run dash:faculty`     | Faculty, Dr. Upesh Patel (committee photo) |
| `npm run dash:faculty2`    | Faculty, Dr. Arpita Patel (committee photo) |
| `npm run dash:coordinator` | Coordinator |

Nothing runs until you type one. You can also paste
`http://localhost:5173/__test/login-as/male` (or `female`, `faculty`, …) into the browser.
These only work in the test environment; the live site has no such page.

Each browser keeps one sign-in at a time, so opening another dashboard replaces the
previous one. To see two side by side, open the second in a private window by pasting
its address there.

## Trying a registration

1. Open **http://localhost:5173/register** (registration is open only here).
2. Fill in the form with made-up details.
3. On the payment step, the slider opens the **real Razorpay page**, so you can see it.
   **Don't pay there.**
4. Enter any made-up payment ID that starts with `pay_`, e.g. `pay_TEST001`
   (each ID works only once), and upload **any screenshot image** as the receipt.
5. You'll get a registration ID (SS26-003, SS26-004, …) and a password on screen.
   Log in with them to see that participant's dashboard and profile.
6. Log in as faculty or coordinator to see the new registration in their dashboards.

## Emails

Nothing is sent. Every email the site would send (login details, password resets,
announcements) is saved as an HTML file in `server/dev/outbox/`. Open one in a browser
to see exactly what the participant would receive.

## What doesn't work locally

- **Real payments:** to test payment properly you'd need a Razorpay test-mode link.
- **Gallery photo uploads** from the dashboards: they need the Cloudinary account details.

## How it works

- The project is on Google Drive, where npm installs fail, so `scripts/test-env.mjs`
  copies it to `%LOCALAPPDATA%\semicon-summit-test-env` and runs it from there.
  Changes to `src/`, `public/` and `index.html` are copied over while it runs, so the
  page updates. Restart it after changing anything in `server/` or the packages.
- `server/dev/test-server.js` runs the real backend against a temporary in-memory
  database, with registration open and emails saved instead of sent.
- None of this affects the live site: registration stays closed there, emails are
  sent normally, and the live database is never used.
