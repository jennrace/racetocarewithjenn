import { Bio } from '../components/Bio.tsx'
import { Gallery } from '../components/Gallery.tsx'
import { HashScroll } from '../components/HashScroll.tsx'
import { Hero } from '../components/Hero.tsx'
import { Payments } from '../components/Payments.tsx'
import { RaceToStyle } from '../components/RaceToStyle.tsx'
import { CalendarCard } from '../components/CalendarCard.tsx'
import { Testimonials } from '../components/Testimonials.tsx'
import { SideArt } from '../components/SideArt.tsx'
import { SiteNav } from '../components/SiteNav.tsx'
import '../styles/home.css'

export function HomePage() {
  return (
    <>
      <HashScroll />
      <SideArt />
      <div className="page">
        <SiteNav />
        <Hero />
        <Bio />
        <Gallery />
        <Testimonials />
        <CalendarCard />
        <Payments />
        <RaceToStyle />
        <footer className="site">© Race to Care With Jenn · Williamson County, Texas</footer>
      </div>
    </>
  )
}
