const PRODUCTS = ['image4301', 'image4321', 'image4441', 'image4341', 'image4361', 'image4381', 'image4421']

export function RaceToStyle() {
  return (
    <section aria-label="Race to Style with Jenn">
      <div className="rts">
        <div className="row">
          <a href="https://www.facebook.com/groups/3431801803606720/?ref=share">
            <img className="icon" src="/assets/image4221.png" alt="Facebook group" />
          </a>
          <div>
            <p className="msg">
              Check out <a href="https://www.linktr.ee/jennrace">Race to Style with Jenn</a> for jewelry, hair &amp;
              nail products!
            </p>
          </div>
          <a href="https://www.instagram.com/racetostylewithjenn">
            <img className="icon" src="/assets/image4241.png" alt="Instagram: racetostylewithjenn" />
          </a>
        </div>
        <div className="products" aria-hidden="true">
          {PRODUCTS.map((p) => (
            <img key={p} src={`/assets/${p}.png`} alt="" />
          ))}
        </div>
      </div>
    </section>
  )
}
