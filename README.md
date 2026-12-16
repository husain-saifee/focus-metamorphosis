# FocusMetamorphosis

A calm, distraction-free React + Vite focus timer featuring a 4-stage metamorphosis progress ring (`Egg → Caterpillar → Chrysalis → Butterfly`), persistent task checklist, motivational quotes, and opt-in TensorFlow.js webcam attention monitoring.

## Features

- **Calm Focus Sanctuary**: Centered countdown timer (`15m` / `25m` / `45m` presets + `1–180m` custom duration) synchronized with an SVG progress ring and 4-stage artwork.
- **Persistent Task Checklist**: Add, complete, and remove focus tasks with completion tracking and automatic `localStorage` persistence.
- **Opt-In AI Attention Check**: Optional TensorFlow.js (`@tensorflow-models/face-landmarks-detection`) webcam monitor detects face absence, turned head, and closed eyes without cluttering the screen when turned off.
- **Quiet Light & Dark Themes**: Botanical sage light palette and matching dark mode via `prefers-color-scheme`, responsive across desktop and mobile.
- **Gentle Notifications**: Auto-dismissing toast alerts for timer completion and webcam attention warnings.

## Quickstart

Prerequisite: **Node.js >= 20**

```sh
npm ci
npm run dev
```

## Scripts

```sh
npm test       # Run Jest + React Testing Library suite
npm run lint   # Run ESLint across src/ and tests/
npm run build  # Build production bundle into dist/
npm run preview
```

## Project Structure

```text
.
├── .github/workflows/ci.yml
├── .eslintrc.json
├── .gitattributes
├── .gitignore
├── LICENSE
├── README.md
├── babel.config.cjs
├── index.html
├── jest.config.js
├── package-lock.json
├── package.json
├── vite.config.js
├── src/
│   ├── App.jsx
│   ├── index.jsx
│   ├── styles.css
│   ├── assets/
│   │   ├── egg.png
│   │   ├── caterpillar.png
│   │   ├── chrysalis.png
│   │   └── butterfly.png
│   ├── components/
│   │   ├── MetamorphosisCircle.jsx
│   │   ├── Notifications.jsx
│   │   ├── Quote.jsx
│   │   ├── Tasks.jsx
│   │   ├── Timer.jsx
│   │   └── WebcamFeed.jsx
│   └── utils/
│       └── focusDetector.js
└── tests/
    ├── __mocks__/fileMock.js
    ├── App.test.js
    ├── MetamorphosisCircle.test.jsx
    ├── Notifications.test.jsx
    ├── Quote.test.jsx
    ├── Tasks.test.jsx
    ├── Timer.test.jsx
    ├── WebcamFeed.test.jsx
    └── focusDetector.test.js
```

## License

MIT
