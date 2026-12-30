'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SiteHeader } from '../components/site-header';

type Event = {
  id: string;
  title: string;
  city: string;
  status: 'DRAFT' | 'LIVE';
  slug: string;
};

export default function Dashboard() {
  const [events, setEvents] = useState<Event[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState<string | null>(null);
  useEffect(() => {
    fetch(
      `${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000'}/events/mine`,
      {
        headers: {
          authorization: `Bearer ${localStorage.getItem('eventStudioToken')}`,
        },
      },
    )
      .then(async (response) => {
        if (!response.ok) setError('Please sign in to view your dashboard');
        else setEvents(await response.json());
      })
      .catch(() => setError('Unable to load your events'))
      .finally(() => setLoading(false));
  }, []);
  async function publish(id: string) {
    setPublishing(id);
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000'}/events/${id}/publish`,
      {
        method: 'POST',
        headers: {
          authorization: `Bearer ${localStorage.getItem('eventStudioToken')}`,
        },
      },
    );
    if (response.ok)
      setEvents((current) =>
        current.map((event) =>
          event.id === id ? { ...event, status: 'LIVE' } : event,
        ),
      );
    else setError('Unable to publish this event');
    setPublishing(null);
  }
  function signOut() {
    localStorage.removeItem('eventStudioToken');
    window.location.href = '/login';
  }
  return (
    <>
      <SiteHeader />
      <main className="shell section dashboard-page">
        <div className="dashboard-top">
          <div>
            <div className="eyebrow">Host dashboard</div>
            <h1>Your events</h1>
            <p>Everything you host, in one place.</p>
          </div>
          <div className="dashboard-actions">
            <Link className="btn" href="/create">
              + New event
            </Link>
            <button className="btn secondary" onClick={signOut}>
              Sign out
            </button>
          </div>
        </div>
        {error && <div className="notice error">{error}</div>}
        {loading && <div className="loading-state">Loading your events…</div>}
        {!loading && !error && events.length === 0 && (
          <div className="empty-state dashboard-empty">
            <div className="empty-icon">✦</div>
            <h2>Your next event starts here.</h2>
            <p>
              Create a page, invite your community, and make something people
              look forward to.
            </p>
            <Link className="btn" href="/create">
              Create your first event
            </Link>
          </div>
        )}
        <div className="dashboard-grid">
          {events.map((event) => (
            <article className="host-card" key={event.id}>
              <div className="host-card-art">
                <span>{event.status === 'LIVE' ? 'LIVE' : 'DRAFT'}</span>
                <strong>{event.title}</strong>
              </div>
              <div className="host-card-body">
                <div className="host-card-meta">
                  <span
                    className={`status-dot ${event.status.toLowerCase()}`}
                  />
                  {event.status === 'LIVE' ? 'Published' : 'Draft'}
                </div>
                <h3>{event.title}</h3>
                <p>📍 {event.city}</p>
                <div className="host-card-actions">
                  {event.status === 'DRAFT' && (
                    <button
                      className="btn"
                      disabled={publishing === event.id}
                      onClick={() => publish(event.id)}
                    >
                      {publishing === event.id
                        ? 'Publishing…'
                        : 'Publish event'}
                    </button>
                  )}
                  {event.status === 'LIVE' && (
                    <Link
                      className="btn secondary"
                      href={`/events/${event.slug}`}
                    >
                      View page
                    </Link>
                  )}
                  <Link className="text-link" href={`/create?edit=${event.id}`}>
                    Edit
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
