# Three-Card Arcana

An interactive three-card tarot reading web application built with React and Vite. Explore the symbolic meanings of tarot through a past, present, and future reading.

## Project status

Planned — initial repository setup. Features and installation instructions describe the intended application and will be updated as development progresses.

## Features

- [ ] Draw three unique random tarot cards from a 78-card deck.
- [ ] Assign cards to past, present, and future positions.
- [ ] Support upright and reversed card meanings.
- [ ] Display card artwork, names, and interpretations.
- [ ] Generate a combined reading using rule-based interpretations.
- [ ] Reset the reading and draw again.
- [ ] Handle API loading and error states.
- [ ] Provide a responsive and accessible interface.
- [ ] Add card reveal animations.

## Technology stack

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface |
| Vite | Development server and build tooling |
| JavaScript | Application logic |
| Tailwind CSS | Responsive styling |
| Fetch API | HTTP requests |
| Tarot API | Card metadata and meanings |
| ESLint | Code quality |
| Git and GitHub | Version control |
| Vercel | Planned deployment |

## How it works

1. Retrieve and validate tarot card data.
2. Shuffle a copy of the deck using the Fisher–Yates algorithm.
3. Select three distinct cards without replacement.
4. Randomly assign upright or reversed orientations.
5. Interpret each card according to its position and orientation.
6. Combine the interpretations into a reflective reading.

The past represents previous influences, the present represents current circumstances, and the future represents possible directions rather than guaranteed outcomes.

## Proposed project structure

```text
tarot-arcana/
├── public/
│   └── images/
│       └── cards/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── TarotCard.jsx
│   │   ├── CardSpread.jsx
│   │   └── ReadingResult.jsx
│   ├── hooks/
│   │   └── useTarotReading.js
│   ├── services/
│   │   └── tarotApi.js
│   ├── utils/
│   │   ├── shuffleDeck.js
│   │   └── generateReading.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
├── LICENSE
└── README.md
```

## Getting started

These commands apply after the React application has been initialized and committed.

### Prerequisites

- Node.js 22.12+ or a newer supported LTS release
- npm
- Git
- A code editor such as Visual Studio Code

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/tarot-arcana.git
cd tarot-arcana
npm install
npm run dev
```

Open `http://localhost:5173` or the URL printed by Vite. Replace `YOUR_USERNAME` with your GitHub username.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check code quality |

## API integration

Candidate provider: [Tarot API](https://tarotapi.dev/).

The API provider, endpoints, availability, response schema, and usage terms will be verified during integration. Card artwork may require a separate source. Only appropriately licensed artwork will be included, with attribution where required. API credentials, if needed, must not be committed or exposed in client-side code.

## Development roadmap

- [ ] Phase 1 — GitHub repository setup
- [ ] Phase 2 — Local development environment
- [ ] Phase 3 — React and Vite initialization
- [ ] Phase 4 — React fundamentals
- [ ] Phase 5 — Project architecture
- [ ] Phase 6 — Tailwind CSS setup
- [ ] Phase 7 — Static user interface
- [ ] Phase 8 — Tarot API integration
- [ ] Phase 9 — Random card drawing logic
- [ ] Phase 10 — Tarot card components
- [ ] Phase 11 — Reading engine
- [ ] Phase 12 — Application state and error handling
- [ ] Phase 13 — Animations and responsive design
- [ ] Phase 14 — Testing and refactoring
- [ ] Phase 15 — Deployment and documentation

## Testing

Planned checks include unique card selection, orientation handling, correct position assignment, incomplete API data, network errors, resetting readings, keyboard accessibility, and mobile layouts.

## Future enhancements

- Daily tarot card readings
- Custom questions and alternative spreads
- Reading history using local storage
- Card encyclopedia
- Optional AI-assisted interpretations through a secure backend

## Deployment

The application is intended to be deployed on Vercel using the Vite build command `npm run build` and output directory `dist`. A live demo link will be added after deployment.

## Learning objectives

Practice React components, JSX, props, state, hooks, conditional rendering, asynchronous requests, reusable JavaScript functions, responsive design, and Git workflows.

## Disclaimer

Tarot Arcana is an educational and entertainment project intended for personal reflection. Tarot readings are not factual predictions or substitutes for professional medical, legal, financial, or psychological advice.

## License

MIT — see the LICENSE file once added to the repository. Third-party data and artwork remain subject to their respective licenses.
