import Link from 'next/link';
import { SiteHeader } from './components/site-header';

const events = [
  {
    title: 'February TCG Show',
    city: 'Brooklyn, NY',
    date: 'Feb 17, 2027',
    slug: 'february-tcg-show-brooklyn-20270217',
  },
  {
    title: 'Collectors Social',
    city: 'Austin, TX',
    date: 'Mar 6, 2027',
    slug: 'collectors-social-austin-20270306',
  },
  {
    title: 'Vintage Card Weekend',
    city: 'Chicago, IL',
    date: 'Apr 11, 2027',
    slug: 'vintage-card-weekend-chicago-20270411',
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="shell hero">
          <div>
            <div className="eyebrow">Make plans worth remembering</div>
            <h1>Find your next great event.</h1>
            <p>
              Discover collector shows, community gatherings, and local
              experiences. Create a beautiful event page in minutes.
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/events">
                Explore events
              </Link>
              <Link className="btn secondary" href="/create">
                Host an event
              </Link>
            </div>
          </div>
          <div className="hero-art" />
        </section>
        <section className="shell section">
          <div className="section-head">
            <div>
              <div className="eyebrow">Coming up</div>
              <h2>Events worth showing up for</h2>
            </div>
            <Link href="/events">See all events →</Link>
          </div>
          <div className="grid">
            {events.map((event) => (
              <Link
                className="card"
                href={`/events/${event.slug}`}
                key={event.slug}
              >
                <div className="card-art">{event.title}</div>
                <div className="card-body">
                  <div className="eyebrow">{event.date}</div>
                  <h3>{event.title}</h3>
                  <div className="meta">📍 {event.city}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
