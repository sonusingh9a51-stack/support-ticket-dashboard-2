// Mock asynchronous API. Data lives in memory, so a page reload resets it.
//
// Reproducing the failed save:
//   The FIRST call to updateTicketStatus() in a page session always fails.
//   Every call after that succeeds. Reload the page to reset the counter.

import { STATUSES } from '../constants';

const INITIAL_TICKETS = [
  { id: 101, title: 'Invoice PDF fails to download', status: 'Open' },
  { id: 102, title: 'Update billing contact', status: 'In progress' },
  { id: 103, title: 'Duplicate confirmation email', status: 'Resolved' },
];

let store = INITIAL_TICKETS.map((t) => ({ ...t }));
let saveAttempts = 0;

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchTickets() {
  await delay(900);
  return store.map((t) => ({ ...t }));
}

export async function updateTicketStatus(id, status) {
  await delay(700);

  saveAttempts += 1;
  if (saveAttempts === 1) {
    throw new Error('Simulated network failure. The server did not confirm the change.');
  }

  if (!STATUSES.includes(status)) {
    throw new Error(`Invalid status: ${status}`);
  }

  const ticket = store.find((t) => t.id === id);
  if (!ticket) {
    throw new Error(`Ticket ${id} not found`);
  }

  ticket.status = status;
  return { ...ticket };
}
