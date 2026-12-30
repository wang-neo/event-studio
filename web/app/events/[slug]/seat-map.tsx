"use client";
import { useMemo, useState } from 'react';

type Seat = { id: string; label: string; x: number; y: number; status: 'available' | 'sold' | 'reserved'; price: number };
const seats: Seat[] = Array.from({ length: 28 }, (_, index) => ({
  id: `table-${index + 1}`, label: `${index + 1}`, x: 70 + (index % 7) * 100, y: 70 + Math.floor(index / 7) * 82,
  status: index === 4 || index === 17 ? 'sold' : index === 10 ? 'reserved' : 'available', price: index % 3 === 0 ? 125 : 95,
}));

export default function SeatMap() {
  const [selected, setSelected] = useState<string[]>([]);
  const [zoom, setZoom] = useState(1);
  const chosen = useMemo(() => seats.filter((seat) => selected.includes(seat.id)), [selected]);
  const toggle = (seat: Seat) => seat.status === 'available' && setSelected((current) => current.includes(seat.id) ? current.filter((id) => id !== seat.id) : [...current, seat.id]);
  return <section className="map-section"><div className="section-heading"><div><div className="eyebrow">Find your spot</div><h2>Venue map</h2><p>Choose an available table or booth. Drag and zoom to explore the floor.</p></div><div className="map-legend"><span><i className="available"/>Available</span><span><i className="sold"/>Sold</span><span><i className="reserved"/>Reserved</span></div></div><div className="map-layout"><div className="map-viewport"><div className="map-controls"><button onClick={() => setZoom(Math.min(1.5, zoom + .1))}>＋</button><button onClick={() => setZoom(Math.max(.7, zoom - .1))}>−</button><button onClick={() => setZoom(1)}>Reset</button></div><div className="map-canvas" style={{ transform: `scale(${zoom})` }}><div className="map-stage-label">MAIN HALL</div><div className="map-aisle aisle-one"/><div className="map-aisle aisle-two"/>{seats.map((seat) => <button key={seat.id} className={`map-seat ${seat.status} ${selected.includes(seat.id) ? 'selected' : ''}`} style={{ left: seat.x, top: seat.y }} onClick={() => toggle(seat)} aria-label={`Table ${seat.label} ${seat.status}`}>{seat.label}</button>)}</div></div><aside className="map-summary"><div className="summary-top"><span>Selected</span><b>{chosen.length} {chosen.length === 1 ? 'spot' : 'spots'}</b></div>{chosen.length ? <>{chosen.map((seat) => <div className="selected-seat" key={seat.id}><span>Table {seat.label}</span><b>${seat.price}</b></div>)}<div className="summary-total"><span>Total</span><b>${chosen.reduce((sum, seat) => sum + seat.price, 0)}</b></div><button className="btn">Continue</button></> : <p>Select a green spot on the map to see its price and details.</p>}</aside></div></section>;
}
