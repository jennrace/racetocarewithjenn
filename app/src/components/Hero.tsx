export function Hero() {
  return (
    <section className="hero" aria-labelledby="title">
      <div className="art">
        <img
          src="/assets/hero-kitten.png"
          alt="Illustration of a cat reaching up, labeled Pet sitter: drop-ins, in-home stays, feeding, medication, play time"
        />
      </div>
      <div>
        <h1 id="title">
          Race to Care
          <br />
          With Jenn
        </h1>
        <p className="tagline">Let me care for your furbabies while you are away from home</p>
        <div className="cta">
          <a className="btn primary" href="https://form.jotform.com/212206146970148">
            Booking Form
          </a>
          <a className="btn secondary" href="https://calendly.com/jenn_race/">
            Calendar
          </a>
        </div>
        <div className="contact">
          <a href="mailto:jenn_race@yahoo.com?subject=Pet-sitting%20request">✉ jenn_race@yahoo.com</a>
          <a href="sms:+15126887765">Text: 512-688-7765</a>
        </div>
      </div>
    </section>
  )
}
