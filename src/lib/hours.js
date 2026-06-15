// Opening hours for Pet Garden: Monday–Saturday 09:00–18:00, closed Sunday.
// All checks run against the shop's clock (Cyprus), not the visitor's,
// so the open/closed badge is right even for someone browsing from abroad.

const OPEN_HOUR = 9
const CLOSE_HOUR = 18
const TIMEZONE = 'Asia/Nicosia'
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function shopClock(now) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIMEZONE,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now)

  const get = (type) => parts.find((p) => p.type === type)?.value
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, hour: Number(get('hour')), minute: Number(get('minute')) }
}

function isTradingDay(day) {
  return day >= 1 && day <= 6 // Mon–Sat
}

// Returns { isOpen, label } based on the shop's local time in Cyprus.
export function getOpenState(now = new Date()) {
  const { day, hour } = shopClock(now)

  if (isTradingDay(day) && hour >= OPEN_HOUR && hour < CLOSE_HOUR) {
    return { isOpen: true, label: 'Open now · until 18:00' }
  }

  if (isTradingDay(day) && hour < OPEN_HOUR) {
    return { isOpen: false, label: 'Closed · opens 9:00 today' }
  }

  // Find the next trading day.
  for (let i = 1; i <= 7; i += 1) {
    const candidate = (day + i) % 7
    if (isTradingDay(candidate)) {
      const when = i === 1 ? 'tomorrow at 9:00' : `${DAY_NAMES[candidate]} at 9:00`
      return { isOpen: false, label: `Closed · opens ${when}` }
    }
  }

  return { isOpen: false, label: 'Closed' }
}
