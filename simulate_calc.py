from datetime import datetime, timedelta


def format_date_local(d, locale='fr_FR'):
    # Simple locale-aware formatting using strftime (month names in system locale may vary)
    return d.strftime('%d %B %Y')


def calculate(userName, name, startDate, shelfLife, locale='fr_FR'):
    if not userName or not name or not startDate or not shelfLife or shelfLife <= 0:
        raise ValueError('Validation failed: missing fields or invalid shelfLife')
    try:
        start = datetime.fromisoformat(startDate)
    except Exception:
        raise ValueError('Invalid start date')

    expiration = start + timedelta(days=int(shelfLife))
    today = datetime.now().replace(hour=0, minute=0, second=0, microsecond=0)
    days_left = (expiration - today).days
    is_expired = expiration < today
    return {
        'userName': userName,
        'name': name,
        'start': start.date().isoformat(),
        'expirationISO': expiration.date().isoformat(),
        'expirationText': format_date_local(expiration, locale),
        'daysLeft': days_left,
        'isExpired': is_expired
    }


tests = [
    ('Alice', 'Paracetamol', '2026-05-01', 30, 'fr_FR'),
    ('Bob', 'Amoxicillin', '2026-05-22', 0, 'en_GB'),
    ('Cathy', 'Cough Syrup', '2026-04-01', 30, 'en_GB'),
    ('Dev', 'InvalidDate', 'not-a-date', 10, 'fr_FR')
]

for t in tests:
    try:
        res = calculate(*t)
        print('OK:', t[0], t[1], 'start=', res['start'], 'expiration=', res['expirationISO'], 'daysLeft=', res['daysLeft'], 'isExpired=', res['isExpired'], 'expText=', res['expirationText'])
    except Exception as e:
        print('ERR:', t[0], t[1], '-', str(e))

print('\nSimulation complete.')
