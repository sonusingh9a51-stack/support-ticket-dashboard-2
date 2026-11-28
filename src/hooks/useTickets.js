import { useCallback, useEffect, useState } from 'react';
import { fetchTickets, updateTicketStatus } from '../api/mockApi';

function omit(obj, key) {
  const { [key]: _removed, ...rest } = obj;
  return rest;
}

export function useTickets() {
  // `tickets` always holds the LAST SUCCESSFULLY SAVED state of each ticket.
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  // Saves that are in flight or have failed, keyed by ticket id:
  // { [id]: { status: 'Resolved', state: 'saving' | 'error', message?: string } }
  const [pendingSaves, setPendingSaves] = useState({});

  useEffect(() => {
    let cancelled = false;

    fetchTickets()
      .then((data) => {
        if (!cancelled) setTickets(data);
      })
      .catch((err) => {
        if (!cancelled) setLoadError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Used both for a new status change and for a retry.
  const saveStatus = useCallback(async (id, status) => {
    setPendingSaves((prev) => ({ ...prev, [id]: { status, state: 'saving' } }));

    try {
      const updated = await updateTicketStatus(id, status);
      setTickets((prev) => prev.map((t) => (t.id === id ? updated : t)));
      setPendingSaves((prev) => omit(prev, id));
    } catch (err) {
      // Saved status is untouched, so the UI keeps showing it.
      setPendingSaves((prev) => ({
        ...prev,
        [id]: { status, state: 'error', message: err.message },
      }));
    }
  }, []);

  const dismissSave = useCallback((id) => {
    setPendingSaves((prev) => omit(prev, id));
  }, []);

  return { tickets, loading, loadError, pendingSaves, saveStatus, dismissSave };
}
