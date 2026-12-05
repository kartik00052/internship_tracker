# Internship Tracker

A fast, private, single-page web app for tracking internship applications from first interest through offer. Built with React and Vite, it runs entirely in the browser and stores your data locally, so there is no account, backend, or database to set up.

> All application data is saved in your browser's `localStorage`. It stays on your device and is never sent to a server.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
  - [Application Data Model](#application-data-model)
  - [Data Persistence](#data-persistence)
- [Deployment](#deployment)
  - [Deploying to Vercel](#deploying-to-vercel)
- [Configuration](#configuration)
- [Browser Support](#browser-support)
- [Contributing](#contributing)

---

## Features

- **Dashboard overview** with live counts for total applications, applied, interviews, and offers.
- **Full application tracking** across a complete status lifecycle: Interested, Applied, OA, Interview, Offered, Rejected, and Withdrawn.
- **Create, edit, and delete** internship records through an accessible modal form with validation.
- **Inline status updates** directly from the applications table.
- **Search and filtering** by company, role, status, and work mode.
- **Sorting** by applied date (newest or oldest first).
- **Deadline awareness** with automatic "Overdue" and "Due soon" indicators.
- **Quick posting links** to open the original job application in a new tab.
- **Sample data** on first run to demonstrate the interface, removable in one click.
- **Responsive layout** with a collapsible sidebar for smaller screens.
- **Toast notifications** for add, update, and delete actions.
- **Keyboard support** including `Escape` to close the form or sidebar.
- **Fail-safe persistence** that keeps the app usable even when storage is unavailable (for example, private browsing or a full quota).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI library | [React 19](https://react.dev/) |
| Build tool | [Vite 6](https://vite.dev/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Language | JavaScript (ES modules, JSX) |
| Styling | Plain CSS (`App.css`, `index.css`) |
| Persistence | Browser `localStorage` |
| Hosting | [Vercel](https://vercel.com/) (static build) |

No runtime dependencies beyond React, React DOM, and Lucide React are required.

---

## Getting Started

### Prerequisites

- **Node.js 22.x** (the deployment target). Node 20+ should also work locally.
- **npm** (bundled with Node.js).

### Installation

```bash
# Clone the repository
git clone https://github.com/kartik00052/internship_tracker.git
cd internship_tracker

# Install dependencies from the lockfile
npm ci

# Start the development server
npm run dev
```

Vite prints a local URL (typically `http://localhost:5173`). Open it in your browser. The app ships with a few sample records so you can explore the interface immediately.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot module replacement. |
| `npm run build` | Create an optimized production build in `dist/`. |
| `npm run preview` | Serve the production build locally for a final check. |
| `npm ci` | Install exact dependency versions from `package-lock.json`. |

---

## Project Structure

```text
internship_tracker/
├── public/
│   └── favicon.svg              # App favicon
├── src/
│   ├── components/
│   │   ├── FilterBar.jsx        # Company/role search, status, work mode, and sort controls
│   │   ├── Header.jsx           # Page title, date, and add button
│   │   ├── InternshipForm.jsx   # Add/edit modal with validation
│   │   ├── InternshipTable.jsx  # Application table, status updates, deadline flags
│   │   ├── Sidebar.jsx          # Navigation and per-status counts
│   │   └── StatsCards.jsx       # Summary statistic cards
│   ├── data/
│   │   └── sampleInternships.js # Seed data shown on first launch
│   ├── utils/
│   │   ├── constants.js         # Status options and work modes
│   │   └── storage.js           # Load, validate, normalize, and save to localStorage
│   ├── App.css                  # Application styles
│   ├── App.jsx                  # Root component and application state
│   ├── index.css                # Global base styles
│   └── main.jsx                 # React entry point
├── index.html                   # HTML shell and metadata
├── package.json
├── vite.config.js
└── vercel.json                  # Vercel build, rewrite, and header configuration
```

---

## How It Works

### Application Data Model

Each internship record is stored as an object with the following shape:

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | UUID (or generated fallback) |
| `company` | string | Required |
| `role` | string | Required |
| `location` | string | Optional |
| `workMode` | string | `Remote`, `Hybrid`, or `Onsite` |
| `applicationLink` | string | Optional URL to the posting |
| `appliedDate` | string | ISO date (`YYYY-MM-DD`) |
| `deadline` | string | ISO date (`YYYY-MM-DD`) |
| `status` | string | One of the supported lifecycle statuses |
| `notes` | string | Optional, up to 500 characters |
| `isSample` | boolean | Marks seeded demo records |

Supported statuses: `Interested`, `Applied`, `OA`, `Interview`, `Offered`, `Rejected`, `Withdrawn`.
Supported work modes: `Remote`, `Hybrid`, `Onsite`.

### Data Persistence

Data is saved under the `localStorage` key **`internship-tracker-data`**.

On load, the app validates and normalizes each stored record: invalid dates are cleared, unknown statuses/work modes fall back to safe defaults, and duplicate or missing IDs are regenerated. Corrupt or non-array payloads fail gracefully without breaking the UI. If no stored data exists on first run, sample records are loaded instead.

Because storage is local to a single browser profile:

- Data does not sync across devices or browsers.
- Clearing site data removes saved applications.
- Private/incognito windows typically discard data when closed.

---

## Deployment

The production build is a static bundle in `dist/` and can be hosted on any static host. The repository is preconfigured for Vercel.

### Deploying to Vercel

1. Push the repository to GitHub (already configured at `github.com/kartik00052/internship_tracker`).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel reads `vercel.json`, so no manual settings are required:

   | Setting | Value |
   | --- | --- |
   | Framework | Vite |
   | Install command | `npm ci` |
   | Build command | `npm run build` |
   | Output directory | `dist` |
   | Node.js version | 22.x (from `package.json` engines) |

4. Deploy. Every push to `main` triggers a new production deployment.

`vercel.json` also provides:

- **SPA fallback** — all routes resolve to `index.html`.
- **Immutable caching** for hashed assets under `/assets/*`.
- **Security headers** — `X-Content-Type-Options`, `X-Frame-Options`, and `Referrer-Policy`.

#### Deploy via CLI (optional)

```bash
npm install -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

No environment variables are required.

---

## Configuration

The project intentionally has minimal configuration:

- **Vite:** `vite.config.js` enables the React plugin.
- **Node version:** pinned to `22.x` via `engines` in `package.json`.
- **Environment variables:** none. Since all data is client-side, there are no secrets or API keys.

---

## Browser Support

The app targets modern evergreen browsers that support ES modules and `localStorage`, including current versions of Chrome, Edge, Firefox, and Safari. `crypto.randomUUID()` is used when available, with a timestamp-based fallback for older environments.

---

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/my-change`.
3. Make your changes and verify the production build with `npm run build`.
4. Commit your work and open a pull request.

Please keep data handling client-side unless a backend is intentionally introduced, and preserve the graceful-degradation behavior in `src/utils/storage.js`.
