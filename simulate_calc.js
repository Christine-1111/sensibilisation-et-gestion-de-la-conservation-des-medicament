// simulate_calc.js
// Reproduce the expiration calculation logic from script.js

function formatDateISO(date) {
  return date.toISOString().split('T')[0];
}

function formatDateLocal(date, locale) {
  return date.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' });
}

function calculate({ userName, name, startDate, shelfLife, locale='fr-FR' }) {
  if (!userName || !name || !startDate || !shelfLife || shelfLife <= 0) {
    throw new Error('Validation failed: missing fields or invalid shelfLife');
  }
  const start = new Date(startDate);
  if (isNaN(start.getTime())) throw new Error('Invalid start date');

  const expiration = new Date(start);
  expiration.setDate(expiration.getDate() + Number(shelfLife));

  const today = new Date();
  today.setHours(0,0,0,0);

  const daysLeft = Math.ceil((expiration - today) / (1000*60*60*24));
  const isExpired = expiration < today;
  return {
    userName,
    name,
    start: formatDateISO(start),
    expirationISO: formatDateISO(expiration),
    expirationText: formatDateLocal(expiration, locale),
    daysLeft,
    isExpired
  };
}

const tests = [
  { userName: 'Alice', name: 'Paracetamol', startDate: '2026-05-01', shelfLife: 30, locale: 'fr-FR' },
  { userName: 'Bob', name: 'Amoxicillin', startDate: '2026-05-22', shelfLife: 0, locale: 'en-GB' },
  { userName: 'Cathy', name: 'Cough Syrup', startDate: '2026-04-01', shelfLife: 30, locale: 'en-GB' },
  { userName: 'Dev', name: 'InvalidDate', startDate: 'not-a-date', shelfLife: 10, locale: 'fr-FR' }
];

for (const t of tests) {
  try {
    const res = calculate(t);
    console.log('OK:', t.userName, t.name, 'start=', res.start, 'expiration=', res.expirationISO, 'daysLeft=', res.daysLeft, 'isExpired=', res.isExpired, 'expText=', res.expirationText);
  } catch (err) {
    console.error('ERR:', t.userName, t.name, '-', err.message);
  }
}

console.log('\nSimulation complete.');
