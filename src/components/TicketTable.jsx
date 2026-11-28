import { STATUSES } from '../constants';

export default function TicketTable({ tickets, pendingSaves, onSave, onDismiss }) {
  return (
    <table className="ticket-table">
      <caption className="sr-only">Support tickets</caption>
      <thead>
        <tr>
          <th scope="col">ID</th>
          <th scope="col">Title</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        {tickets.map((ticket) => {
          const save = pendingSaves[ticket.id];
          const isSaving = save?.state === 'saving';
          const hasFailed = save?.state === 'error';
          const selectId = `status-${ticket.id}`;

          return (
            <tr key={ticket.id}>
              <td>{ticket.id}</td>
              <td>{ticket.title}</td>
              <td>
                <label className="sr-only" htmlFor={selectId}>
                  Status for ticket {ticket.id}
                </label>
                <select
                  id={selectId}
                  // Always show the last saved status, never the attempted one.
                  value={ticket.status}
                  disabled={isSaving}
                  onChange={(e) => onSave(ticket.id, e.target.value)}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                {isSaving && <span className="saving">Saving “{save.status}”…</span>}

                {hasFailed && (
                  <div role="alert" className="error">
                    Could not save “{save.status}”: {save.message} The status still shows “
                    {ticket.status}”, the last saved value.
                    <div className="actions">
                      <button type="button" onClick={() => onSave(ticket.id, save.status)}>
                        Retry
                      </button>
                      <button type="button" onClick={() => onDismiss(ticket.id)}>
                        Dismiss
                      </button>
                    </div>
                  </div>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
