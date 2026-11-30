# UE Campus Hub: Team 2 MVP prototype

GUI Design and Web Optimization, Team 2 (Yuriy Rizoboyev, Abdullah Rashid, Mouaz Kashif, Arda Özdemir).

A responsive web app that shows what is happening today, your exams and grades, who handles what, where each request stands, your fees, your digital student ID, and maps of the UE campuses. It works on laptops (sidebar layout) and phones (bottom tabs) and can be installed to the home screen when hosted over https.

The app starts at a **sign-in screen**. There is no real sign-in: any email and password work, nothing typed is stored, and "Continue with Microsoft" signs in as the sample student.

Student prototype, not an official University of Europe app. Campus addresses are real; everything else (classes, rooms, contacts, the student ID) is sample data and connects to no university system.

## Run it

- **Locally:** open `index.html` in a browser. No install, no build step.
- **Online:** upload the folder to a GitHub repository and turn on GitHub Pages. Over https the app can be installed and opens offline (`sw.js`).

## Modules

Owners were decided at the team meeting on 29 November 2026. Each owner looks after the code file, the Figma frames, the usability target and the report section of their modules.

| Module | File | Owner | Test target |
| --- | --- | --- | --- |
| Login (first screen) | `js/modules/login.js` | Mouaz Kashif | T0 |
| Today (today, tomorrow, next 7 days) | `js/modules/today.js` | Mouaz Kashif | T1, T6 |
| Alerts (notifications) | `js/modules/notifications.js` | Mouaz Kashif | T2 |
| Who to ask | `js/modules/whoToAsk.js` | Abdullah Rashid | T3 |
| Requests | `js/modules/requests.js` | Arda Özdemir | T4 |
| Documents | `js/modules/documents.js` | Arda Özdemir | T5 |
| Digital student ID | `js/modules/studentId.js` | Yuriy Rizoboyev | T8 |
| Campus maps | `js/modules/maps.js` | Abdullah Rashid | T9 |
| Exams and grades | `js/modules/exams.js` | Arda Özdemir | T10 |
| Fees and payments | `js/modules/fees.js` | Abdullah Rashid | T11 |
| Settings | `js/modules/settings.js` | Yuriy Rizoboyev | |
| Shell, layout, design system | `index.html`, `css/app.css`, `js/ui.js`, `js/app.js` | Yuriy Rizoboyev | T7 (SUS) |
| Sample data and store | `js/data.js`, `js/store.js` | shared | |

## Rules so we do not break each other's work

1. Only edit your own module file. Ask in the tracker before changing a shared file.
2. Each module exposes `render(el)`. Read data from `CH.store.state`; change it only with the helpers in `js/store.js`.
3. Use `CH.ui.esc()` for every value you put into HTML.
4. Test at 390 px (phone) and 1366 px (laptop) wide, and with the keyboard (Tab, Enter, Escape).
5. Turn on **Test mode** (sidebar on laptop, More > Settings on phone) to run the usability tasks: simulate a cancellation, advance a request, reset data.

## Web optimization choices

- No framework and no images: about 100 KB of code before fonts.
- Two Google Fonts with `display=swap`; system fonts show first.
- Inline SVG icons and an SVG app icon; CSS only, no layout shift.
- Web app manifest and a small service worker for install and offline use.
- Semantic buttons and links, skip link, visible focus, `aria-current` on navigation, live region for alerts, `prefers-reduced-motion` respected, light and dark mode.

## Deploy it (free, about 5 minutes)

The app is a static site: no build step, no server. Any static host works.

**Option A: Vercel (recommended)**
1. Put this folder in a GitHub repository (github.com, New repository, "uploading an existing file", drag in all files and folders).
2. Go to vercel.com, sign in with GitHub, click **Add New**, then **Project**, and import the repository.
3. Framework preset: **Other**. Leave the build command empty. Output directory: leave as the project root.
4. Click **Deploy**. You get a link like `ue-campus-hub.vercel.app`. Every push to GitHub redeploys it.

Or from a terminal inside this folder: `npx vercel` (first time) and `npx vercel --prod` for the public link.

**Option B: Netlify Drop (no GitHub needed)**
Go to app.netlify.com/drop, log in, and drag this whole folder onto the page. You get a link at once.

**Option C: GitHub Pages**
In the repository: Settings, Pages, Source "Deploy from a branch", branch `main`, folder `/ (root)`. The link is `username.github.io/repository-name`.

After deploying, open the link on a phone and on a laptop, and on the phone use "Add to Home Screen" to install it like an app.
