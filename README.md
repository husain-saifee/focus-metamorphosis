<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="assets/hero-light.png" />
  <img src="assets/hero-light.png" alt="FocusMetamorphosis — Grow wings while you work" width="100%" />
</picture>

<p>
  <strong>Focus long enough to grow wings.</strong><br />
  A calm React Pomodoro sanctuary where every deep-work session evolves from <em>Egg</em> to <em>Butterfly</em> — with persistent tasks and an optional, on-device AI Focus Guard.
</p>

<p>
  <a href="https://github.com/husain-saifee/focus-metamorphosis/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/husain-saifee/focus-metamorphosis/ci.yml?branch=main&style=flat-square&color=2f6f55&label=CI" alt="CI Status" /></a>
  <a href="https://github.com/husain-saifee/focus-metamorphosis/blob/main/LICENSE"><img src="https://img.shields.io/github/license/husain-saifee/focus-metamorphosis?style=flat-square&color=2f6f55" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/React-18.2-2f6f55?style=flat-square" alt="React 18.2" />
  <img src="https://img.shields.io/badge/TensorFlow.js-4.22-52a37d?style=flat-square" alt="TensorFlow.js 4.22" />
</p>

<p>
  <a href="#the-4-stages">4 Stages</a> ·
  <a href="#in-action">In Action</a> ·
  <a href="#focus-guard-opt-in-ai">Focus Guard</a> ·
  <a href="#run-it-locally">Run Locally</a> ·
  <a href="#roadmap">Roadmap</a>
</p>

</div>

---

Most timers scream at you with cluttered dashboards, red countdowns, and telemetry. **FocusMetamorphosis** strips the screen down to one quiet breathing ring, a task card that remembers what you checked off, and a tiny creature that hatches and transforms as your minutes tick down.

## The 4 Stages

| <img src="src/assets/egg.png" width="76" alt="Egg stage" /> | <img src="src/assets/caterpillar.png" width="76" alt="Caterpillar stage" /> | <img src="src/assets/chrysalis.png" width="76" alt="Chrysalis stage" /> | <img src="src/assets/butterfly.png" width="76" alt="Butterfly stage" /> |
| :---: | :---: | :---: | :---: |
| **Egg** · `0–32%` | **Caterpillar** · `33–65%` | **Chrysalis** · `66–99%` | **Butterfly** · `100%` |
| Set one clear task and press start. | Momentum builds; keep going. | Quiet stretch before the finish line. | Session complete — wings unlocked. |

## In Action

![FocusMetamorphosis interactive walkthrough evolving from Egg through Butterfly while checking off tasks](assets/demo.gif)

*Picking a duration, evolving through all four stages, ticking off tasks, adding a new one, and cycling quotes.*

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/ui-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="assets/ui-light.png" />
  <img src="assets/ui-light.png" alt="FocusMetamorphosis interface automatically matching OS dark and light themes" width="100%" />
</picture>

*Adapts automatically to your OS color scheme (`Egg · 0%` ready state in light mode, mid-sprint `Chrysalis · 72%` in dark mode).*

## Why It Feels Good to Use

- **Zero clutter by design** — One central sanctuary instead of six corner widgets fighting for your eyes.
- **Instant sprints** — One-click `15m`, `25m`, or `45m` presets, or any custom block from `1` to `180` minutes (<kbd>Esc</kbd> cancels anytime).
- **Tasks that stick around** — Add with <kbd>Enter</kbd>, track `X of Y done`, and keep your list across reloads via `localStorage`.
- **Quiet encouragement** — Soft toast notifications celebrate finished sprints without hijacking the screen.

## Focus Guard (Opt-In AI)

Want accountability when your eyes wander off-screen? Click **Enable Camera** in the top bar. Everything runs **100% locally in your browser** via TensorFlow.js (`@tensorflow-models/face-landmarks-detection`) — no server, no uploads, and when it's `Off`, not even a camera permission popup fires.

| Signal | What triggers it | Gentle nudge |
|---|---|---|
| **Focused** | Centered face, open eyes | Stays quiet in the background |
| **Looking away** | Head turned past `0.45` normalized yaw | `"Please face the screen to stay focused!"` |
| **Eyes closed** | Average Eye Aspect Ratio `< 0.18` | `"Stay alert! Eyes appear closed."` |
| **No face detected** | Stepped away from desk (`2` frames) | `"No face detected! Stay in frame to keep focusing."` |

> [!TIP]
> Hit **Pause Camera** anytime to immediately stop every `MediaStream` track and dispose the TF.js detector.

<details>
<summary>Under the hood — architecture & 468-landmark math</summary>

```mermaid
flowchart LR
  Timer["Timer"] -->|"progress + complete"| App["App"]
  App --> Ring["MetamorphosisCircle"]
  Cam["WebcamFeed"] -->|"frame"| Detector["focusDetector"]
  Detector -->|"alert"| App
  App --> Toasts["Notifications"]
```

[`src/utils/focusDetector.js`](src/utils/focusDetector.js) evaluates 468 facial landmarks using Eye Aspect Ratio (EAR) and horizontal nose-tip symmetry:

$$\text{EAR} = \frac{\|p_{\text{upper}} - p_{\text{lower}}\|_2}{\|p_{\text{outer}} - p_{\text{inner}}\|_2}, \qquad \text{YawOffset} = \frac{|x_{\text{nose}} - \frac{1}{2}(x_{\text{left}} + x_{\text{right}})|}{\frac{1}{2}|x_{\text{right}} - x_{\text{left}}|}$$

</details>

## Run It Locally

Requires **Node.js `>= 20`**.

```sh
git clone https://github.com/husain-saifee/focus-metamorphosis.git
cd focus-metamorphosis
npm ci
npm run dev
```

<details>
<summary>Scripts, tests & stack (38/38 Jest tests passing)</summary>

```sh
npm run lint   # ESLint across src/ and tests/ (0 errors)
npm test       # Jest + React Testing Library (8 suites, 38/38 passing)
npm run build  # Vite production bundle into dist/
npm run preview
```

| Layer | Choice |
|---|---|
| UI | `react@18.2.0` + custom CSS variables (light & dark) |
| Bundler | `vite@4.5.14` |
| Vision AI | `@tensorflow-models/face-landmarks-detection@1.0.6` + `@tensorflow/tfjs-backend-webgl@4.22.0` |
| Testing | `jest@29.7.0` + `@testing-library/react@14.3.1` |

*Note: Enabling the camera for the first time downloads TFHub model weights over HTTPS; offline sessions fall back cleanly while keeping the timer and tasks running.*

</details>

## Roadmap

- [ ] Lazy-load TensorFlow.js so the initial JS chunk drops well below `500 kB`
- [ ] Optional soft Web Audio chime when your butterfly hatches
- [ ] Global <kbd>Space</kbd> shortcut to start or pause when not typing a task
- [ ] Cache face-landmarks weights locally for 100% offline Focus Guard

## Contributing & License

Pull requests and ideas are welcome in [CONTRIBUTING.md](CONTRIBUTING.md) (see [SECURITY.md](SECURITY.md) for privacy/security notes). Released under the [MIT License](LICENSE).
