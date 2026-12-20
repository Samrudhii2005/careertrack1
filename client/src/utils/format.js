export const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : '—';

export const toInputDate = (value) =>
  value ? new Date(value).toISOString().slice(0, 10) : '';