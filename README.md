<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="assets/hero-light.png" />
  <img src="assets/hero-light.png" alt="FocusMetamorphosis banner showing the four focus stages from egg to butterfly" width="100%" />
</picture>

<h3>FocusMetamorphosis</h3>
<p>A calm, uncluttered React focus timer pairing a 4-stage metamorphosis progress ring with persistent tasks and opt-in TensorFlow.js attention tracking.</p>

<p>
  <a href="https://github.com/husain-saifee/focus-metamorphosis/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/husain-saifee/focus-metamorphosis/ci.yml?branch=main&style=flat-square&color=2f6f55&label=CI" alt="CI Status" /></a>
  <a href="https://github.com/husain-saifee/focus-metamorphosis/blob/main/LICENSE"><img src="https://img.shields.io/github/license/husain-saifee/focus-metamorphosis?style=flat-square&color=2f6f55" alt="MIT License" /></a>
  <a href="https://github.com/husain-saifee/focus-metamorphosis/commits/main"><img src="https://img.shields.io/github/last-commit/husain-saifee/focus-metamorphosis?style=flat-square&color=2f6f55" alt="Last Commit" /></a>
  <a href="https://github.com/husain-saifee/focus-metamorphosis"><img src="https://img.shields.io/github/repo-size/husain-saifee/focus-metamorphosis?style=flat-square&color=2f6f55" alt="Repo Size" /></a>
  <img src="https://img.shields.io/badge/React-18.2.0-2f6f55?style=flat-square" alt="React 18.2.0" />
  <img src="https://img.shields.io/badge/Vite-4.5.14-2f6f55?style=flat-square" alt="Vite 4.5.14" />
  <img src="https://img.shields.io/badge/TensorFlow.js-4.22.0-52a37d?style=flat-square" alt="TensorFlow.js 4.22.0" />
  <img src="https://img.shields.io/badge/Jest-29.7.0-52a37d?style=flat-square" alt="Jest 29.7.0" />
</p>

<p>
  <a href="#preview">Preview</a> ·
  <a href="#features">Features</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#quickstart">Quickstart</a> ·
  <a href="#usage--verification">Usage</a> ·
  <a href="#configuration">Configuration</a> ·
  <a href="#roadmap">Roadmap</a>
</p>

</div>

---

## What & Why

Focus timers often fight for your attention with loud dashboards, blinking badges, and mandatory camera prompts. FocusMetamorphosis keeps one tranquil sanctuary at the center of the screen: a botanical countdown paired with an organic four-stage metamorphosis ring (`Egg` → `Caterpillar` → `Chrysalis` → `Butterfly`). Task persistence and on-device webcam focus checks stay quiet until you need them.

## Preview

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/ui-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="assets/ui-light.png" />
  <img src="assets/ui-light.png" alt="FocusMetamorphosis main sanctuary interface in light and dark mode" width="100%" />
</picture>

*Main sanctuary view automatically adapting to OS light and dark preferences (`25:00` idle egg state in light mode; active `45m` session with checked task in dark mode).*

![Interactive browser walkthrough showing duration presets, timer start/pause, task completion, task creation, and quote cycling](assets/demo.gif)

*Real Chromium walkthrough: selecting the `15m` preset, running and pausing the countdown, checking off a task, adding a new task, and cycling the motivational quote.*

> [!NOTE]
> Webcam attention tracking is **opt-in** (`autoStart={false}` in `src/App.jsx`). The page never requests camera permissions or shows a blank video frame until you click **Enable Camera**.

## Features

- **Synchronized Metamorphosis Ring**: Clamped `[0, 1]` timer progress drives an accessible SVG arc (`role="progressbar"`) across four stage illustrations (`Egg`, `Caterpillar`, `Chrysalis`, `Butterfly`).
- **Validated Timer Controls**: `Start Focus` / `Resume` / `Pause`, `Reset`, quick `15m` / `25m` / `45m` presets, and inline `1–180` minute validation with automatic interval cleanup on unmount.
- **Persistent Task Checklist**: Add, toggle, and delete tasks with live completion count (`X of Y done`) saved in browser `localStorage`.
- **On-Device AI Attention Check**: Optional `@tensorflow-models/face-landmarks-detection` (`tfjs` runtime) evaluates absence, head yaw turn offset, and eye closure locally in the browser; falls back cleanly when camera hardware or permissions are absent.
- **Quiet Toast Feedback**: Deduplicated, auto-dismissing notifications alert you on session completion or sustained attention loss without overlapping your workspace.

## Architecture

