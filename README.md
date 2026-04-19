# Daily Motivation Tracker Dashboard

A React dashboard that fetches a random motivational quote from `quotable.io`, allows users to like quotes, and tracks a daily usage streak.

## Features

- Fetch a random quote on startup and on user request
- Toggle like/unlike for the current quote
- Persist liked quotes in `localStorage`
- Track a daily streak across visits
- Show liked quotes in a dedicated Favorites view
- Clean dashboard layout with conditional loading states

## Run locally

1. Open `React Project 1` folder
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the app:
   ```bash
   npm run dev
   ```

## Project structure

- `app.jsx` – Vite entry point
- `src/App.jsx` – dashboard logic and state management
- `src/components/` – reusable UI pieces
- `src/pages/` – Home and Favorites views
- `src/index.css` – app styling
