import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteHeader } from '../../components/site-header';
import SeatMap from './seat-map';
import { FaqList, ShareButton } from './detail-interactions';
import { CommercePanel } from './commerce-panel';

async function getEvent(slug: string) {
  const res = await fetch(
    `${process.env.API_URL ?? 'http://app:3000'}/events/${slug}`,
    { cache: 'no-store' },
  );
  if (!res.ok) return null;
  return res.json();
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();
  const start = new Date(event.startAt);
  const end = new Date(event.endAt);
  return (
    <>
      <SiteHeader detail />
      <main className="detail-page shell">
        <div className="detail-actions">
          <ShareButton />
          <button aria-label="Log in to like event">♡</button>
        </div>
        <section className="detail-layout">
          <div className="detail-poster">
            <span>
              EVENT
              <br />
              POSTER
            </span>
          </div>
          <div className="detail-main">
            <div className="eyebrow">
              {start.toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </div>
            <h1>{event.title}</h1>
            <div className="detail-location">
              <strong>📍 {event.venueName}</strong>
              <span>
                {event.addressLine1}, {event.city}
                {event.state ? `, ${event.state}` : ''}
              </span>
            </div>
            <div className="detail-time">
              <strong>
                {start.toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                })}
              </strong>
              <span>
                {start.toLocaleTimeString([], {
                  hour: 'numeric',
                  minute: '2-digit',
                })}{' '}
                –{' '}
                {end.toLocaleTimeString([], {
                  hour: 'numeric',
                  minute: '2-digit',
                })}
              </span>
            </div>
            <div className="detail-stat">
              <span>✦</span>
              <b>0</b>
              <small>vendors</small>
              <span>◈</span>
              <b>0</b>
              <small>sponsors</small>
            </div>
          </div>
        </section>
        <section className="detail-content">
          <div className="detail-about">
            <div className="eyebrow">About</div>
            <h2>Come together and make it memorable.</h2>
            <p>{event.description}</p>
            <div className="detail-tags">
              <span>Collectibles</span>
              <span>Community</span>
              <span>Local event</span>
            </div>
          </div>
          <aside className="detail-side">
            <div className="detail-price">
              <span>Tickets from</span>
              <strong>Free</strong>
              <button className="btn">See tickets</button>
            </div>
            <div className="detail-host">
              <div className="host-avatar">{event.owner.displayName[0]}</div>
              <div>
                <b>Meet your host</b>
                <p>{event.owner.displayName}</p>
              </div>
            </div>
          </aside>
        </section>
        <CommercePanel />
        <SeatMap eventId={event.id} />
        <section className="gallery-section">
          <div className="section-heading">
            <div>
              <div className="eyebrow">The community</div>
              <h2>More to discover</h2>
            </div>
            <span className="event-count">
              Photos and people from this event
            </span>
          </div>
          <div className="gallery-grid">
            <div className="gallery-tile tile-one">Cards</div>
            <div className="gallery-tile tile-two">Community</div>
            <div className="gallery-tile tile-three">Finds</div>
            <div className="gallery-tile tile-four">Good times</div>
          </div>
        </section>
        <section className="content-grid">
          <article>
            <div className="eyebrow">What to expect</div>
            <h2>Everything you need for a great day.</h2>
            <p>
              Browse vendors, discover new finds, meet fellow collectors, and
              make a day of it. Event details, tickets, tables, and vendor
              information will be available here.
            </p>
          </article>
          <article className="info-card">
            <h3>Tickets</h3>
            <div className="ticket-row">
              <span>General admission</span>
              <b>Free</b>
            </div>
            <div className="ticket-row">
              <span>Early entry</span>
              <b>$10</b>
            </div>
            <button className="btn secondary">See all tickets</button>
          </article>
          <article className="info-card">
            <h3>Vendors</h3>
            <p>
              Find cards, collectibles, creators, and more from our community
              vendors.
            </p>
            <div className="vendor-pills">
              <span>Pokemon</span>
              <span>TCG</span>
              <span>Collectibles</span>
            </div>
            <button className="btn secondary">Browse vendors</button>
          </article>
        </section>
        <section className="faq-section">
          <div className="eyebrow">Good to know</div>
          <h2>FAQ</h2>
          <FaqList />
        </section>
      </main>
    </>
  );
}
