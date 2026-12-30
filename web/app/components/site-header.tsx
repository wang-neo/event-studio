import Link from 'next/link';

type Props = { detail?: boolean };

export function SiteHeader({ detail = false }: Props) {
  return (
    <header className={detail ? 'detail-header site-header' : 'site-header'}>
      <div className={detail ? 'shell detail-nav' : 'shell nav'}>
        <Link className="brand" href="/">
          <span className="brand-mark">✦</span> event<span>studio</span>
        </Link>
        {detail ? (
          <span className="detail-city">Event Studio</span>
        ) : (
          <nav className="navlinks">
            <Link href="/">How it works</Link>
            <Link href="/events">Browse events</Link>
            <Link href="/login">Sign in</Link>
            <Link className="btn" href="/create">
              Create an event
            </Link>
          </nav>
        )}
        <button className="menu-button" aria-label="Open menu">
          ☰
        </button>
      </div>
    </header>
  );
}
