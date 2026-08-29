# PrathDashboards

A collection of interactive dashboards for data visualization and analytics.

## Overview

PrathDashboards is a repository for building, sharing, and maintaining interactive dashboards. Whether for personal projects, work analytics, or data exploration, this space serves as a central hub for dashboard development.

This repository ships with a starter analytics dashboard built with **React**, **Vite**, **TypeScript**, and **Recharts**. It renders KPI cards, a revenue/expenses area chart, a traffic-source donut chart, and a weekly-activity bar chart using local demo data — a foundation you can extend with real data sources.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (the project is developed against Node 22)
- npm 9+ (bundled with Node)

### Install & run

```bash
npm install     # install dependencies
npm run dev     # start the Vite dev server on http://localhost:5173
```

### Other scripts

```bash
npm run build   # type-check and produce a production build in dist/
npm run preview # preview the production build locally
npm run lint    # run ESLint
```

## Project Structure

```
.
├── .cursor/
│   └── environment.json   # Cloud Agent dev-environment config (install + dev server)
├── public/                # Static assets served as-is
├── src/
│   ├── data/              # Demo/mock datasets
│   ├── App.tsx            # Dashboard layout and charts
│   ├── App.css            # Dashboard styles
│   ├── index.css          # Global styles
│   └── main.tsx           # App entry point
├── index.html             # Vite HTML entry
├── package.json           # Scripts and dependencies
└── vite.config.ts         # Vite configuration
```

## Development Environment (Cursor Cloud Agents)

`.cursor/environment.json` configures the Cloud Agent development environment:

- **install**: `npm install` restores dependencies after checkout.
- **terminals → dev-server**: runs `npm run dev`, exposing the Vite dev server on port `5173`.

## License

*Add license information here.*
