import Link from 'next/link';

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: '60vh',
        display: 'grid',
        placeItems: 'center',
        textAlign: 'center',
        padding: '2rem',
      }}
    >
      <div>
        <h1 style={{ margin: 0, fontSize: '2rem' }}>Lapa nav atrasta</h1>
        <p style={{ marginTop: '0.75rem', opacity: 0.8 }}>
          Meklētā lapa neeksistē vai ir pārvietota.
        </p>
        <div style={{ marginTop: '1.25rem' }}>
          <Link href="/" style={{ textDecoration: 'underline' }}>
            Doties uz sākumlapu
          </Link>
        </div>
      </div>
    </section>
  );
}