```mermaid
flowchart TD
  App["App (Shared Progress & Notification Queue)"]
  Timer["Timer (Interval, Presets, Validation)"]
  Ring["MetamorphosisCircle (SVG Arc & 4 Stages)"]
  Cam["WebcamFeed (Opt-In MediaStream & Detector)"]
  Detector["focusDetector (EAR & Head-Turn Math)"]
  Tasks["Tasks (Checklist & localStorage)"]
  Quote["Quote (Deterministic Cycle)"]
  Toasts["Notifications (Auto-Dismiss Toasts)"]

  Timer -->|"progress [0..1]"| App
  Timer -->|"onComplete"| App
  App -->|"progress"| Ring
  Cam -->|"video frame"| Detector
  Detector -->|"status / alert"| Cam
  Cam -->|"onNotify"| App
  App -->|"messages + onDismiss"| Toasts
  App --> Quote
  App --> Tasks
```

Attention heuristics in [`src/utils/focusDetector.js`](src/utils/focusDetector.js) evaluate 468 facial keypoints locally using Eye Aspect Ratio (EAR) and normalized horizontal nose-tip offset:

$$\text{EAR} = \frac{\|p_{\text{upper}} - p_{\text{lower}}\|_2}{\|p_{\text{outer}} - p_{\text{inner}}\|_2}, \qquad \text{YawOffset} = \frac{|x_{\text{nose}} - \frac{1}{2}(x_{\text{left}} + x_{\text{right}})|}{\frac{1}{2}|x_{\text{right}} - x_{\text{left}}|}$$

## Quickstart

**Prerequisites**: Node.js `>= 20` (tested on `v22.13.1`) and npm `>= 10` (tested on `11.1.0`).

```sh
git clone https://github.com/husain-saifee/focus-metamorphosis.git
cd focus-metamorphosis
npm ci
npm run dev
```

Open the local Vite URL printed in your terminal (default `http://localhost:5173`).

<details>
<summary>Windows PowerShell & Production Preview Commands</summary>

```powershell
# PowerShell or POSIX: install exact lockfile dependencies
npm ci
npm run lint
npm test
npm run build
npm run preview
```

</details>

## Usage & Verification

| Action | Shortcut / Input | Result |
|---|---|---|
| Add task | Type task title and press <kbd>Enter</kbd> | Trims input, ignores blanks, appends to checklist & `localStorage` |
| Edit duration | Click duration pill (e.g. `25m`), pick preset or enter `1–180` | Resets countdown to chosen minutes; press <kbd>Esc</kbd> to cancel |
| Start / Pause | Click **Start Focus** / **Pause** (or <kbd>Tab</kbd> + <kbd>Space</kbd>) | Advances countdown and updates metamorphosis ring every second |
| Toggle AI check | Click **Enable Camera** in top bar | Loads local TensorFlow.js mesh detector; **Pause Camera** stops all media tracks |

![Terminal output showing all 8 Jest suites (38 tests) passing and Vite production build output](assets/tests-build.png)

*Captured verbatim output from clean-room `npm test` (`8` suites, `38` tests) and `npm run build` (`823` modules).*

![Stage progression bands, production dist asset sizes, and clean-room test and lint metrics](assets/metrics-overview.png)

*Measured stage thresholds, production `dist/` asset footprint, and clean-room verification metrics.*

<details>
<summary>Clean-room verification log (fresh clone: npm ci, lint, test, build)</summary>

```text
> npm ci
added 674 packages, and audited 675 packages in 1m

> npm run lint
> eslint "src/**/*.{js,jsx}" "tests/**/*.{js,jsx}"
(exit 0 — 0 errors, 0 warnings)

> npm test
PASS tests/WebcamFeed.test.jsx (10.901 s)
PASS tests/Timer.test.jsx (11.188 s)
PASS tests/App.test.js (11.839 s)
PASS tests/focusDetector.test.js
PASS tests/Tasks.test.jsx
PASS tests/MetamorphosisCircle.test.jsx
PASS tests/Notifications.test.jsx
PASS tests/Quote.test.jsx

Test Suites: 8 passed, 8 total
Tests:       38 passed, 38 total
Time:        23.782 s

> npm run build
vite v4.5.14 building for production...
✓ 823 modules transformed.
dist/index.html                           0.70 kB │ gzip:   0.48 kB
dist/assets/caterpillar-5a52bbfd.png     12.30 kB
dist/assets/chrysalis-388641c5.png       13.33 kB
dist/assets/egg-c9082ee0.png             17.52 kB
dist/assets/butterfly-3ff44003.png       21.19 kB
dist/assets/index-0244e1eb.css            9.86 kB │ gzip:   2.69 kB
dist/assets/index-de6d1cd5.js         1,530.40 kB │ gzip: 303.76 kB
✓ built in 22.17s
```

</details>

> [!IMPORTANT]
> The first time you enable the camera in a browser session, `@tensorflow-models/face-landmarks-detection` downloads TensorFlow Hub model weights over HTTPS; offline sessions fall back gracefully (`AI unavailable`) while keeping the timer and task checklist fully functional.[^1]

## Key Fixes Applied

