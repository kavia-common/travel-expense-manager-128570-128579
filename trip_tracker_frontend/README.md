# Trip Tracker Frontend (React)

A modern, minimalistic, mobile-first frontend for Trip Tracker. It lets travelers:
- Onboard with demo data
- Create/manage trips (name, dates, budget, currency)
- Add expenses (quick add, category, note, who paid)
- View dashboard (total spent, remaining, daily allowance, by category)
- Use group mode (split expenses, balances, who owes whom)
- Receive overspending alerts and tips
- See trip summary and export data (CSV or browser Print → PDF)
- One-click deploy friendly (no extra services required)

## Quick Start

- npm install
- npm start
- open http://localhost:3000

Demo data loads automatically on first run and is stored in localStorage.

## Environment

Optionally set backend API base (future integration):
- REACT_APP_API_BASE=https://your-backend.example.com

Currently, data uses localStorage via src/services/api.js. Replace with real REST calls when backend is ready.

## Build

- npm run build

## Project Structure

- src/context/AppContext.js — global state (trips, expenses, stats, alerts)
- src/services/api.js — data service (localStorage, easy to swap to REST)
- src/components/* — UI components (Header, Sidebar, Dashboard, Expenses, GroupSplit, Summary, Settings)
- src/utils/format.js — helpers for currency/date and CSV export
- src/theme.js — colors, spacing, constants

## Notes

- PDF export uses browser's Print dialog (File → Print → Save as PDF)
- Fully responsive; sidebar collapses on mobile, sticky bottom actions for quick add
