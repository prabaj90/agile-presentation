# Agile Presentation React App

A single-page React application for building and demonstrating an end-to-end Software Engineering presentation focused on Agile from Planning to Delivery.

## 🚀 Overview

This app provides:
- Interactive Agile phase model (Planning → Delivery)
- Animated progress timeline with keyboard navigation
- Phase detail cards with speaker notes and takeaways
- CI/CD workflow simulator with Jenkins pipeline example
- Real-time examples for each phase and story points estimation
- Versioning decisions (major/minor/patch) in Release & Delivery
- PDF export per phase and complete model
- Presentation mode (full-screen, focused content)
- Recap quiz for audience engagement

## 🛠 Setup

1. Clone repository:

```bash
cd d:\PortfolioSetup\SE_Agile
cd agile-presentation
```

2. Install dependencies:

```bash
npm install
```

3. Run the app:

```bash
npm start
```

4. Open browser:

```
http://localhost:3000
```

## ✨ Main files

- `src/App.js` - main app logic, state, and UI
- `src/App.css` - styles, layout, transitions, presentation mode
- `public/index.html` - HTML container

## 🎯 Features

- `presentationMode` toggle
- Keyboard navigation (Left / Right)
- `moderatorMode` and speaker note popovers
- `timedMode` with auto-advance and countdown
- Jenkins pipeline visualization + script code example
- Phase takeaways and real-time examples
- Recap quiz with scoring
- Semantic versioning decision support
- Robust image fallback handling

## 📘 Usage

1. Choose a phase from timeline or cards.
2. View details, takeaways, and images.
3. Enable `presentation mode` for a slide-like view.
4. Use arrow keys to move phases.
5. Start pipeline simulator in Jenkins section.
6. Run recap quiz at the end of the session.
7. Export phase slides to PDF as needed.

## 🧩 Customize

- Edit phase data in `src/App.js`.
- Update visuals in `src/App.css`.
- Add more phases, workflows, or integration examples.

## 👍 Notes

- This app is built with React default tooling (Create React App).
- It is a demo/training tool and does not connect to live Jenkins or endpoints.
- Replace placeholder image URLs with your own assets for production.

## 🧪 Recommended commands

- Start in new port if in use: `set PORT=3002 && npm start`
- Test build: `npm run build`
- Run lint: `npm run lint` (if configured)

## 📜 License

MIT