```diff
- "identity-obj-proxy": "^4.0.0"            # ETARGET: version does not exist on npm
+ "identity-obj-proxy": "3.0.0"             # Pinned alongside package-lock.json

- public/index.html (no module script)      # Vite build failed: Could not resolve "index.html"
+ index.html (<script type="module" src="/src/index.jsx">)

- @tensorflow-models/facemesh (archived stub + 0-byte butterfly.png + missing stage PNGs)
+ @tensorflow-models/face-landmarks-detection + focusDetector.js + 4 crisp stage PNGs
```

## Configuration

| Component / Module | Setting | Default | Behavior |
|---|---|---|---|
| `Timer` | `initialMinutes` | `25` | Clamped integer minutes (`1–180`), quick presets `15m` / `25m` / `45m` |
| `WebcamFeed` | `autoStart` | `false` (in `App`) | Opt-in camera monitoring; stops all `MediaStream` tracks on pause/unmount |
| `focusDetector` | `headTurnThreshold` | `0.45` | Normalized nose offset above which `"Looking away"` triggers |
| `focusDetector` | `eyeClosedThreshold` | `0.18` | Average EAR below which `"Eyes closed"` triggers |
| `WebcamFeed` | `analysisIntervalMs` | `500` | Frame polling interval; requires `2` consecutive alerts & `5s` cooldown |
| `Tasks` | `STORAGE_KEY` | `focusmetamorphosis.tasks.v1` | Safe `localStorage` persistence with fallback to 2 starter tasks |
| `App` | `NOTIFICATION_TIMEOUT_MS` | `4000` | Auto-dismiss delay (ms) with deduplicated queue (max `4` toasts) |

## File Tree

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml
│   │   └── feature_request.yml
│   ├── workflows/ci.yml
│   ├── dependabot.yml
│   └── pull_request_template.md
├── assets/
│   ├── demo.gif
│   ├── hero-dark.png
│   ├── hero-light.png
│   ├── metrics-overview.png
│   ├── social-card.png
│   ├── tests-build.png
│   ├── ui-dark.png
│   └── ui-light.png
├── src/
│   ├── assets/
│   │   ├── butterfly.png
│   │   ├── caterpillar.png
│   │   ├── chrysalis.png
│   │   └── egg.png
│   ├── components/
│   │   ├── MetamorphosisCircle.jsx
│   │   ├── Notifications.jsx
│   │   ├── Quote.jsx
│   │   ├── Tasks.jsx
│   │   ├── Timer.jsx
│   │   └── WebcamFeed.jsx
│   ├── utils/focusDetector.js
│   ├── App.jsx
│   ├── index.jsx
│   └── styles.css
├── tests/
│   ├── __mocks__/fileMock.js
│   ├── App.test.js
│   ├── MetamorphosisCircle.test.jsx
│   ├── Notifications.test.jsx
│   ├── Quote.test.jsx
│   ├── Tasks.test.jsx
│   ├── Timer.test.jsx
│   ├── WebcamFeed.test.jsx
│   └── focusDetector.test.js
├── .editorconfig
├── .eslintrc.json
├── .gitattributes
├── .gitignore
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── SECURITY.md
├── babel.config.cjs
├── index.html
├── jest.config.js
├── package-lock.json
├── package.json
└── vite.config.js
```

## Testing

```sh
npm run lint
npm test
npm run build
```

All `8` Jest suites (`38` tests) run against `jsdom` with `@testing-library/react`, covering deterministic quote rendering, clamped progress boundaries (`NaN`, `< 0`, `0.33`, `0.66`, `1`), timer lifecycle & validation, task persistence, notification dismissal, focus landmark geometry, and webcam permission/cleanup safety.

## Roadmap

- [ ] Split TensorFlow.js into a lazy `import()` chunk so the initial JS bundle stays under Vite's `500 kB` threshold
- [ ] Add an optional gentle Web Audio chime on session completion
- [ ] Add keyboard shortcuts (`Space` to start/pause when focus is outside text inputs)
- [ ] Bundle face-landmarks weights locally or add an optional offline service worker

## Stack

| Layer | Package | Pinned Version |
|---|---|---|
| UI | `react` / `react-dom` | `18.2.0` |
| Bundler | `vite` / `@vitejs/plugin-react` | `4.5.14` / `4.7.0` |
| Vision AI | `@tensorflow-models/face-landmarks-detection` | `1.0.6` |
| ML Runtime | `@tensorflow/tfjs-core` / `tfjs-backend-webgl` | `4.22.0` |
| Testing | `jest` / `@testing-library/react` | `29.7.0` / `14.3.1` |
| Linting | `eslint` / `eslint-plugin-react` | `8.57.1` / `7.37.5` |

## Contributing & License

Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Licensed under the [MIT License](LICENSE).

[^1]: Headless Chromium preview smoke tests verify zero console/page errors with camera off; live TFHub inference depends on browser WebGL support, user camera permission, and network access to TFHub.
