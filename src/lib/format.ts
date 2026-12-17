const TZ = 'Asia/Kolkata'
const f = (d: string | Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-IN', { timeZone: TZ, ...o }).format(new Date(d))
export const fmt = {
  weekday: (d: string) => f(d, { weekday: 'long' }),
  day: (d: string) => f(d, { day: 'numeric' }),
  month: (d: string) => f(d, { month: 'long' }),
  year: (d: string) => f(d, { year: 'numeric' }),
  time: (d: string) => f(d, { hour: 'numeric', minute: '2-digit', hour12: true }).replace(/\s?([AP]M)/i, (_, m: string) => ` ${m.toLowerCase()}`),
  dayMonthYear: (d: string) => `${fmt.day(d)} ${fmt.month(d)} ${fmt.year(d)}`,
}
export const directionsUrl = (venue: string, address: string | undefined, city: string, mapUrl?: string) =>
  mapUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([venue, address || city].join(', '))}`
const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '')
export const calendarUrl = (title: string, start: string, location: string, hours = 3) => {
  const s = new Date(start)
  const e = new Date(s.getTime() + hours * 3600_000)
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${stamp(s)}/${stamp(e)}&location=${encodeURIComponent(location)}`
}
