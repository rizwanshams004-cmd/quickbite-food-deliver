export function formatCurrency(value = 0) {
  return `$${Number(value).toFixed(2)}`;
}

export function formatDate(value) {
  const date = value?.toDate ? value.toDate() : value ? new Date(value) : new Date();
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateTime(value) {
  const date = value?.toDate ? value.toDate() : value ? new Date(value) : new Date();
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}
