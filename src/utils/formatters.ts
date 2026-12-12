export function formatUZS(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} UZS`;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} daqiqa`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (mins === 0) {
    return `${hours} soat`;
  }
  return `${hours} soat ${mins} daqiqa`;
}

const UZBEK_MONTHS = [
  'yanvar',
  'fevral',
  'mart',
  'aprel',
  'may',
  'iyun',
  'iyul',
  'avgust',
  'sentabr',
  'oktabr',
  'noyabr',
  'dekabr',
];

const UZBEK_WEEKDAYS_SHORT = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'];

export function formatUzbekDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const dateObj = new Date(y, m - 1, d);
  const weekday = UZBEK_WEEKDAYS_SHORT[dateObj.getDay()];
  return `${d} ${UZBEK_MONTHS[m - 1]}, ${weekday}`;
}

export function getNextDays(count: number): Array<{
  iso: string;
  dayNum: string;
  weekday: string;
  month: string;
}> {
  const days: Array<{ iso: string; dayNum: string; weekday: string; month: string }> = [];
  const today = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    days.push({
      iso: `${yyyy}-${mm}-${dd}`,
      dayNum: String(d.getDate()),
      weekday: i === 0 ? 'Bugun' : i === 1 ? 'Ertaga' : UZBEK_WEEKDAYS_SHORT[d.getDay()],
      month: UZBEK_MONTHS[d.getMonth()],
    });
  }
  return days;
}
