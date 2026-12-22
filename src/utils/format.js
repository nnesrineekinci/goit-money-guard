export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

// 24000 -> "24 000.00" (as in the design)
export const formatMoney = (value) =>
  Number(value || 0)
    .toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
    .replace(/,/g, ' ');

const pad = (n) => String(n).padStart(2, '0');

// "2026-12-22" -> "22.12.26"
export const formatDate = (isoString) => {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${String(date.getFullYear()).slice(-2)}`;
};

// Date object -> "2026-12-22" (what we send to the backend)
export const toApiDate = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

// The backend stores expenses as negative numbers
export const toApiAmount = (type, sum) =>
  type === 'EXPENSE' ? -Math.abs(Number(sum)) : Math.abs(Number(sum));

export const getUsername = (email = '') => email.split('@')[0];
