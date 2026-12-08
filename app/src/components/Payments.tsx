const QR = [
  ['https://www.paypal.com/paypalme/racetostylewithjenn', 'paypal.png', 'PayPal QR code: paypalme/racetostylewithjenn'],
  [
    'https://enroll.zellepay.com/qr-codes?data=eyJuYW1lIjoiSkVOTklGRVIiLCJ0b2tlbiI6Implbm5fcmFjZUB5YWhvby5jb20iLCJhY3Rpb24iOiJwYXltZW50In0=',
    'zelle.png',
    'Zelle QR code',
  ],
  ['https://www.venmo.com/Jenn_Race', 'venmo.png', 'Venmo QR code: Jenn_Race'],
  ['https://cash.app/$jennrace67', 'cashapp.png', 'Cash App QR code: $jennrace67'],
] as const

export function Payments() {
  return (
    <section id="payments" className="payments" aria-labelledby="pay-h">
      <div className="wrap" role="group" aria-labelledby="pay-h">
        <h2 id="pay-h" className="sr-only">
          Payments Accepted
        </h2>
        <div className="pay-grid">
          {QR.map(([href, file, alt]) => (
            <a key={file} href={href}>
              <img src={`/assets/payments/${file}`} alt={alt} />
            </a>
          ))}
        </div>
        <div className="pay-small">
          <img src="/assets/payments/square.png" alt="Square accepted" />
          <img src="/assets/payments/cash.png" alt="Cash accepted" />
        </div>
      </div>
    </section>
  )
}
