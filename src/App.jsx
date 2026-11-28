import { useState } from 'react';
import { useTickets } from './hooks/useTickets';
import StatusFilter from './components/StatusFilter';
import TicketTable from './components/TicketTable';
import './App.css';

export default function App() {
  const [filter, setFilter] = useState('All');
  const { tickets, loading, loadError, pendingSaves, saveStatus, dismissSave } = useTickets();

  // Filter uses saved statuses, so a successful retry is reflected here.
  const visible = filter === 'All' ? tickets : tickets.filter((t) => t.status === filter);

  return (
    <main className="container">
      <h1>Support Tickets</h1>

      <StatusFilter value={filter} onChange={setFilter} />

      {loading && (
        <p role="status" className="info">
          Loading tickets…
        </p>
      )}

      {!loading && loadError && (
        <p role="alert" className="error">
          Could not load tickets: {loadError}
        </p>
      )}

      {!loading && !loadError && visible.length === 0 && (
        <p role="status" className="info">
          {filter === 'All'
            ? 'There are no tickets yet.'
            : `No tickets with status “${filter}”.`}
        </p>
      )}

      {!loading && !loadError && visible.length > 0 && (
        <TicketTable
          tickets={visible}
          pendingSaves={pendingSaves}
          onSave={saveStatus}
          onDismiss={dismissSave}
        />
      )}
    </main>
  );
}
