const NAMES = ['Christina G.', 'Kat W.', 'Kristina W.']

export function Testimonials() {
  return (
    <section id="testimonials" className="testimonials" aria-labelledby="testimonials-h">
      <h2 id="testimonials-h" className="label">
        Testimonials
      </h2>
      <ul className="t-grid">
        {NAMES.map((name) => (
          <li className="t-card" key={name}>
            <p className="t-quote" data-placeholder="true">
              [Testimonial quote to be added]
            </p>
            <p className="t-name">
              <span className="t-mark" aria-hidden="true">
                &ldquo;
              </span>
              {name}
            </p>
          </li>
        ))}
      </ul>
      <p className="t-more">
        <a className="btn secondary" href="https://r.rover.com/BMi5e6">
          Rover Reviews
        </a>
      </p>
    </section>
  )
}
