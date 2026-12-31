/* Civil date conversion uses the browser's Ethiopic Amete Mihret calendar.
   Dates are held at UTC noon to avoid DST and midnight boundary errors.
   Religious observances live separately in app.js and are deliberately partial. */
(() => {
  'use strict';
  const DAY = 86400000;
  const months = ['Meskerem', 'Tikimt', 'Hidar', 'Tahsas', 'Tir', 'Yekatit', 'Megabit', 'Miyazya', 'Ginbot', 'Sene', 'Hamle', 'Nehase', 'Pagume'];
  const formatter = new Intl.DateTimeFormat('en-u-ca-ethiopic', {year:'numeric', month:'numeric', day:'numeric', timeZone:'UTC'});
  const supported = formatter.resolvedOptions().calendar === 'ethiopic';
  function parts(date) {
    if (!supported) throw new Error('This browser does not support the Ethiopian calendar. Please use a current browser.');
    const result = {};
    formatter.formatToParts(date).forEach(p => {
      if (['year', 'month', 'day'].includes(p.type)) result[p.type] = Number(p.value);
    });
    return result;
  }
  function civilToday(zone = 'Africa/Addis_Ababa', now = new Date()) {
    const selectedZone = zone === 'local' ? Intl.DateTimeFormat().resolvedOptions().timeZone : zone;
    const values = {};
    new Intl.DateTimeFormat('en', {timeZone:selectedZone, year:'numeric', month:'numeric', day:'numeric'})
      .formatToParts(now).forEach(p => { if (['year','month','day'].includes(p.type)) values[p.type] = Number(p.value); });
    return new Date(Date.UTC(values.year, values.month - 1, values.day, 12));
  }
  function addDays(date, count) { return new Date(date.getTime() + count * DAY); }
  function startOfMonth(date) { return addDays(date, 1 - parts(date).day); }
  function daysOfMonth(date) {
    const first = startOfMonth(date), firstParts = parts(first), dates = [];
    for (let i = 0; i < 31; i++) {
      const value = addDays(first, i), p = parts(value);
      if (p.month !== firstParts.month || p.year !== firstParts.year) break;
      dates.push(value);
    }
    return dates;
  }
  function nextMonth(date, direction) {
    const first = startOfMonth(date);
    return direction < 0 ? startOfMonth(addDays(first, -1)) : addDays(first, daysOfMonth(first).length);
  }
  function label(date) { const p = parts(date); return `${months[p.month - 1]} ${p.day}, ${p.year}`; }
  function iso(date) { return date.toISOString().slice(0,10); }
  function fromISO(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const date = new Date(`${value}T12:00:00Z`);
    return Number.isFinite(date.getTime()) && iso(date) === value ? date : null;
  }
  globalThis.TewahedoCalendar = Object.freeze({parts, civilToday, addDays, startOfMonth, daysOfMonth, nextMonth, label, iso, fromISO, months, supported});
})();
