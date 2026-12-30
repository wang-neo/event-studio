'use client';
import { useState } from 'react';
export function CommercePanel() {
  const [mode, setMode] = useState<'tickets' | 'tables'>('tickets');
  const [selected, setSelected] = useState<string | null>(null);
  const items =
    mode === 'tickets'
      ? [
          ['General admission', 'Free'],
          ['Early entry', '$10'],
        ]
      : [
          ['Standard table', '$95'],
          ['Premium corner table', '$125'],
        ];
  return (
    <section className="commerce-section">
      <div className="commerce-tabs">
        <button
          className={mode === 'tickets' ? 'active' : ''}
          onClick={() => {
            setMode('tickets');
            setSelected(null);
          }}
        >
          Tickets
        </button>
        <button
          className={mode === 'tables' ? 'active' : ''}
          onClick={() => {
            setMode('tables');
            setSelected(null);
          }}
        >
          Tables
        </button>
      </div>
      <div className="commerce-grid">
        {items.map(([name, price]) => (
          <button
            className={`commerce-card ${selected === name ? 'selected' : ''}`}
            onClick={() => setSelected(name)}
            key={name}
          >
            <span>{name}</span>
            <strong>{price}</strong>
            <small>
              {mode === 'tickets'
                ? 'Entry for one guest'
                : 'Includes table and vendor passes'}
            </small>
          </button>
        ))}
      </div>
      {selected && (
        <div className="commerce-confirm">
          <span>{selected} selected</span>
          <button className="btn">Continue</button>
        </div>
      )}
    </section>
  );
}
