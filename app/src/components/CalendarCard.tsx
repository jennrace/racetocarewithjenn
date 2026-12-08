export function CalendarCard() {
  return (
    <section className="card calendar-card" aria-labelledby="calendar-h">
      <div className="calendar-copy">
        <h2 id="calendar-h" className="label">
          Calendar
        </h2>
        <p>Check availability and pick a time that works for you.</p>
      </div>
      <a className="btn secondary" href="https://calendly.com/jenn_race/">
        Open the booking calendar →
      </a>
    </section>
  )
}
