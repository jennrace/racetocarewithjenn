import { Link } from 'react-router'

export function SiteNav() {
  return (
    <header className="nav">
      <Link className="brand" to="/">
        Race to Care With Jenn
      </Link>
      <nav aria-label="Main">
        <ul>
          <li>
            <a href="#bio">Bio</a>
          </li>
          <li>
            <a href="#testimonials">Testimonials</a>
          </li>
          <li>
            <Link to="/calendar">Calendar</Link>
          </li>
          <li>
            <a href="#payments">Payments</a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
