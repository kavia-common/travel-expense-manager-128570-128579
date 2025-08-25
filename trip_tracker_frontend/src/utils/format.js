//
// Formatting helpers
//

// PUBLIC_INTERFACE
export function formatCurrency(value, currency = 'USD', locale = 'en-US') {
  /** Format number as currency string. */
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value || 0);
  } catch {
    return `$${Number(value || 0).toFixed(2)}`;
  }
}

// PUBLIC_INTERFACE
export function formatDateISO(date) {
  /** Return yyyy-mm-dd string for Date or date-like input. */
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return '';
  const m = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

// PUBLIC_INTERFACE
export function daysBetween(start, end) {
  /** Get inclusive number of days between dates. */
  const s = new Date(formatDateISO(start));
  const e = new Date(formatDateISO(end));
  return Math.max(1, Math.round((e - s) / (1000 * 60 * 60 * 24)) + 1);
}

// PUBLIC_INTERFACE
export function downloadCSV(filename, rows) {
  /** Trigger a CSV file download given an array of objects. */
  if (!rows || rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const escape = (val) => {
    if (val === null || val === undefined) return '';
    const str = String(val);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const csv = [headers.join(','), ...rows.map(r => headers.map(h => escape(r[h])).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
