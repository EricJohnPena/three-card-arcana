# 🔮 Three-Card Arcana

Three-Card Arcana is a full-stack, AI-powered tarot reading web application that combines traditional three-card interpretations with personalized AI-generated insights. Built with React, Vite, and Tailwind CSS, it offers an interactive space for self-reflection, introspection, and personal exploration.

[![Live Demo](https://img.shields.io/badge/Live-Demo-d4af77)](https://three-card-arcana.vercel.app/)
![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![Vercel](https://img.shields.io/badge/Vercel-Deployed-black)
![Status](https://img.shields.io/badge/Status-Completed-success)

## 🌐 Live Demo

**[Visit Three-Card Arcana](https://three-card-arcana.vercel.app/)**

## 📖 About the Project

Three-Card Arcana began as a personal project to learn React and evolved into a complete web application featuring independent traditional and AI-powered reading engines, serverless APIs, persistent application state, distributed rate limiting, and automated testing.

The application randomly draws three unique cards from a 78-card tarot deck and interprets their orientations and positions.

| Position | Description                                                                     |
| -------- | ------------------------------------------------------------------------------- |
| Past     | Previous experiences and influences that shape the present.                     |
| Present  | Current circumstances, challenges, and opportunities.                           |
| Future   | Possible directions and themes for reflection, rather than factual predictions. |

## ✨ Features

### Traditional Tarot Readings

- Randomized three-card spreads using a 78-card deck.
- Upright and reversed orientations with corresponding meanings.
- Position-based interpretations, spread analysis, summaries, and guidance.
- External tarot data API with a bundled local deck fallback.

### AI-Powered Readings

- Optional personalized interpretations powered by Groq and GPT-OSS 20B.
- General, love, career, finances, and personal growth categories.
- Optional questions for contextual interpretations.
- Structured summaries, practical guidance, and reflection questions.
- Server-side prompt engineering using trusted card meanings and Zod validation.
- Loading indicators, cancellation, error feedback, caching, and cooldown handling.
- Traditional readings remain available when AI generation is unavailable.

### User Experience and Persistence

- Responsive tarot-inspired interface with a single face-down card before drawing.
- Automatic scrolling to the revealed spread after drawing.
- Direct navigation to traditional and AI readings, especially on mobile.
- Reading history, restoration, and persistent preferences using LocalStorage.
- Copy and share reading actions.
- Accessible controls, keyboard navigation, and reduced-motion support.

### Security and Reliability

- Server-side protection of API credentials.
- Request validation and structured response validation.
- Distributed per-client and application-wide rate limiting using Upstash Redis.
- Request size limits, timeouts, and graceful error handling.
- Automated unit, integration, and browser tests with continuous integration.

## 🛠️ Tech Stack

| Technology               | Purpose                                   |
| ------------------------ | ----------------------------------------- |
| React                    | Component-based frontend development      |
| Vite                     | Development server and production builds  |
| JavaScript               | Frontend and backend application logic    |
| Tailwind CSS             | Responsive styling                        |
| Lucide React             | Interface icons                           |
| Context API / useReducer | Shared state management                   |
| LocalStorage             | Reading history, preferences, and caching |
| Tarot API                | Tarot card data                           |
| Vercel Functions         | Serverless backend                        |
| GroqCloud / GPT-OSS 20B  | AI-generated interpretations              |
| Zod                      | Structured data validation                |
| Upstash Redis            | Distributed rate limiting                 |
| Vitest                   | Unit and integration testing              |
| React Testing Library    | Component testing                         |
| Playwright               | Desktop and mobile browser testing        |
| ESLint                   | Static analysis and code quality          |
| npm                      | Dependency management                     |
| Git / GitHub             | Version control and source hosting        |
| GitHub Actions           | Continuous integration                    |
| Vercel                   | Production hosting and deployment         |

## 🚀 Getting Started

### Prerequisites

- Node.js 22 (recommended to match CI)
- npm and Git
- Visual Studio Code or another code editor
- Vercel CLI for full-stack local development
- Groq and Upstash accounts for live AI generation

### Installation

```bash
git clone https://github.com/EricJohnPena/three-card-arcana.git
cd three-card-arcana
npm ci
```

Start the frontend development server:

```bash
npm run dev
```

Open `http://localhost:5173` or the URL displayed in your terminal. Traditional readings can be developed without live AI credentials. Vite alone does not execute the Vercel serverless API.

### Environment Variables

Copy `.env.example` to `.env` and configure the following variables:

```dotenv
VITE_TAROT_API_URL=https://tarotapi.dev/api/v1
GROQ_API_KEY=
GROQ_MODEL=openai/gpt-oss-20b
AI_ENABLED=false
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
RATE_LIMIT_NAMESPACE=three-card-arcana:development
RATE_LIMIT_IP_SECRET=
```

| Variable                   | Description                                    |
| -------------------------- | ---------------------------------------------- |
| `VITE_TAROT_API_URL`       | Public tarot data API base URL                 |
| `GROQ_API_KEY`             | Private Groq API credential                    |
| `GROQ_MODEL`               | AI model identifier                            |
| `AI_ENABLED`               | Enables live AI generation when set to `true`  |
| `UPSTASH_REDIS_REST_URL`   | Redis REST endpoint                            |
| `UPSTASH_REDIS_REST_TOKEN` | Private Redis credential                       |
| `RATE_LIMIT_NAMESPACE`     | Environment-specific Redis key namespace       |
| `RATE_LIMIT_IP_SECRET`     | Private secret used to hash client identifiers |

Never commit private environment files or expose credentials through variables prefixed with `VITE_`. Keep `.env.example` free of actual secrets.

### Full-Stack Development

Install and configure the Vercel CLI:

```bash
npm install -g vercel
vercel login
vercel link
npm run dev:full
```

Open `http://localhost:3000` or the URL shown by Vercel. To enable live AI, configure valid Groq and Redis credentials and set `AI_ENABLED=true`. Restart the development server after changing environment variables.

## 📋 Available Scripts

| Command                   | Description                                        |
| ------------------------- | -------------------------------------------------- |
| `npm ci`                  | Installs dependencies from the lockfile            |
| `npm run dev`             | Starts the Vite development server                 |
| `npm run dev:full`        | Starts frontend and serverless backend development |
| `npm run build`           | Generates the production build                     |
| `npm run preview`         | Previews the frontend production build             |
| `npm run lint`            | Runs ESLint                                        |
| `npm run test`            | Runs unit and integration tests                    |
| `npm run test:watch`      | Runs tests in watch mode                           |
| `npm run test:coverage`   | Generates test coverage reports                    |
| `npm run test:e2e`        | Builds the app and runs browser tests              |
| `npm run test:e2e:ui`     | Opens the interactive Playwright runner            |
| `npm run test:e2e:headed` | Runs browser tests with visible browsers           |
| `npm run test:e2e:report` | Opens the Playwright HTML report                   |
| `npm run check`           | Runs linting, tests, and production build          |
| `npm run check:full`      | Runs project checks and browser tests              |

## 🃏 How It Works

1. The application loads the tarot deck from the external API or local fallback.
2. The user draws three unique cards, each assigned a spread position and orientation.
3. The traditional reading engine generates interpretations and a combined summary.
4. The user can optionally select an AI reading category and enter a question.
5. The backend validates the request, checks quotas, and builds a prompt using trusted card data.
6. Groq generates an interpretation, which is validated before being returned to the frontend.
7. The user can reflect on, copy, share, or revisit their reading through history.

## 🏗️ Application Architecture

```mermaid
flowchart TD
    UI[React interface] --> State[Context API and reducer]
    State --> Storage[LocalStorage]
    UI --> Deck[Tarot deck service]
    Deck --> API[Tarot API]
    Deck --> Local[Bundled deck fallback]
    UI --> Traditional[Traditional reading engine]
    UI --> AI[AI reading service]
    AI --> Function[Vercel serverless API]
    Function --> Validation[Request validation]
    Validation --> Limits[Rate limiting]
    Limits <--> Redis[Upstash Redis]
    Limits --> Prompt[Trusted deck and prompt engine]
    Prompt --> Groq[Groq AI]
    Groq --> Schema[Zod response validation]
    Schema --> UI
```

### Project Structure

```text
three-card-arcana/
├── .github/workflows/    # Continuous integration
├── api/                  # Vercel serverless endpoints
├── e2e/                  # Playwright browser tests
├── public/               # Static assets and card artwork
├── server/               # AI services, prompts, validation, security
├── src/
│   ├── components/       # Reusable interface components
│   ├── constants/        # Application configuration
│   ├── context/          # Shared application state
│   ├── data/             # Local tarot dataset
│   ├── hooks/            # Custom React hooks
│   ├── schemas/          # Response validation
│   ├── services/         # API and persistence services
│   ├── utils/            # Drawing and interpretation logic
│   └── test/             # Test setup and helpers
├── .env.example
├── playwright.config.js
├── vite.config.js
├── package.json
└── README.md
```

The traditional engine runs independently of the AI backend, keeping the core experience available during provider outages or quota exhaustion.

## 🔌 API Reference

| Method | Endpoint                | Purpose                                 |
| ------ | ----------------------- | --------------------------------------- |
| GET    | `/api/health`           | Checks backend availability             |
| POST   | `/api/generate-reading` | Generates a personalized interpretation |

The generation endpoint accepts JSON containing a supported category, an optional question of up to 300 characters, and exactly three unique cards in Past, Present, Future order. Each card includes its ID, name, position, orientation, and meaning. The server resolves trusted meanings for live AI generation.

Example successful response (illustrative):

```json
{
  "success": true,
  "data": {
    "title": "A Path Toward Renewal",
    "summary": "Your spread invites reflection on past experiences and present choices, while encouraging an open-minded approach to future possibilities.",
    "guidance": "Consider one practical step that supports your personal growth.",
    "reflectionQuestion": "What pattern are you ready to reconsider?",
    "category": "general",
    "source": "ai"
  }
}
```

Errors use a structured response containing an error code and message. Rate-limited requests return HTTP 429 and retry information when available. The health endpoint confirms function availability, not necessarily the health of every external dependency.

## 🧪 Testing and Code Quality

The project uses Vitest and React Testing Library for unit and integration tests, and Playwright for desktop and mobile browser workflows. Automated browser tests mock external API responses to avoid consuming live AI quotas.

```bash
npm run test
npm run test:coverage
npm run lint
npx playwright install chromium
npm run test:e2e
npm run check:full
```

GitHub Actions runs automated quality checks and browser tests as part of continuous integration. Live backend integrations are verified separately through deployment smoke tests.

### Release Quality Results

Reported Lighthouse results from the final project verification:

| Category       |   Score |
| -------------- | ------: |
| Performance    |  96/100 |
| Accessibility  |  96/100 |
| Best Practices | 100/100 |
| SEO            |  92/100 |

The final release verification also recorded passing lint, unit and integration tests, production build, and desktop and mobile browser tests. Lighthouse results are point-in-time measurements and may vary across devices and deployments.

## 🔒 Security and Privacy

- Groq and Redis credentials are restricted to the backend.
- Server-side validation checks request size, card identifiers, positions, orientations, and question length.
- Redis-backed quotas limit individual and application-wide AI usage.
- Rate limiter failures prevent live AI generation rather than bypassing quota protection.
- AI responses are validated and rendered as text.
- Reading history and preferences are stored locally in the browser; there is no account-based cloud synchronization.
- AI requests may transmit the selected cards, category, and optional question to an external AI provider.
- Client identifiers may be processed for abuse prevention and rate limiting.
- Users should avoid entering confidential or sensitive personal information and can manage locally saved history through the application or browser settings.

AI availability is subject to provider quotas and service availability. Local storage is not an encrypted private journal, and rate limiting reduces abuse risks without eliminating them.

## 📦 Production Build

```bash
npm run build
npm run preview
```

The frontend build is generated in `dist/`. The preview command serves the frontend only; use Vercel development or a deployed environment to verify serverless endpoints.

## ☁️ Deployment

Three-Card Arcana is hosted on Vercel with serverless functions for AI generation.

| Configuration     | Value           |
| ----------------- | --------------- |
| Framework         | Vite            |
| Install command   | `npm ci`        |
| Build command     | `npm run build` |
| Output directory  | `dist`          |
| Production branch | `main`          |

Configure environment variables in the Vercel dashboard for Development, Preview, and Production as appropriate. Use distinct rate-limit namespaces, such as `three-card-arcana:preview` and `three-card-arcana:production`, and separate credentials where possible.

Deploy with live AI initially disabled, verify the traditional reading experience and backend configuration, then enable live AI and redeploy. Monitor Vercel, Groq, and Upstash usage after release. If live AI encounters serious issues, disable it and redeploy while investigating.

**Production website:** https://three-card-arcana.vercel.app/

## 🎯 Project Objectives

This project was developed to gain practical experience in:

- React components, hooks, reducers, and shared state management.
- Responsive and accessible user interface development.
- REST API integration and serverless backend architecture.
- AI integration, prompt engineering, and structured response validation.
- Browser persistence, caching, and graceful fallback mechanisms.
- Secure credential management and distributed rate limiting.
- Automated testing, debugging, and continuous integration.
- Git workflows, production deployment, and application maintenance.

## 🔮 Future Improvements

Possible enhancements for future releases include:

- Daily single-card readings and additional spread configurations.
- Searchable tarot card encyclopedia.
- Personal reading journal.
- Additional card decks and visual themes.
- Multilingual interpretations.
- Progressive Web App (PWA) support.
- Shareable reading images.
- Optional user accounts and cloud-synchronized history.

These are potential enhancements, not unfinished requirements of the completed project.

## 🤝 Contributing

Suggestions, feedback, and bug reports are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Implement and test your changes.
4. Run `npm run check:full`.
5. Commit and push your changes.
6. Open a pull request describing the changes.

Do not include API credentials, private questions, or other sensitive information in issues or pull requests.

## ⚠️ Disclaimer

Three-Card Arcana is intended for entertainment, educational purposes, and personal reflection. Traditional and AI-generated interpretations are not factual predictions and do not replace professional medical, legal, financial, or psychological advice. AI-generated content may be inaccurate or inappropriate. Users are encouraged to exercise their own judgment when making personal decisions.

## 👨‍💻 Author

**Eric John Pena**

- GitHub: [EricJohnPena](https://github.com/EricJohnPena)
- Project: [Three-Card Arcana](https://github.com/EricJohnPena/three-card-arcana)
- Live website: [three-card-arcana.vercel.app](https://three-card-arcana.vercel.app/)

## 🙏 Acknowledgments

- [React](https://react.dev/) and the open-source development community.
- [Vite](https://vite.dev/) for frontend tooling.
- [Tailwind CSS](https://tailwindcss.com/) and [Lucide](https://lucide.dev/) for interface development.
- [Tarot API](https://tarotapi.dev/) for tarot card data.
- [Groq](https://groq.com/) for AI inference and [Upstash](https://upstash.com/) for Redis infrastructure.
- [Zod](https://zod.dev/), [Vitest](https://vitest.dev/), [Testing Library](https://testing-library.com/), and [Playwright](https://playwright.dev/) for validation and testing.
- [Vercel](https://vercel.com/) and GitHub for hosting and development workflows.
- The tarot traditions and artwork that inspired the application.

## 📄 Licensing and Attribution

Refer to the repository's license, if provided, for source-code usage terms. Tarot datasets and card artwork may be subject to separate licensing and attribution requirements; consult their original sources before redistribution.

---

_Explore the past, understand the present, and reflect on the possibilities of the future._

**Three-Card Arcana — Every card tells a story.**
