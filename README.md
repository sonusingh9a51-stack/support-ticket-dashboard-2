# Support Ticket Dashboard

A small React (Vite) dashboard that loads support tickets from a mock async API, filters them by status, lets the user change a ticket's status, and handles failed saves with an error, a visible last-saved status, and a retry.

## Requirements

- Node.js 18 or newer
- npm

## How to run

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

## What the app does

1. **Loads tickets asynchronously.** Tickets come from a mock API (`src/api/mockApi.js`) with a short delay. A loading message shows while the request is in progress. When the active filter matches no tickets, the app shows a clear message.
2. **Filter by status.** A radio group (All / Open / In progress / Resolved) filters the list. Each ticket's status can be changed from its dropdown. The dropdowns and radio buttons work with the keyboard: Tab to move between controls, arrow keys to change a radio selection or a dropdown value, Enter or Space to open a dropdown.
3. **Failed save and retry.** The first status save in each page session fails on purpose. When that happens, the app:
   - shows an error message next to the ticket,
   - keeps showing the last successfully saved status,
   - offers **Retry** (sends the same status again) and **Dismiss** (clears the error and keeps the saved status).
   After a successful retry, the new status appears in the table, and the active filter reflects it.

## How to reproduce the failed save

1. Run the app and wait for the three tickets to load.
2. Change the status of any ticket, for example ticket 101 from **Open** to **Resolved**.
3. After about a second, an error appears under the ticket saying the save failed. The dropdown still shows the previous status.

The first save attempt always fails. To reset this, reload the page.

## How to verify the retry

1. After the error from the steps above, click **Retry** on that ticket.
2. The save succeeds. The dropdown shows the new status and the error disappears.
3. Select the **Resolved** filter. The ticket now appears in that list, so the filter reflects the saved status.

You can also test the keyboard path: Tab to the failing row's **Retry** button and press Enter.

## Project structure

```
src/
  api/mockApi.js            Mock async API (fetch + update, with the simulated failure)
  hooks/useTickets.js       Loading state, saved tickets, pending/failed saves
  components/StatusFilter.jsx  Accessible radio-group filter
  components/TicketTable.jsx   Table with status dropdowns, saving and error UI
  constants.js              Status values
  App.jsx                   Page composition and empty/loading states
  App.css                   Styles
```

## Design decisions

- **Saved state vs. attempted state.** `tickets` only ever holds data the API confirmed. A failed or in-flight change is stored separately as `pendingSaves`, so the UI never shows an unconfirmed status as saved.
- **Filter uses saved status.** The filter works on confirmed statuses, so it stays consistent with what the user last saw succeed.
- **Keyboard support.** Native `<select>` and `<input type="radio">` elements are used, so keyboard behavior comes from the browser. Focus outlines are visible. Loading and error messages use `role="status"` and `role="alert"` so screen readers announce them.
- **Mock API is deterministic.** The failure always happens on the first save attempt, which makes the bug reproducible.

## What I would do next

- Add tests for the hook (saved vs. pending state, retry, dismiss) and for the filter's empty state.
- Add a way to reset the mock API without reloading the page.
- Replace the in-memory mock with a real backend and add optimistic updates with rollback.
- Add a loading state per row while a save is in progress, using a spinner instead of text only.
- Store the filter in the URL so it survives a refresh.

## Time spent

Approximately: ___ minutes.

## AI tools

Used: ___ (fill in the tools you actually used).
What I used them for: ___ (for example, generating the initial file layout, or drafting README wording).
What I checked myself: ___ (for example, that the first save fails and the retry succeeds, that the filter updates after retry, that the keyboard navigation works, and that I can explain each file).
