const PETS = [
  ['image336.jpg', 'Gray cat'],
  ['image3011.jpg', 'Small fluffy dog'],
  ['image330.jpg', 'Brown dog standing indoors'],
  ['image2951.jpg', 'Orange cat looking up'],
  ['image343.jpg', 'Small black dog'],
  ['image345.jpg', 'Small brown and black dog'],
  ['image349.jpg', 'White fluffy dog in a blue jacket'],
] as const

export function Gallery() {
  return (
    <section aria-labelledby="pets-h">
      <h2 id="pets-h" className="label">
        Furbabies I've cared for
      </h2>
      <div className="gallery">
        {PETS.map(([file, alt]) => (
          <figure key={file}>
            <img src={`/assets/${file}`} alt={alt} />
          </figure>
        ))}
      </div>
    </section>
  )
}
