'use client';
import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SiteHeader } from '../components/site-header';

export default function Create() {
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSaving(true);
    const form = new FormData(event.currentTarget);
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000'}/events`,
      {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${localStorage.getItem('eventStudioToken')}`,
        },
        body: JSON.stringify(Object.fromEntries(form)),
      },
    );
    const data = await response.json();
    setSaving(false);
    if (!response.ok) {
      setError(
        Array.isArray(data.message)
          ? data.message[0]
          : (data.message ?? 'Unable to save this event'),
      );
      return;
    }
    router.push(`/dashboard?created=${data.id}`);
  }
  return (
    <>
      <SiteHeader />
      <main className="editor-shell shell">
        <div className="editor-heading">
          <div>
            <div className="eyebrow">Host tools</div>
            <h1>Create an event</h1>
            <p>Build a clear event page your community can trust.</p>
          </div>
          <Link className="text-link" href="/dashboard">
            ← Back to dashboard
          </Link>
        </div>
        <div className="editor-layout">
          <form className="editor-form" onSubmit={submit}>
            <section className="editor-section">
              <div className="editor-section-heading">
                <span className="editor-step">01</span>
                <div>
                  <h2>Event basics</h2>
                  <p>Start with the information guests need first.</p>
                </div>
              </div>
              <label className="field">
                Event name
                <input
                  className="input"
                  name="title"
                  placeholder="e.g. February TCG Show"
                  required
                  minLength={3}
                />
              </label>
              <label className="field">
                Description
                <textarea
                  className="input"
                  name="description"
                  rows={6}
                  placeholder="Tell people what makes this event worth attending…"
                  required
                  minLength={20}
                />
              </label>
            </section>
            <section className="editor-section">
              <div className="editor-section-heading">
                <span className="editor-step">02</span>
                <div>
                  <h2>When is it?</h2>
                  <p>Use the local time guests will see at the venue.</p>
                </div>
              </div>
              <div className="editor-two-col">
                <label className="field">
                  Starts
                  <input
                    className="input"
                    name="startAt"
                    type="datetime-local"
                    required
                  />
                </label>
                <label className="field">
                  Ends
                  <input
                    className="input"
                    name="endAt"
                    type="datetime-local"
                    required
                  />
                </label>
              </div>
              <label className="field">
                Timezone
                <input
                  className="input"
                  name="timezone"
                  defaultValue="America/New_York"
                  required
                />
              </label>
            </section>
            <section className="editor-section">
              <div className="editor-section-heading">
                <span className="editor-step">03</span>
                <div>
                  <h2>Where is it?</h2>
                  <p>Add a location so guests know where to go.</p>
                </div>
              </div>
              <label className="field">
                Venue name
                <input
                  className="input"
                  name="venueName"
                  placeholder="Venue or hall name"
                  required
                />
              </label>
              <label className="field">
                Street address
                <input
                  className="input"
                  name="addressLine1"
                  placeholder="Street address"
                  required
                />
              </label>
              <div className="editor-two-col">
                <label className="field">
                  City
                  <input className="input" name="city" required />
                </label>
                <label className="field">
                  State
                  <input className="input" name="state" required />
                </label>
              </div>
            </section>
            {error && <div className="notice error">{error}</div>}
            <div className="editor-submit">
              <span>Saved as draft · You can publish later</span>
              <button className="btn" disabled={saving}>
                {saving ? 'Saving…' : 'Save draft'}
              </button>
            </div>
          </form>
          <aside className="editor-preview">
            <div className="preview-label">LIVE PREVIEW</div>
            <div className="preview-poster">
              YOUR
              <br />
              EVENT
            </div>
            <div className="preview-copy">
              <div className="eyebrow">Your event date</div>
              <h3>Your event title</h3>
              <p>
                Venue name
                <br />
                City, State
              </p>
            </div>
            <div className="preview-note">
              Your preview updates as you fill in the form.
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
