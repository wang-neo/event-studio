import Link from 'next/link';
import { SiteHeader } from '../components/site-header';

type Event = {
  slug: string;
  title: string;
  city: string;
  state?: string;
  startAt: string;
  endAt: string;
  venueName: string;
};

async function getEvents(search?: string): Promise<Event[]> {
  const query = search ? `?search=${encodeURIComponent(search)}` : '';
  const res = await fetch(
    `${process.env.API_URL ?? 'http://app:3000'}/events${query}`,
    { cache: 'no-store' },
  );
  return res.ok ? res.json() : [];
}

function dateLabel(event: Event) {
  const start = new Date(event.startAt);
  const end = new Date(event.endAt);
  const sameDay = start.toDateString() === end.toDateString();
  const format = (date: Date) =>
    date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return sameDay ? format(start) : `${format(start)} – ${format(end)}`;
}

function DateTile({ event }: { event: Event }) {
  const date = new Date(event.startAt);
  return (
    <div className="date-tile">
      <strong>
        {date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}
      </strong>
      <b>{date.getDate()}</b>
      <span>
        {date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()}
      </span>
    </div>
  );
}

export default async function Events({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const { search } = await searchParams;
  const events = await getEvents(search);
  const featured = events.slice(0, 5);
  return (
    <>
      <SiteHeader />
      <main>
        <section className="browse-shell shell">
          <div className="featured-head">
            <div>
              <div className="eyebrow">Find your people</div>
              <h1>Featured shows</h1>
            </div>
            <div className="carousel-dots">
              <span className="active" />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="featured-grid">
            {featured.map((event, index) => (
              <Link
                className={`featured-card featured-${index}`}
                href={`/events/${event.slug}`}
                key={event.slug}
              >
                <div className="featured-art">
                  <span className="art-label">Featured event</span>
                  <span className="art-title">{event.title}</span>
                </div>
                <div className="featured-copy">
                  <h3>{event.title}</h3>
                  <p>
                    {dateLabel(event)} · {event.city}
                    {event.state ? `, ${event.state}` : ''}
                  </p>
                  <strong>Get tickets →</strong>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="shell section upcoming-section">
          <div className="section-head">
            <div>
              <div className="eyebrow">Explore the calendar</div>
              <h2>Upcoming shows</h2>
            </div>
            <span className="event-count">{events.length} shows</span>
          </div>
          <form className="event-toolbar" method="get">
            <input
              className="input search-input"
              name="search"
              defaultValue={search}
              placeholder="Search for shows"
            />
            <button className="filter-button" type="submit">
              ⌕ Search
            </button>
            <button className="filter-button" type="button">
              Date⌄
            </button>
            <button className="filter-button" type="button">
              Anywhere⌄
            </button>
            <button className="filter-button" type="button">
              Tags⌄
            </button>
          </form>
          <div className="event-list">
            {events.map((event) => (
              <Link
                className="event-row"
                href={`/events/${event.slug}`}
                key={event.slug}
              >
                <DateTile event={event} />
                <div className="event-row-art" />
                <div className="event-row-copy">
                  <h3>{event.title}</h3>
                  <p>{dateLabel(event)}</p>
                  <span>
                    📍 {event.city}
                    {event.state ? `, ${event.state}` : ''}
                  </span>
                </div>
                <button
                  className="save-button"
                  aria-label={`Save ${event.title}`}
                >
                  ♡
                </button>
              </Link>
            ))}
          </div>
          {events.length === 0 && (
            <div className="empty-state">
              <h3>No shows found</h3>
              <p>
                Try a different search or create the first event in your
                community.
              </p>
              <Link className="btn" href="/create">
                Create an event
              </Link>
            </div>
          )}
        </section>
        <section className="location-section">
          <div className="shell">
            <div className="eyebrow">Explore nearby</div>
            <h2>Browse by location</h2>
            <p>Find events in cities and communities around you.</p>
            <div className="location-tabs">
              <button className="active">Cities</button>
              <button>States</button>
              <button>Provinces</button>
            </div>
            <div className="location-grid">
              {[
                'Atlanta, GA',
                'Austin, TX',
                'Boston, MA',
                'Chicago, IL',
                'Dallas, TX',
                'Los Angeles, CA',
                'Miami, FL',
                'New York, NY',
                'Philadelphia, PA',
                'Phoenix, AZ',
                'San Diego, CA',
                'Seattle, WA',
              ].map((city) => (
                <Link href={`/events?city=${city}`} key={city}>
                  {city}
                  <span>→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell footer-grid">
          <div>
            <Link className="brand" href="/">
              <span className="brand-mark">✦</span> event<span>studio</span>
            </Link>
            <p>Find, host, and share events worth showing up for.</p>
          </div>
          <div>
            <b>Discover</b>
            <Link href="/events">Browse events</Link>
            <Link href="/">How it works</Link>
          </div>
          <div>
            <b>Host</b>
            <Link href="/create">Create an event</Link>
            <Link href="/login">Sign in</Link>
          </div>
          <div>
            <b>Event Studio</b>
            <Link href="/">About</Link>
            <Link href="/">Contact</Link>
          </div>
        </div>
        <div className="shell footer-bottom">
          © 2026 Event Studio <span>Privacy · Terms</span>
        </div>
      </footer>
    </>
  );
}
