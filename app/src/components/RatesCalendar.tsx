import { Link } from 'react-router'

export function RatesCalendar() {
  return (
    <section className="cards" aria-label="Rates and calendar">
      <div className="card">
        <h2 className="label">Rates</h2>
        <ul className="rates-list">
          <li>Drop-ins: $20 per visit for 1st pet. Add $5 for each additional pet.</li>
          <li>Overnight: $65 per day for up to 2 pets. Add $5 for each additional pet.</li>
        </ul>
        <Link className="more" to="/rates">
          See all rates and testimonials →
        </Link>
      </div>
      <div className="card">
        <h2 className="label">Calendar</h2>
        <p>Check availability and pick a time that works for you.</p>
        <a className="more" href="https://calendly.com/jenn_race/">
          Open the booking calendar →
        </a>
      </div>
    </section>
  )
}
