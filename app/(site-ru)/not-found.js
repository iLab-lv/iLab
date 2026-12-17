import Link from 'next/link';

export default function NotFoundRu() {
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
        <h1 style={{ margin: 0, fontSize: '2rem' }}>Страница не найдена</h1>
        <p style={{ marginTop: '0.75rem', opacity: 0.8 }}>
          Запрошенная страница не существует или была перемещена.
        </p>
        <div style={{ marginTop: '1.25rem' }}>
          <Link href="/ru" style={{ textDecoration: 'underline' }}>
            Перейти на главную
          </Link>
        </div>
      </div>
    </section>
  );
}
