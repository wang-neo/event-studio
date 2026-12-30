'use client';
import { useState } from 'react';

export function ShareButton() {
  const [copied, setCopied] = useState(false);
  async function share() {
    const url = window.location.href;
    if (navigator.share) await navigator.share({ title: document.title, url });
    else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }
  return (
    <button aria-label="Share event" onClick={share}>
      {copied ? '✓' : '↗'}
    </button>
  );
}

export function FaqList() {
  const [open, setOpen] = useState<number | null>(null);
  const questions = [
    'What time do doors open?',
    'Can I purchase tickets at the door?',
    'Am I able to leave and re-enter?',
  ];
  return (
    <>
      {questions.map((question, index) => (
        <div className="faq-row" key={question}>
          <button onClick={() => setOpen(open === index ? null : index)}>
            <span>{question}</span>
            <b>{open === index ? '−' : '+'}</b>
          </button>
          {open === index && (
            <p>
              Check the event details and host updates before arriving. The host
              will share the latest information here.
            </p>
          )}
        </div>
      ))}
    </>
  );
}
