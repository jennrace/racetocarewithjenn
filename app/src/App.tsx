import { BrowserRouter, NavLink, Outlet, Route, Routes } from 'react-router'
import styles from './App.module.css'
import { CalendarPage } from './pages/CalendarPage.tsx'
import { HomePage } from './pages/HomePage.tsx'
import { NotFoundPage } from './pages/NotFoundPage.tsx'

function StubLayout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <p className={styles.brand}>Race to Care With Jenn</p>
        <nav className={styles.nav} aria-label="Primary">
          <NavLink to="/" end>
            Home
          </NavLink>
          <a href="/#testimonials">Testimonials</a>
          <NavLink to="/calendar">Calendar</NavLink>
        </nav>
      </header>
      <Outlet />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route element={<StubLayout />}>
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
